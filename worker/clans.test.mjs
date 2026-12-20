import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { webcrypto } from "node:crypto";

Object.defineProperty(globalThis, "crypto", { value: webcrypto, configurable: true });

const source = await readFile(new URL("./index.js", import.meta.url), "utf8");
const { default: worker } = await import(
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
);

function encode(value) {
  if (value === null) return { nullValue: null };
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "number") return { integerValue: String(value) };
  if (Array.isArray(value)) return { arrayValue: { values: value.map(encode) } };
  return { mapValue: { fields: Object.fromEntries(Object.entries(value).map(([key, child]) => [key, encode(child)])) } };
}

function decode(value) {
  if ("nullValue" in value) return null;
  if ("stringValue" in value) return value.stringValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("arrayValue" in value) return (value.arrayValue.values || []).map(decode);
  if ("mapValue" in value) return Object.fromEntries(
    Object.entries(value.mapValue.fields || {}).map(([key, child]) => [key, decode(child)])
  );
  return null;
}

test("clan creation, treasury purchases, scheduled battle, and claims are server-authoritative", async () => {
  const keys = await crypto.subtle.generateKey({
    name: "RSASSA-PKCS1-v1_5",
    modulusLength: 2048,
    publicExponent: new Uint8Array([1, 0, 1]),
    hash: "SHA-256"
  }, true, ["sign", "verify"]);
  const privateKey = Buffer.from(await crypto.subtle.exportKey("pkcs8", keys.privateKey)).toString("base64");
  const docs = new Map([["users/leader", {
    profile: {
      uid: "leader",
      username: "Leader",
      state: { coins: 5000, clanCoinsSpent: 0 },
      banned: false
    },
    updateTime: "1"
  }], ["users/joiner", {
    profile: {
      uid: "joiner",
      username: "Joiner",
      state: { coins: 5000, clanCoinsSpent: 0 },
      banned: false
    },
    updateTime: "1"
  }]]);
  for (let serial = 101; serial <= 106; serial += 1) {
    docs.set(`clans/ai-${serial}`, {
      profile: {
        id: `ai-${serial}`,
        name: `Clã IA ${serial}`,
        leaderUid: `ai-leader-${serial}`,
        aiGenerated: true,
        aiMembers: 15,
        aiTier: "beginner",
        asking: 14000,
        acquiredBy: null,
        access: serial === 102 ? "approval" : "public",
        memberCount: 0,
        trophies: 0,
        createdAt: 0
      },
      updateTime: "1"
    });
  }
  const originalFetch = globalThis.fetch;
  const originalNow = Date.now;
  const originalRandom = Math.random;
  const battleTime = Date.parse("2026-11-15T21:05:00.000Z");
  Date.now = () => battleTime;
  Math.random = () => 0;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(input);
    if (url.hostname === "identitytoolkit.googleapis.com") {
      const { idToken } = JSON.parse(init.body);
      return Response.json({ users: [{ localId: idToken.replace(/-token$/, "") }] });
    }
    if (url.hostname === "oauth2.googleapis.com") return Response.json({ access_token: "test-token" });
    if (url.hostname !== "firestore.googleapis.com") throw new Error(`Unexpected request: ${url.href}`);
    const path = url.pathname.split("/documents/")[1] || "";
    if (url.pathname.endsWith("/documents:runQuery")) {
      const collection = JSON.parse(init.body).structuredQuery.from[0].collectionId;
      return Response.json([...docs.entries()]
        .filter(([docPath]) => docPath.startsWith(`${collection}/`))
        .map(([docPath, entry]) => ({
          document: {
            name: `${url.origin}${url.pathname.replace(/:runQuery$/, "")}/${docPath}`,
            fields: encode(entry.profile).mapValue.fields,
            updateTime: entry.updateTime
          }
        })));
    }
    if (url.pathname.endsWith("/documents:commit")) {
      const { writes } = JSON.parse(init.body);
      const staged = [];
      for (const write of writes) {
        const docPath = (write.update?.name || write.delete).split("/documents/")[1];
        const current = docs.get(docPath);
        if (write.currentDocument?.exists === false && current) {
          return Response.json({ error: { message: "Already exists." } }, { status: 409 });
        }
        if (write.currentDocument?.updateTime && write.currentDocument.updateTime !== current?.updateTime) {
          return Response.json({ error: { message: "Update time mismatch." } }, { status: 409 });
        }
        if (write.delete) {
          staged.push({ docPath, delete: true });
          continue;
        }
        staged.push({
          docPath,
          profile: Object.fromEntries(Object.entries(write.update.fields).map(([key, value]) => [key, decode(value)])),
          updateTime: String(Number(current?.updateTime || 0) + 1)
        });
      }
      for (const entry of staged) {
        if (entry.delete) docs.delete(entry.docPath);
        else docs.set(entry.docPath, { profile: entry.profile, updateTime: entry.updateTime });
      }
      return Response.json({});
    }
    const current = docs.get(path);
    if (!current) return Response.json({ error: { message: "Not found." } }, { status: 404 });
    return Response.json({
      fields: Object.fromEntries(Object.entries(current.profile).map(([key, value]) => [key, encode(value)])),
      updateTime: current.updateTime
    });
  };
  const env = {
    FIREBASE_API_KEY: "test-key",
    FIREBASE_PROJECT_ID: "test-project",
    FIREBASE_SERVICE_ACCOUNT_EMAIL: "worker@test-project.iam.gserviceaccount.com",
    FIREBASE_PRIVATE_KEY: `-----BEGIN PRIVATE KEY-----\n${privateKey}\n-----END PRIVATE KEY-----`,
    CLANS_PUBLIC_ENABLED: "true"
  };
  const send = (path, method, body, uid = "leader") => worker.fetch(new Request(`https://game.test${path}`, {
    method,
    headers: {
      authorization: `Bearer ${uid}-token`,
      ...(body ? { "content-type": "application/json" } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  }), env);

  try {
    const createdResponse = await send("/api/clans", "POST", {
      name: "Aurora",
      description: "Teste",
      crestId: 1,
      access: "public"
    });
    assert.equal(createdResponse.status, 201);
    const created = await createdResponse.json();
    assert.equal(created.coins, 3500);
    assert.equal(created.clan.guildCoins, 4000);
    assert.equal(created.clan.ownedCrests.length, 30);
    const clanId = created.clan.id;

    const cardPurchase = await send(`/api/clans/${clanId}/shop`, "POST", {
      item: "cards",
      type: "attack",
      quantity: 1
    });
    assert.equal(cardPurchase.status, 200);
    assert.equal((await cardPurchase.json()).guildCoins, 3975);
    const upgrade = await send(`/api/clans/${clanId}/shop`, "POST", {
      item: "upgrade",
      type: "attack"
    });
    assert.equal(upgrade.status, 200);
    assert.equal((await upgrade.json()).clan.upgrades.attack, 2);
    const additionalCards = await send(`/api/clans/${clanId}/shop`, "POST", {
      item: "cards",
      type: "attack",
      quantity: 3
    });
    assert.equal((await additionalCards.json()).guildCoins, 3900);
    const nextUpgrade = await send(`/api/clans/${clanId}/shop`, "POST", {
      item: "upgrade",
      type: "attack"
    });
    assert.equal((await nextUpgrade.json()).clan.upgrades.attack, 3);
    const skinsPack = await send(`/api/clans/${clanId}/shop`, "POST", { item: "skins" });
    assert.equal((await skinsPack.json()).clan.guildSkins, true);

    const contribution = await send(`/api/clans/${clanId}/contribute`, "POST", { amount: 100 });
    assert.equal(contribution.status, 200);
    assert.equal((await contribution.json()).coins, 3400);
    assert.equal(docs.get(`clanMemberActivity/leader`).profile.lastActivityAt, battleTime);

    let scheduledTask;
    await worker.scheduled({ scheduledTime: battleTime }, env, {
      waitUntil(promise) { scheduledTask = promise; }
    });
    await scheduledTask;
    const battleResponse = await send(`/api/clans/${clanId}/battle`, "GET");
    assert.equal(battleResponse.status, 200);
    const battle = await battleResponse.json();
    assert.equal(battle.battle.defended, false);
    assert.equal(battle.canClaim, true);
    assert.equal(docs.get(`clans/${clanId}`).profile.trophies, 50);

    const claimed = await send(`/api/clans/${clanId}/battle/claim`, "POST", {});
    assert.equal(claimed.status, 200);
    assert.equal((await claimed.json()).amount, 300);
    assert.equal((await send(`/api/clans/${clanId}/battle/claim`, "POST", {})).status, 409);

    const hired = await send(`/api/clans/${clanId}/hire-ai`, "POST", {});
    assert.equal(hired.status, 200);
    assert.equal((await hired.json()).coins, 400);
    const aiMarket = await send(`/api/clans/${clanId}/ai-market`, "GET");
    assert.equal((await aiMarket.json()).clans.length, 6);
    const aiJoin = await send("/api/clans/ai-102/join", "POST", {}, "joiner");
    assert.equal(aiJoin.status, 200);
    assert.equal((await aiJoin.json()).requested, false);
    assert.equal(docs.get("users/joiner").profile.clanId, "ai-102");
    assert.equal(docs.get("clanMemberActivity/joiner").profile.active, true);
    Math.random = () => 0.2;
    const offerResponse = await send(`/api/clans/${clanId}/ai-offers`, "POST", {
      aiId: "ai-101",
      amount: 12000
    });
    const offer = await offerResponse.json();
    assert.equal(offerResponse.status, 200);
    assert.equal(offer.offer.status, "counter");
    assert.equal(offer.offer.amount, 13500);

    const ranking = await send("/api/clans/ranking", "GET");
    assert.equal(ranking.status, 200);
    assert.equal((await ranking.json()).ranking.find((row) => row.id === clanId).eligible, true);

    const fiveDaysLater = battleTime + 5 * 24 * 60 * 60 * 1000;
    Date.now = () => fiveDaysLater;
    let warningTask;
    await worker.scheduled({ scheduledTime: fiveDaysLater, cron: "0 3 * * *" }, env, {
      waitUntil(promise) { warningTask = promise; }
    });
    await warningTask;
    assert.equal(
      docs.get("users/leader").profile.state.inbox.messages.at(-1).id.startsWith("clan-inactivity-warning-"),
      true
    );

    const sevenDaysLater = battleTime + 7 * 24 * 60 * 60 * 1000;
    Date.now = () => sevenDaysLater;
    let kickTask;
    await worker.scheduled({ scheduledTime: sevenDaysLater, cron: "0 3 * * *" }, env, {
      waitUntil(promise) { kickTask = promise; }
    });
    await kickTask;
    assert.equal(docs.has(`clans/${clanId}`), false);
    assert.equal(docs.get("users/leader").profile.clanId, null);
    assert.equal(docs.get("clanMemberActivity/leader").profile.active, false);

    const releaseTime = Date.parse("2027-01-01T03:00:00Z");
    Date.now = () => releaseTime;
    let generationTask;
    await worker.scheduled({ scheduledTime: releaseTime, cron: "0 3 * * *" }, env, {
      waitUntil(promise) { generationTask = promise; }
    });
    await generationTask;
    assert.equal(docs.get("clanAiGenerations/state").profile.createdCount, 40);
    assert.equal([...docs.keys()].filter((path) => /^clans\/ai-\d+$/.test(path)).length, 46);
  } finally {
    globalThis.fetch = originalFetch;
    Date.now = originalNow;
    Math.random = originalRandom;
  }
});
