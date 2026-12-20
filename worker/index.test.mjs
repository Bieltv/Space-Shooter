import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { webcrypto } from "node:crypto";

Object.defineProperty(globalThis, "crypto", { value: webcrypto, configurable: true });

const source = await readFile(new URL("./index.js", import.meta.url), "utf8");
const { default: worker } = await import(
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
);

test("Neon Bank and Store API paths are routed before authentication", async () => {
  const routes = [
    ["GET", "/api/neon-bank"],
    ["POST", "/api/neon-bank/challenge"],
    ["POST", "/api/neon-bank/answer"],
    ["POST", "/api/neon-bank/accuracy-start"],
    ["POST", "/api/neon-bank/accuracy-reward"],
    ["POST", "/api/neon-store/checkout"],
    ["POST", "/api/neon-store/game-purchase"],
    ["POST", "/api/neon-store/claim"],
    ["POST", "/api/neon-store/activate-pass"]
  ];

  for (const [method, path] of routes) {
    const response = await worker.fetch(new Request(`https://game.test${path}`, { method }), {});
    assert.equal(response.status, 401, `${method} ${path} should require authentication, not return 404`);
  }
});

test("master sessions can coexist, renew, and log out independently", async () => {
  const keyPair = await crypto.subtle.generateKey({
    name: "RSASSA-PKCS1-v1_5",
    modulusLength: 2048,
    publicExponent: new Uint8Array([1, 0, 1]),
    hash: "SHA-256"
  }, true, ["sign", "verify"]);
  const privateKey = Buffer.from(await crypto.subtle.exportKey("pkcs8", keyPair.privateKey)).toString("base64");
  const sessions = new Map();
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(input);
    if (url.hostname === "oauth2.googleapis.com") {
      return Response.json({ access_token: "test-access-token" });
    }

    if (url.hostname !== "firestore.googleapis.com") {
      throw new Error(`Unexpected request: ${url.href}`);
    }
    if (url.pathname.endsWith("/documents:commit")) {
      const { writes } = JSON.parse(init.body);
      for (const write of writes) {
        const sessionId = write.update?.name.split("/").at(-1) || write.delete.split("/").at(-1);
        if (write.delete) {
          sessions.delete(sessionId);
        } else {
          const current = sessions.get(sessionId);
          if (write.currentDocument?.exists === false && current) {
            return Response.json({ error: { message: "Already exists." } }, { status: 409 });
          }
          if (write.currentDocument?.updateTime && write.currentDocument.updateTime !== current?.updateTime) {
            return Response.json({ error: { message: "Update time mismatch." } }, { status: 409 });
          }
          const updateTime = String((Number(current?.updateTime) || 0) + 1);
          sessions.set(sessionId, {
            fields: write.update.fields,
            updateTime
          });
        }
      }
      return Response.json({});
    }

    const sessionId = url.pathname.split("/").at(-1);
    const session = sessions.get(sessionId);
    if (!session) return Response.json({ error: { message: "Not found." } }, { status: 404 });
    return Response.json({ name: url.pathname, ...session });
  };

  const env = {
    ACCOUNT_SPECIAL_CODE: "test-special-code",
    MASTER_PASSWORD: "test-password",
    ADM_ACTIVATION_CODE: "test-adm-activation-code-with-32-chars",
    FIREBASE_PROJECT_ID: "test-project",
    FIREBASE_SERVICE_ACCOUNT_EMAIL: "worker@test-project.iam.gserviceaccount.com",
    FIREBASE_PRIVATE_KEY: `-----BEGIN PRIVATE KEY-----\n${privateKey}\n-----END PRIVATE KEY-----`
  };
  const send = (path, method, body, token) => worker.fetch(new Request(`https://game.test${path}`, {
    method,
    headers: {
      ...(body ? { "content-type": "application/json" } : {}),
      ...(token ? { "x-admin-session": token } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  }), env);

  try {
    const firstLogin = await send("/api/master/login", "POST", { code: "test-special-code", password: "test-password" });
    const secondLogin = await send("/api/master/login", "POST", { code: "test-special-code", password: "test-password" });
    const first = await firstLogin.json();
    const second = await secondLogin.json();

    assert.equal(firstLogin.status, 200);
    assert.equal(secondLogin.status, 200);
    assert.notEqual(first.token, second.token);
    assert.equal(sessions.size, 2);

    assert.equal((await send("/api/admin/session", "POST", null, first.token)).status, 200);
    assert.equal((await send("/api/admin/session", "POST", null, second.token)).status, 200);
    assert.equal((await send("/api/admin/logout", "POST", null, first.token)).status, 200);
    assert.equal(sessions.size, 1);
    assert.equal((await send("/api/admin/session", "POST", null, first.token)).status, 401);
    assert.equal((await send("/api/admin/session", "POST", null, second.token)).status, 200);
    const invalidCode = await send("/api/master/login", "POST", { code: "WRONG", password: "test-password" });
    assert.equal(invalidCode.status, 401);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("master approval grants provisional access and the sixth distinct gift revokes it", async () => {
  const keyPair = await crypto.subtle.generateKey({
    name: "RSASSA-PKCS1-v1_5",
    modulusLength: 2048,
    publicExponent: new Uint8Array([1, 0, 1]),
    hash: "SHA-256"
  }, true, ["sign", "verify"]);
  const privateKey = Buffer.from(await crypto.subtle.exportKey("pkcs8", keyPair.privateKey)).toString("base64");
  const encodeValue = (value) => {
    if (value === null) return { nullValue: null };
    if (typeof value === "string") return { stringValue: value };
    if (typeof value === "boolean") return { booleanValue: value };
    if (typeof value === "number") return { integerValue: String(value) };
    if (Array.isArray(value)) return { arrayValue: { values: value.map(encodeValue) } };
    return { mapValue: { fields: Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, encodeValue(child)])
    ) } };
  };
  const decodeValue = (value) => {
    if ("nullValue" in value) return null;
    if ("stringValue" in value) return value.stringValue;
    if ("booleanValue" in value) return value.booleanValue;
    if ("integerValue" in value) return Number(value.integerValue);
    if ("arrayValue" in value) return (value.arrayValue.values || []).map(decodeValue);
    if ("mapValue" in value) return decodeFields(value.mapValue.fields || {});
    return null;
  };
  const decodeFields = (fields) => Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, decodeValue(value)])
  );
  const profiles = new Map([
    ["alice", {
      uid: "alice",
      username: "Alice",
      normalizedName: "alice",
      bestScore: 0,
      banned: false,
      state: { inbox: { rewards: [] } }
    }],
    ["root", {
      uid: "root",
      username: "Root",
      normalizedName: "root",
      bestScore: 0,
      banned: false,
      adminRole: "permanent",
      state: { coins: 0, diamonds: 0, ownedSkins: [], inbox: { rewards: [] } }
    }],
    ["adm-owner", {
      uid: "adm-owner",
      username: "ADM Owner",
      normalizedName: "adm-owner",
      bestScore: 0,
      banned: false,
      admEnabled: true,
      state: { coins: 0, diamonds: 0, ownedSkins: [], inbox: { rewards: [] } }
    }],
    ...Array.from({ length: 6 }, (_, index) => {
      const uid = `recipient-${index + 1}`;
      return [uid, {
        uid,
        username: `Recipient ${index + 1}`,
        normalizedName: uid,
        bestScore: 0,
        banned: false,
        state: { inbox: { rewards: [] } }
      }];
    })
  ].map(([uid, profile]) => [uid, { profile, updateTime: "1" }]));
  const requests = new Map();
  const sessions = new Map();
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(input);
    if (url.hostname === "identitytoolkit.googleapis.com") {
      const { idToken } = JSON.parse(init.body);
      return Response.json({ users: [{ localId: idToken.replace(/-token$/, "") }] });
    }
    if (url.hostname === "oauth2.googleapis.com") {
      return Response.json({ access_token: "test-access-token" });
    }
    if (url.hostname !== "firestore.googleapis.com") throw new Error(`Unexpected request: ${url.href}`);
    const path = url.pathname.split("/documents/")[1] || "";
    if (url.pathname.endsWith("/documents:runQuery")) {
      const query = JSON.parse(init.body).structuredQuery;
      const rows = query.from[0].collectionId === "admRequests" ? [...requests.values()] : [];
      return Response.json(rows
        .filter((document) => document.profile.status === "pending")
        .map((document) => ({ document: { fields: encodeValue(document.profile).mapValue.fields } })));
    }
    if (url.pathname.endsWith("/documents:commit")) {
      const { writes } = JSON.parse(init.body);
      const updates = writes.map((write) => {
        const documentPath = (write.update?.name || write.delete).split("/documents/")[1];
        const [collection, id] = documentPath.split("/");
        const table = collection === "users" ? profiles : collection === "admRequests" ? requests : sessions;
        const current = table.get(decodeURIComponent(id));
        if (write.currentDocument?.exists === false && current) return null;
        if (write.currentDocument?.updateTime && write.currentDocument.updateTime !== current?.updateTime) return null;
        return { table, id: decodeURIComponent(id), current, write };
      });
      if (updates.some((entry) => !entry)) {
        return Response.json({ error: { message: "Precondition failed." } }, { status: 409 });
      }
      for (const { table, id, current, write } of updates) {
        if (write.delete) {
          table.delete(id);
          continue;
        }
        const value = decodeFields(write.update.fields);
        const profile = write.updateMask?.fieldPaths
          ? { ...(current?.profile || {}), ...value }
          : value;
        table.set(id, { profile, updateTime: String(Number(current?.updateTime || 0) + 1) });
      }
      return Response.json({});
    }
    const [collection, id] = path.split("/");
    const table = collection === "users" ? profiles : collection === "admRequests" ? requests : sessions;
    const document = table.get(decodeURIComponent(id));
    return document
      ? Response.json({ fields: Object.fromEntries(
        Object.entries(document.profile).map(([key, value]) => [key, encodeValue(value)])
      ), updateTime: document.updateTime })
      : Response.json({ error: { message: "Not found." } }, { status: 404 });
  };

  const env = {
    ACCOUNT_SPECIAL_CODE: "test-special-code",
    MASTER_PASSWORD: "test-password",
    ADM_ACTIVATION_CODE: "test-adm-activation-code-with-32-chars",
    FIREBASE_API_KEY: "test-api-key",
    FIREBASE_PROJECT_ID: "test-project",
    FIREBASE_SERVICE_ACCOUNT_EMAIL: "worker@test-project.iam.gserviceaccount.com",
    FIREBASE_PRIVATE_KEY: `-----BEGIN PRIVATE KEY-----\n${privateKey}\n-----END PRIVATE KEY-----`
  };
  const send = (path, method, body, { uid, adminToken } = {}) => worker.fetch(new Request(`https://game.test${path}`, {
    method,
    headers: {
      ...(body ? { "content-type": "application/json" } : {}),
      ...(uid ? { authorization: `Bearer ${uid}-token` } : {}),
      ...(adminToken ? { "x-admin-session": adminToken } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  }), env);

  try {
    const request = await send("/api/admin/requests", "POST", {
      reason: "Quero ajudar a comunidade e manter as partidas justas."
    }, { uid: "alice" });
    assert.equal(request.status, 201);
    const legacyRequest = await send("/api/adm/requests", "POST", {
      reason: "Quero ajudar a comunidade e manter as partidas justas."
    }, { uid: "alice" });
    assert.equal(legacyRequest.status, 409);

    const masterLogin = await send("/api/master/login", "POST", {
      code: "test-special-code",
      password: "test-password"
    });
    const masterToken = (await masterLogin.json()).token;
    const rootLogin = await send("/api/admin/login", "POST", {}, { uid: "root" });
    assert.equal(rootLogin.status, 200);
    const rootToken = (await rootLogin.json()).token;
    const creatorLookup = await send(
      "/api/admin/players/lookup?identifierType=id&identifier=recipient-1",
      "GET",
      null,
      { adminToken: rootToken }
    );
    assert.equal(creatorLookup.status, 200);
    assert.equal((await creatorLookup.json()).profile.uid, "recipient-1");
    const creatorGrant = await send("/api/admin/players/recipient-1/creator", "PUT", {
      enabled: true
    }, { adminToken: rootToken });
    assert.equal(creatorGrant.status, 200);
    let creatorProfile = profiles.get("recipient-1").profile;
    assert.equal(creatorProfile.creatorOfficial, true);
    assert.ok(creatorProfile.badges["creator-official"] > 0);
    assert.equal(creatorProfile.state.diamonds, 5_000);
    assert.ok(["ship-neon-pink", "shield-gray-dark", "shot-led"].every((skinId) =>
      creatorProfile.state.ownedSkins.includes(skinId)));
    const repeatedCreatorGrant = await send("/api/admin/players/recipient-1/creator", "PUT", {
      enabled: true
    }, { adminToken: rootToken });
    assert.equal(repeatedCreatorGrant.status, 200);
    assert.equal(profiles.get("recipient-1").profile.state.diamonds, 5_000);
    const creatorRevoke = await send("/api/admin/players/recipient-1/creator", "PUT", {
      enabled: false
    }, { adminToken: rootToken });
    assert.equal(creatorRevoke.status, 200);
    creatorProfile = profiles.get("recipient-1").profile;
    assert.equal(creatorProfile.creatorOfficial, false);
    assert.equal(creatorProfile.state.diamonds, 5_000);
    assert.equal(creatorProfile.badges["creator-official"], undefined);
    const forgedCreatorState = await send("/api/me", "PUT", {
      state: {
        coins: 0,
        diamonds: 5_000,
        ownedSkins: [],
        ownedProfileFrames: ["newyear-fireworks"],
        badges: { "creator-official": 123 },
        equippedBadges: ["creator-official"],
        inbox: { rewards: [] }
      }
    }, { uid: "recipient-1" });
    assert.equal(forgedCreatorState.status, 200);
    const savedCreatorState = (await forgedCreatorState.json()).state;
    assert.equal(savedCreatorState.badges["creator-official"], undefined);
    assert.ok(savedCreatorState.ownedProfileFrames.includes("newyear-fireworks"));
    assert.ok(["ship-neon-pink", "shield-gray-dark", "shot-led"].every((skinId) =>
      savedCreatorState.ownedSkins.includes(skinId)));

    const masterSkinGift = await send("/api/admin/players/recipient-1/gift", "POST", {
      type: "skin",
      skinId: "ship-special-flame"
    }, { adminToken: masterToken });
    assert.equal(masterSkinGift.status, 200);
    const masterReward = profiles.get("recipient-1").profile.state.inbox.rewards[0];
    assert.equal(masterReward.type, "skin");
    assert.equal(masterReward.skinId, "ship-special-flame");
    assert.equal(masterReward.fallbackCoins, 100);
    assert.equal(masterReward.source, "admin");
    const profileFrameGift = await send("/api/admin/players/recipient-1/gift", "POST", {
      type: "profile-frame",
      frameId: "sol_e_terra"
    }, { adminToken: masterToken });
    assert.equal(profileFrameGift.status, 200);
    const profileFrameReward = (await profileFrameGift.json()).reward;
    assert.equal(profileFrameReward.type, "profile-frame");
    assert.equal(profileFrameReward.frameId, "sol_e_terra");
    assert.equal("amount" in profileFrameReward, false);
    const pending = await send("/api/master/requests", "GET", null, { adminToken: masterToken });
    assert.equal((await pending.json()).requests[0].uid, "alice");
    const approval = await send("/api/master/requests/alice", "PUT", { action: "approve" }, {
      adminToken: masterToken
    });
    assert.equal(approval.status, 200);
    assert.equal(profiles.get("alice").profile.adminRole, "provisional");

    const adminLogin = await send("/api/admin/login", "POST", {}, { uid: "alice" });
    assert.equal(adminLogin.status, 200);
    const adminToken = (await adminLogin.json()).token;
    assert.equal((await send(
      "/api/admin/players/lookup?identifierType=id&identifier=recipient-1",
      "GET",
      null,
      { adminToken }
    )).status, 403);
    assert.equal((await send("/api/admin/players/recipient-1/creator", "PUT", {
      enabled: true
    }, { adminToken })).status, 403);
    const adminSkinGift = await send("/api/admin/players/recipient-2/gift", "POST", {
      type: "skin",
      skinId: "ship-special-ice"
    }, { adminToken });
    assert.equal(adminSkinGift.status, 200);
    assert.equal(adminSkinGift.headers.get("content-type"), "application/json; charset=utf-8");
    const invalidSkinGift = await send("/api/admin/players/recipient-2/gift", "POST", {
      type: "skin",
      skinId: "../unknown"
    }, { adminToken });
    assert.equal(invalidSkinGift.status, 400);
    for (let index = 1; index <= 5; index += 1) {
      const gift = await send(`/api/admin/players/recipient-${index}/gift`, "POST", {
        type: "coins",
        amount: 10
      }, { adminToken });
      assert.equal(gift.status, 200);
    }
    const abusiveGift = await send("/api/admin/players/recipient-6/gift", "POST", {
      type: "coins",
      amount: 10
    }, { adminToken });
    assert.equal(abusiveGift.status, 401);
    assert.equal(profiles.get("alice").profile.adminRole, null);
    assert.equal(profiles.get("recipient-6").profile.state.inbox.rewards.length, 0);
    assert.equal((await send("/api/admin/session", "POST", null, { adminToken })).status, 401);

    profiles.get("alice").profile.state.friendPassGiftCount = 9;
    assert.equal((await send("/api/adm/activate", "POST", { code: "wrong" }, { uid: "alice" })).status, 401);
    const activation = await send("/api/adm/activate", "POST", {
      code: env.ADM_ACTIVATION_CODE
    }, { uid: "alice" });
    assert.equal(activation.status, 200);
    const activationResult = await activation.json();
    assert.equal(activationResult.profile.admEnabled, true);
    assert.ok(activationResult.profile.badges["admin-account"] > 0);
    assert.equal(activationResult.state.admPassGiftCount, 9);
    assert.equal(activationResult.state.coins, 10_000_000_000);
    assert.equal(activationResult.state.diamonds, 10_000_000_000);
    assert.equal(profiles.get("alice").profile.adminRole, null);
    const repeatedActivation = await send("/api/adm/activate", "POST", {
      code: env.ADM_ACTIVATION_CODE
    }, { uid: "alice" });
    assert.equal(repeatedActivation.status, 200);
    const repeatedActivationBody = await repeatedActivation.json();
    assert.equal(repeatedActivationBody.alreadyActive, true);

    profiles.get("alice").profile.friends = ["recipient-1", "recipient-2"];
    profiles.get("recipient-1").profile.friends = ["alice"];
    profiles.get("recipient-2").profile.friends = ["alice"];
    const admCoinGift = await send("/api/friends/recipient-1/gift", "POST", {
      type: "coins",
      amount: 10_000
    }, { uid: "alice" });
    assert.equal(admCoinGift.status, 200);
    assert.equal((await admCoinGift.json()).balance, 10_000_000_000);
    assert.equal(profiles.get("alice").profile.state.coins, 10_000_000_000);
    assert.equal(profiles.get("recipient-1").profile.state.inbox.rewards.at(-1).amount, 10_000);
    assert.equal((await send("/api/friends/recipient-1/gift", "POST", {
      type: "coins",
      amount: 10_001
    }, { uid: "alice" })).status, 400);
    assert.equal((await send("/api/friends/recipient-1/gift", "POST", {
      type: "diamonds",
      amount: 1_001
    }, { uid: "alice" })).status, 400);
    const admDiamondGift = await send("/api/friends/recipient-1/gift", "POST", {
      type: "diamonds",
      amount: 1_000
    }, { uid: "alice" });
    assert.equal(admDiamondGift.status, 200);
    assert.equal((await admDiamondGift.json()).balance, 10_000_000_000);
    assert.equal(profiles.get("alice").profile.state.diamonds, 10_000_000_000);
    assert.equal(profiles.get("recipient-1").profile.state.inbox.rewards.at(-1).amount, 1_000);

    const admPassGift = await send("/api/friends/recipient-2/gift-pass", "POST", {}, { uid: "alice" });
    assert.equal(admPassGift.status, 200);
    const admPassReceipt = await admPassGift.json();
    assert.equal(admPassReceipt.admPassGiftCount, 10);
    assert.equal(admPassReceipt.cost, 0);
    assert.equal((await send("/api/friends/recipient-1/gift-pass", "POST", {}, { uid: "alice" })).status, 409);

    const renamed = await send("/api/me/username", "PUT", { username: "AliceNova" }, { uid: "alice" });
    assert.equal(renamed.status, 200);
    assert.equal((await renamed.json()).profile.username, "AliceNova");
    assert.equal((await send("/api/me/username", "PUT", { username: "AliceNova2" }, { uid: "alice" })).status, 409);

    const forgedAdmState = await send("/api/me", "PUT", {
      state: {
        coins: 5,
        diamonds: 7,
        admEnabled: false,
        admPassGiftCount: 0,
        rankedModeUnlocked: true
      }
    }, { uid: "alice" });
    assert.equal(forgedAdmState.status, 200);
    const savedAdmState = (await forgedAdmState.json()).state;
    assert.equal(savedAdmState.coins, 10_000_000_000);
    assert.equal(savedAdmState.diamonds, 10_000_000_000);
    assert.equal(savedAdmState.admPassGiftCount, 10);
    assert.equal(savedAdmState.rankedModeUnlocked, true);
    assert.equal(profiles.get("alice").profile.admEnabled, true);
    const admLogin = await send("/api/admin/login", "POST", {}, { uid: "alice" });
    assert.equal(admLogin.status, 200);
    const admPanel = await admLogin.json();
    assert.equal(admPanel.role, "permanent");
    assert.equal((await send("/api/admin/session", "POST", null, {
      adminToken: admPanel.token
    })).status, 200);
    const admCreatorGrant = await send("/api/admin/players/recipient-3/creator", "PUT", {
      enabled: true
    }, { adminToken: admPanel.token });
    assert.equal(admCreatorGrant.status, 200);

    const directAdmLogin = await send("/api/admin/login", "POST", {}, { uid: "adm-owner" });
    assert.equal(directAdmLogin.status, 200);
    assert.equal((await directAdmLogin.json()).role, "permanent");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("friends can accept requests, view collections, and gift the premium pass atomically", async () => {
  const keyPair = await crypto.subtle.generateKey({
    name: "RSASSA-PKCS1-v1_5",
    modulusLength: 2048,
    publicExponent: new Uint8Array([1, 0, 1]),
    hash: "SHA-256"
  }, true, ["sign", "verify"]);
  const privateKey = Buffer.from(await crypto.subtle.exportKey("pkcs8", keyPair.privateKey)).toString("base64");
  const encodeValue = (value) => {
    if (value === null) return { nullValue: null };
    if (typeof value === "string") return { stringValue: value };
    if (typeof value === "boolean") return { booleanValue: value };
    if (typeof value === "number") return { integerValue: String(value) };
    if (Array.isArray(value)) return { arrayValue: { values: value.map(encodeValue) } };
    return { mapValue: { fields: Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, encodeValue(child)])
    ) } };
  };
  const decodeValue = (value) => {
    if ("nullValue" in value) return null;
    if ("stringValue" in value) return value.stringValue;
    if ("booleanValue" in value) return value.booleanValue;
    if ("integerValue" in value) return Number(value.integerValue);
    if ("arrayValue" in value) return (value.arrayValue.values || []).map(decodeValue);
    if ("mapValue" in value) {
      return Object.fromEntries(Object.entries(value.mapValue.fields).map(([key, child]) => [key, decodeValue(child)]));
    }
    return null;
  };
  const encodeFields = (profile) => Object.fromEntries(
    Object.entries(profile).map(([key, value]) => [key, encodeValue(value)])
  );
  const profiles = new Map([
    ["alice", {
      profile: {
        uid: "alice",
        username: "Alice",
        normalizedName: "alice",
        bestScore: 20,
        banned: false,
        friends: [],
        friendRequestsReceived: [],
        friendRequestsSent: [],
        state: { coins: 2000, diamonds: 1200, battlePass: { level: 1, premium: false }, inbox: { messages: [], rewards: [] } }
      },
      updateTime: "1"
    }],
    ["bob", {
      profile: {
        uid: "bob",
        username: "Bob",
        normalizedName: "bob",
        bestScore: 40,
        banned: false,
        friends: [],
        friendRequestsReceived: [],
        friendRequestsSent: [],
        state: {
          coins: 10,
          diamonds: 0,
          ownedSkins: ["ship-common", "ship-special-flame"],
          battlePass: { level: 7, premium: false },
          inbox: { messages: [], rewards: [] }
        }
      },
      updateTime: "1"
    }]
  ]);
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(input);
    if (url.hostname === "identitytoolkit.googleapis.com") {
      const { idToken } = JSON.parse(init.body);
      return Response.json({ users: [{ localId: idToken.split("-")[0] }] });
    }
    if (url.hostname === "oauth2.googleapis.com") {
      return Response.json({ access_token: "test-access-token" });
    }
    if (url.hostname !== "firestore.googleapis.com") {
      throw new Error(`Unexpected request: ${url.href}`);
    }
    if (url.pathname.endsWith("/documents:runQuery")) {
      const query = JSON.parse(init.body);
      const normalizedName = query.structuredQuery.where.fieldFilter.value.stringValue;
      const match = [...profiles.values()].find(({ profile }) => profile.normalizedName === normalizedName);
      return Response.json(match
        ? [{ document: { fields: encodeFields(match.profile), updateTime: match.updateTime } }]
        : []);
    }
    if (url.pathname.endsWith("/documents:commit")) {
      const { writes } = JSON.parse(init.body);
      const updates = writes.map((write) => {
        const uid = decodeURIComponent(write.update.name.split("/").at(-1));
        const current = profiles.get(uid);
        if (!current || write.currentDocument?.updateTime !== current.updateTime) return null;
        return { uid, current, fields: write.update.fields };
      });
      if (updates.some((update) => !update)) {
        return Response.json({ error: { message: "Update time mismatch." } }, { status: 409 });
      }
      for (const { uid, current, fields } of updates) {
        profiles.set(uid, { profile: Object.fromEntries(
          Object.entries(fields).map(([key, value]) => [key, decodeValue(value)])
        ), updateTime: String(Number(current.updateTime) + 1) });
      }
      return Response.json({});
    }
    const uid = decodeURIComponent(url.pathname.split("/").at(-1));
    const document = profiles.get(uid);
    return document
      ? Response.json({ fields: encodeFields(document.profile), updateTime: document.updateTime })
      : Response.json({ error: { message: "Not found." } }, { status: 404 });
  };

  const env = {
    FIREBASE_API_KEY: "test-api-key",
    FIREBASE_PROJECT_ID: "test-project",
    FIREBASE_SERVICE_ACCOUNT_EMAIL: "worker@test-project.iam.gserviceaccount.com",
    FIREBASE_PRIVATE_KEY: `-----BEGIN PRIVATE KEY-----\n${privateKey}\n-----END PRIVATE KEY-----`
  };
  const send = (path, method, body, uid) => worker.fetch(new Request(`https://game.test${path}`, {
    method,
    headers: {
      ...(body ? { "content-type": "application/json" } : {}),
      authorization: `Bearer ${uid}-token`
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  }), env);

  try {
    const sent = await send("/api/friends/requests", "POST", {
      identifierType: "username",
      identifier: "Bob"
    }, "alice");
    assert.equal(sent.status, 201);
    const requestId = (await sent.json()).request.id;

    const pending = await send("/api/friends", "GET", null, "bob");
    assert.equal((await pending.json()).incoming[0].username, "Alice");
    assert.equal((await send(`/api/friends/requests/${requestId}/accept`, "POST", {}, "bob")).status, 200);

    const friends = await send("/api/friends", "GET", null, "alice");
    assert.equal((await friends.json()).friends[0].uid, "bob");
    const inventory = await send("/api/friends/bob/profile", "GET", null, "alice");
    assert.ok((await inventory.json()).profile.ownedSkins.includes("ship-special-flame"));

    const staleRecipientState = structuredClone(profiles.get("bob").profile.state);
    const gift = await send("/api/friends/bob/gift-pass", "POST", {}, "alice");
    assert.equal(gift.status, 200);
    const receipt = await gift.json();
    assert.equal(receipt.diamonds, 600);
    assert.equal(receipt.friendPassGiftCount, 1);
    assert.equal(profiles.get("alice").profile.state.diamonds, 600);
    assert.equal(profiles.get("bob").profile.state.battlePass.premium, true);
    assert.equal(profiles.get("bob").profile.state.inbox.messages.length, 1);

    const resourceGift = await send("/api/friends/bob/gift", "POST", {
      type: "coins",
      amount: 150
    }, "alice");
    assert.equal(resourceGift.status, 200);
    const resourceReceipt = await resourceGift.json();
    assert.equal(resourceReceipt.balance, 1850);
    assert.equal(resourceReceipt.friendResourceGiftCount, 1);
    assert.equal(resourceReceipt.friendGiftCoinsSpent, 150);
    assert.equal(profiles.get("bob").profile.state.inbox.rewards[0].source, "friend-gift");
    assert.equal(profiles.get("bob").profile.state.inbox.rewards[0].amount, 150);

    const staleSenderSave = await send("/api/me", "PUT", {
      state: {
        coins: 2000,
        diamonds: 1200,
        friendPassGiftCount: 0,
        friendResourceGiftCount: 0,
        friendGiftCoinsSpent: 0,
        friendGiftDiamondsSpent: 0,
        battlePass: { level: 1, premium: false },
        inbox: { messages: [], rewards: [] }
      }
    }, "alice");
    assert.equal(staleSenderSave.status, 200);
    const savedSenderState = (await staleSenderSave.json()).state;
    assert.equal(savedSenderState.diamonds, 600);
    assert.equal(savedSenderState.coins, 1850);
    assert.equal(profiles.get("alice").profile.state.friendPassGiftCount, 1);
    assert.equal(profiles.get("alice").profile.state.friendResourceGiftCount, 1);

    const staleRecipientSave = await send("/api/me", "PUT", { state: staleRecipientState }, "bob");
    assert.equal(staleRecipientSave.status, 200);
    const savedRecipientState = (await staleRecipientSave.json()).state;
    assert.equal(savedRecipientState.battlePass.premium, true);
    assert.equal(savedRecipientState.inbox.messages.length, 1);
    assert.equal(savedRecipientState.inbox.rewards.length, 1);
    assert.equal(savedRecipientState.inbox.rewards[0].source, "friend-gift");

    const maximum = 10_000_000_000;
    const cappedSave = await send("/api/me", "PUT", {
      state: {
        coins: maximum + 1,
        diamonds: maximum + 2,
        bestScore: maximum + 3,
        eventProgress: { event: maximum + 4 },
        eventPhaseProgress: {
          "natal-yeti-2026": 10,
          "bad key": 2,
          "unfinished-event": -1,
          "other-valid-event": 2
        },
        weeklyCompetition: { weekId: "2026-11-22", score: maximum + 5, aiScores: [maximum + 6] },
        weeklyHistory: [{ weekId: "2026-11-22", score: maximum + 7, aiScores: [maximum + 8] }],
        inbox: { messages: [], rewards: [] }
      }
    }, "bob");
    assert.equal(cappedSave.status, 200);
    const cappedState = (await cappedSave.json()).state;
    assert.equal(cappedState.coins, maximum);
    assert.equal(cappedState.diamonds, maximum);
    assert.equal(cappedState.bestScore, maximum);
    assert.equal(cappedState.eventProgress.event, maximum);
    assert.deepEqual(cappedState.eventPhaseProgress, {
      "natal-yeti-2026": 3,
      "other-valid-event": 2
    });
    assert.equal(cappedState.weeklyCompetition.score, maximum);
    assert.equal(cappedState.weeklyCompetition.aiScores[0], maximum);
    assert.equal(cappedState.weeklyHistory[0].score, maximum);
    assert.equal(cappedState.weeklyHistory[0].aiScores[0], maximum);
    assert.equal(profiles.get("bob").profile.bestScore, maximum);

    assert.equal((await send("/api/friends/bob/gift-pass", "POST", {}, "alice")).status, 409);
    assert.equal(profiles.get("alice").profile.state.diamonds, 600);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
