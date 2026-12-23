import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

const [store, skins, badges, events, clanCrests, battlePass, solarPass, app, html, style, masterSite, masterAdminScript, adminRequestSite, adminRequestScript, worker, wrangler, weeklyCompetitionSource, missions, promoCodes, profileFrames] = await Promise.all([
  readFile(new URL("../data/store.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../data/skins.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../data/badges.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../data/events.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../data/clan-crests.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../data/battle-pass.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../data/battle-pass-2027.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../js/app.js", import.meta.url), "utf8"),
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../css/style.css", import.meta.url), "utf8"),
  readFile(new URL("../SITES/master.html", import.meta.url), "utf8"),
  readFile(new URL("../SITES/master.js", import.meta.url), "utf8"),
  readFile(new URL("../SITES/request-admin.html", import.meta.url), "utf8"),
  readFile(new URL("../SITES/request-admin.js", import.meta.url), "utf8"),
  readFile(new URL("./index.js", import.meta.url), "utf8"),
  readFile(new URL("./wrangler.toml", import.meta.url), "utf8"),
  readFile(new URL("../js/weekly-competition.js", import.meta.url), "utf8"),
  readFile(new URL("../data/missions.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../data/promo-codes.json", import.meta.url), "utf8").then(JSON.parse),
  readFile(new URL("../data/profile-frames.json", import.meta.url), "utf8").then(JSON.parse)
]);

const weeklyCompetitionContext = {};
runInNewContext(weeklyCompetitionSource, weeklyCompetitionContext);
const weeklyCompetition = weeklyCompetitionContext.WeeklyCompetition;

test("clan crest catalog contains 30 unique presets in all five requested categories", () => {
  assert.equal(clanCrests.crests.length, 30);
  assert.equal(new Set(clanCrests.crests.map((crest) => crest.id)).size, 30);
  assert.deepEqual(
    [...new Set(clanCrests.crests.map((crest) => crest.category))].sort(),
    ["arcano", "coroa", "estandarte", "geometrico", "medalhao"]
  );
  assert.ok(clanCrests.crests.every((crest) => crest.name && crest.base && crest.emblem));
});

test("clan lobby exposes discovery, creation, access settings, and member requests", () => {
  const neonCla = promoCodes.codes.find((entry) => entry.code === "NEONCLA");
  assert.equal(neonCla?.active, true);
  assert.deepEqual(neonCla?.unlockFeatures, ["clans"]);
  assert.match(app, /clanNameEditHint/);
  assert.match(app, /function hasClanPreviewAccess/);
  assert.match(worker, /alreadyActive: true/);
  assert.match(app, /name: data\.get\("name"\)/);
  assert.match(app, /dataset\.clanLike/);
  assert.match(app, /clan-ai-chat-form/);
  assert.match(worker, /async function toggleClanLike/);
  assert.match(worker, /async function chatWithClanAi/);
  assert.match(app, /clan-real-negotiation-form/);
  assert.match(app, /clanOfferAccept/);
  assert.match(worker, /async function createClanSaleOffer/);
  assert.match(worker, /async function respondClanSaleOffer/);
  assert.match(worker, /acquiredBy/);
  assert.match(worker, /São necessárias 50 Néonitas para alterar o nome do clã/);
  assert.match(html, /id="clans-quick-button"[^>]+data-screen="clans"/);
  assert.match(html, /id="screen-clans"/);
  assert.match(html, /id="clans-list"/);
  assert.match(html, /id="clan-create-dialog"/);
  assert.match(html, /<option value="approval"[^>]*>Solicitar autorização<\/option>/);
  assert.match(app, /cloudRequest\("\/api\/clans"/);
  assert.match(app, /data\.get\("crestId"\)/);
  assert.match(app, /function answerClanRequestFromUi/);
  assert.match(html, /id="clan-pagination"/);
  assert.match(app, /function contributeClanCoins|\/contribute/);
  assert.match(worker, /async function processClanInactivity/);
  assert.match(worker, /controller\.cron === "0 3 \* \* \*"/);
  assert.match(worker, /Date\.now\(\) >= CLAN_PUBLIC_RELEASE_AT/);
  const gateStart = app.indexOf("function clanFeaturesEnabled()");
  const gateEnd = app.indexOf("\nfunction getRankedConfig()", gateStart);
  const gateContext = {
    GAME_VERSION_AFTER_PATCH: "1.1.7.4",
    RANKED_RELEASE_VERSION: "1.2",
    account: { cloudUid: "player", admEnabled: true, redeemedPromoCodes: [] },
    versionIsAtLeast: () => false,
    currentGameVersion: () => "1.1.7.4",
    isGuestAccount: () => false,
    isDevelopmentVersion: () => false,
    hasAdminPanelAccess: () => false,
    hasClanPreviewAccess: function () { return true; }
  };
  runInNewContext(
    `${app.slice(gateStart, gateEnd)}\nglobalThis.clanFeaturesEnabled = clanFeaturesEnabled;`,
    gateContext
  );
  assert.equal(gateContext.clanFeaturesEnabled(), false);
  gateContext.account.redeemedPromoCodes = ["NEONCLA"];
  gateContext.hasAdminPanelAccess = () => true;
  assert.equal(gateContext.clanFeaturesEnabled(), true);
  gateContext.account.redeemedPromoCodes = [];
  gateContext.versionIsAtLeast = () => true;
  assert.equal(gateContext.clanFeaturesEnabled(), true);
  assert.match(worker, /url\.pathname\.startsWith\("\/api\/clans"\)/);
  assert.match(worker, /clanMembers\(clan\)\.length \+ boundedInteger\(clan\.hiredAi, 15\)/);
  assert.match(worker, /async scheduled\(controller, env, ctx\)/);
  assert.match(wrangler, /crons = \["5 21 \* \* \*", "0 3 \* \* \*"\]/);
});

test("clan sections render as separate accessible tabs and panels", () => {
  assert.match(html, /id="clan-tabs" role="tablist"/);
  assert.match(html, /id="clans-browser" role="tabpanel"/);
  assert.match(html, /id="clan-own-panel" role="tabpanel"[^>]*hidden/);
  assert.match(app, /\["overview", t\("clanOverview"\)\]/);
  assert.match(app, /\["members", t\("clanMembers"\)\]/);
  assert.match(app, /\["management", t\("clanManagement"\)\]/);
  assert.match(app, /function renderClanMembers\(/);
  assert.match(app, /button\.setAttribute\("aria-selected", String\(activeClansTab === tab\)\)/);
  assert.match(app, /event\.key === "ArrowRight"/);
  assert.match(app, /activeClansTab = "overview";/);
  assert.match(style, /\.clan-overview-grid\s*\{[^}]*grid-template-columns: repeat\(4/);
});

test("clan battle simulation applies upgrades and resolves non-divisible firing intervals", () => {
  const start = worker.indexOf("const CLAN_UPGRADE_TYPES");
  const end = worker.indexOf("\nfunction publicClan(", start);
  const context = {
    boundedInteger(value, maximum) {
      return Number.isSafeInteger(value) && value >= 0 ? Math.min(value, maximum) : 0;
    }
  };
  runInNewContext(
    `${worker.slice(start, end)}\nglobalThis.clanBattleResult = clanBattleResult;`,
    context
  );
  const baseline = context.clanBattleResult({
    upgrades: { attack: 1, defense: 1, health: 1, fireRate: 1 }
  }, "2026-11-15");
  assert.equal(baseline.defended, false);
  assert.equal(baseline.rewardTrophies, 20);
  assert.equal(baseline.shipHealth, 0);
  assert.equal(baseline.maxHealth, 4000);

  const lowDamage = context.clanBattleResult({
    upgrades: { attack: 3, defense: 1, health: 1, fireRate: 1 }
  }, "2026-11-15");
  assert.equal(lowDamage.defended, false);
  assert.equal(lowDamage.damageLevel, "low");
  assert.equal(lowDamage.rewardTrophies, 50);

  const upgraded = context.clanBattleResult({
    upgrades: { attack: 25, defense: 25, health: 25, fireRate: 25 },
    preparedUpgrades: { attack: 25, defense: 25, health: 25, fireRate: 25 },
    preparedFor: "2026-11-15"
  }, "2026-11-15");
  assert.equal(upgraded.maxHealth, 13600);
  assert.equal(upgraded.defended, true);
  assert.equal(upgraded.enemyHealth, 0);
  assert.ok(upgraded.elapsedMs < baseline.elapsedMs);
});

test("clan Luck Drops use the specified four-tier odds and outcome reward tables", () => {
  const start = worker.indexOf("function clanLuckAmount(");
  const end = worker.indexOf("\nasync function resolveClanBattle(", start);
  const getTier = (random, result) => {
    const context = { Math: { random: () => random } };
    runInNewContext(
      `${worker.slice(start, end)}\nglobalThis.clanLuckAmount = clanLuckAmount;`,
      context
    );
    return context.clanLuckAmount(result);
  };
  const draws = [0, 0.05, 0.2, 0.75];
  assert.deepEqual(draws.map((draw) => getTier(draw, { defended: true })), [400, 200, 100, 50]);
  assert.deepEqual(draws.map((draw) => getTier(draw, { damageLevel: "low" })), [300, 200, 100, 50]);
  assert.deepEqual(draws.map((draw) => getTier(draw, { damageLevel: "total" })), [100, 50, 30, 20]);
});

test("NEONRANK promo unlocks ranked for the redeeming account", () => {
  const promo = promoCodes.codes.find((entry) => entry.code === "NEONRANK");
  assert.equal(promo.active, true);
  assert.deepEqual(promo.unlockFeatures, ["ranked"]);
  assert.deepEqual(promo.rewards, []);
  const promoValidationStart = app.indexOf("function validatePromoCodeData(");
  const promoValidationEnd = app.indexOf("\nfunction validateRankedData(", promoValidationStart);
  const validationContext = { skinCategories: ["ship", "shield", "shot"] };
  runInNewContext(
    `${app.slice(promoValidationStart, promoValidationEnd)}\nglobalThis.validatePromoCodeData = validatePromoCodeData;`,
    validationContext
  );
  assert.doesNotThrow(() => validationContext.validatePromoCodeData(promoCodes, skins));
  const invalidCodes = JSON.parse(JSON.stringify(promoCodes));
  invalidCodes.codes.find((entry) => entry.code === "NEONRANK").unlockFeatures.push("master");
  assert.throws(() => validationContext.validatePromoCodeData(invalidCodes, skins));
  assert.match(app, /rankedModeUnlocked: account\.rankedModeUnlocked \|\| unlocksRanked/);
  assert.match(app, /rankedModeUnlocked: nextAccount\.rankedModeUnlocked === true/);
  assert.match(app, /account = normalizedAccount;\s+if \(rankedFeaturesEnabled\(\) && rankedLeagueData\) integrateRankedCatalog\(\);/);
  assert.match(app, /promo\.unlockFeatures\.some\(\(feature\) => !\["debug", "ranked", "clans"\]\.includes\(feature\)\)/);
  assert.match(worker, /state\.rankedModeUnlocked = state\.rankedModeUnlocked === true/);

  const source = app.slice(
    app.indexOf("function rankedFeaturesEnabled()"),
    app.indexOf("\nfunction getRankedConfig()")
  );
  const context = {
    GAME_VERSION_AFTER_PATCH: "1.1.7.4",
    RANKED_RELEASE_VERSION: "1.2",
    currentGameVersion: () => "1.1.7.4",
    isGuestAccount: () => false,
    account: { rankedModeUnlocked: false },
    isDevelopmentVersion: () => false
  };
  runInNewContext(`${source}\nglobalThis.rankedFeaturesEnabled = rankedFeaturesEnabled;`, context);
  assert.equal(context.rankedFeaturesEnabled(), false);
  context.account.rankedModeUnlocked = true;
  assert.equal(context.rankedFeaturesEnabled(), true);
});

test("player-facing errors and help no longer expose internal file paths", () => {
  assert.doesNotMatch(app, /Configure a URL pública do Worker em js\/config\.js/);
  assert.doesNotMatch(app, /códigos podem ser vistos no arquivo data\/promo-codes\.json/i);
  assert.doesNotMatch(app, /Erro ao carregar os arquivos do jogo/);
  assert.doesNotMatch(app, /no arquivo da loja/i);
  assert.doesNotMatch(app, /hospeda somente os arquivos do jogo/i);
  assert.doesNotMatch(adminRequestScript, /Configure a URL pública do Worker em js\/config\.js/);
});

test("public profiles hide ranked rank and history until the owner opts in", () => {
  const publicProfileSource = worker.slice(
    worker.indexOf("function ownedBattlePassSeasonIds("),
    worker.indexOf("\nfunction adminRoleForProfile(")
  );
  const context = {
    MAX_GAME_SCORE: 10_000_000_000,
    boundedInteger(value) {
      return Number.isSafeInteger(value) && value >= 0 ? value : 0;
    },
    publicNameColor: () => "gray"
  };
  runInNewContext(`${publicProfileSource}\nglobalThis.publicProfile = publicProfile;`, context);
  const profile = {
    uid: "player",
    username: "Player",
    state: {
      rankedProfileVisible: false,
      rankedLeague: {
        trophies: 700,
        bestRunScore: 120000,
        rewardedIds: ["division-1"],
        history: [{ seasonId: "season-1", endedAt: 1, trophies: 700, nationalPlace: 2, globalPlace: 3 }]
      }
    }
  };
  assert.equal(context.publicProfile(profile).rankedLeague, null);
  profile.state.rankedProfileVisible = true;
  const publicLeague = context.publicProfile(profile).rankedLeague;
  assert.equal(publicLeague.trophies, 700);
  assert.equal(publicLeague.history.length, 1);
  assert.equal("bestRunScore" in publicLeague, false);
  assert.equal("rewardedIds" in publicLeague, false);

  profile.state.battlePass = {
    seasonId: "neon-2026",
    premium: true,
    seasonProgress: {
      "solar-system-2027": { premium: true },
      "neon-2025": { premium: false }
    }
  };
  let publicPasses = context.publicProfile(profile);
  assert.equal(publicPasses.battlePassCollectionVisible, true);
  assert.deepEqual([...publicPasses.ownedBattlePassSeasons].sort(), ["neon-pass-2026", "solar-system-2027"]);
  profile.state.battlePassCollectionVisible = false;
  publicPasses = context.publicProfile(profile);
  assert.equal(publicPasses.battlePassCollectionVisible, false);
  assert.equal(publicPasses.ownedBattlePassSeasons.length, 0);

  profile.state.battlePassCollectionVisible = true;
  profile.state.battlePass = { premium: false, seasonProgress: {} };
  profile.badges = { "pre-pass-2026": 1 };
  publicPasses = context.publicProfile(profile);
  assert.deepEqual([...publicPasses.ownedBattlePassSeasons], ["neon-pass-2026"]);

  profile.badges = {};
  profile.state.battlePass = { premium: false, seasonProgress: {} };
  profile.state.passPresalePurchases = ["solar-system-2027"];
  publicPasses = context.publicProfile(profile);
  assert.deepEqual([...publicPasses.ownedBattlePassSeasons], ["solar-system-2027"]);
});

test("ranked weekly missions reward once per week and reset with the ranked week", () => {
  const missionConfigStart = app.indexOf("const RANKED_WEEKLY_MISSIONS");
  const missionConfigEnd = app.indexOf("\nconst DAILY_SCORE_REWARD", missionConfigStart);
  const missionFunctionsStart = app.indexOf("function currentRankedWeeklyMissions(");
  const missionFunctionsEnd = app.indexOf("\nfunction grantRankedDivisionRewards(", missionFunctionsStart);
  const context = {
    MAX_GAME_SCORE: 10_000_000_000,
    MAX_CURRENCY_BALANCE: 10_000_000_000,
    weekId: "2026-11-29",
    currentWeekId: () => context.weekId
  };
  runInNewContext(
    `${app.slice(missionConfigStart, missionConfigEnd)}\n${app.slice(missionFunctionsStart, missionFunctionsEnd)}\nglobalThis.progressRankedWeeklyMissions = progressRankedWeeklyMissions;`,
    context
  );
  const first = context.progressRankedWeeklyMissions({
    coins: 50,
    rankedWeeklyMissions: { weekId: context.weekId, matches: 0, score: 0, rewardedIds: [] }
  }, 15000);
  assert.equal(first.completedCount, 3);
  assert.equal(first.coinsEarned, 5600);
  assert.equal(first.account.coins, 5650);
  const repeated = context.progressRankedWeeklyMissions(first.account, 0);
  assert.equal(repeated.coinsEarned, 0);
  assert.equal(repeated.account.coins, first.account.coins);

  context.weekId = "2026-12-06";
  const nextWeek = context.progressRankedWeeklyMissions(first.account, 0);
  assert.equal(nextWeek.account.rankedWeeklyMissions.weekId, context.weekId);
  assert.equal(nextWeek.account.rankedWeeklyMissions.matches, 1);
  assert.equal(nextWeek.coinsEarned, 100);
});

test("the weekly AI race opens Sundays at 10 in Sao Paulo and advances rival scores", () => {
  const beforeFirstRace = weeklyCompetition.currentWindow(Date.parse("2026-11-15T12:59:59Z"));
  assert.equal(beforeFirstRace.weekId, "2026-11-15");
  assert.equal(beforeFirstRace.weekNumber, 1);
  assert.equal(beforeFirstRace.startAt, Date.parse("2026-11-15T13:00:00Z"));

  const firstRace = weeklyCompetition.currentWindow(Date.parse("2026-11-15T13:00:00Z"));
  assert.equal(firstRace.weekNumber, 1);
  assert.equal(firstRace.endAt, Date.parse("2026-11-22T13:00:00Z"));
  assert.equal(weeklyCompetition.currentWindow(firstRace.endAt).weekNumber, 2);

  const noScoreRivals = weeklyCompetition.aiScores({ progress: 1 });
  assert.deepEqual([...noScoreRivals], [2000, 4500, 8000, 15000, 50000]);
  const activeRivals = weeklyCompetition.aiScores({
    weeklyScore: 20000,
    bestScore: 50000,
    progress: 0.5
  });
  assert.ok(activeRivals.some((score) => score > 20000));
  assert.deepEqual(
    [...weeklyCompetition.aiScores({ progress: 0.5, previousScores: noScoreRivals })],
    [...noScoreRivals]
  );
});

test("the 40-level Neon Pass preserves existing rewards and adds timed trials, charges, coins, and gold", () => {
  const validationSource = app.slice(
    app.indexOf("function validateBattlePassData("),
    app.indexOf("function validateEventData(")
  );
  const validationContext = {
    profileFrameData: profileFrames,
    skinData: skins,
    skinCategories: ["ship", "shield", "shot"],
    STARTING_ABILITIES: [{ id: "triple" }, { id: "shield" }, { id: "extra-lives" }],
    BATTLE_PASS_TRIAL_SKIN_IDS: new Set([
      "shot-candy-cane", "shield-christmas-lights", "ship-christmas-tree"
    ]),
    findSkin(skinId) {
      return Object.values(skins.categories).flat().find((skin) => skin.id === skinId);
    }
  };
  runInNewContext(`${validationSource}\nglobalThis.validateBattlePassData = validateBattlePassData;`, validationContext);
  validationContext.validateBattlePassData(JSON.parse(JSON.stringify(battlePass)));
  validationContext.validateBattlePassData(JSON.parse(JSON.stringify(solarPass)));

  assert.equal(battlePass.levels.length, 40);
  assert.equal(solarPass.levels.length, 40);
  assert.equal(battlePass.seasonName["pt-BR"], "Natal Neon");
  assert.equal(Date.parse(battlePass.endsAt), Date.parse(solarPass.visibleFrom));
  assert.equal(solarPass.seasonName["pt-BR"], "O Sol");
  assert.equal(battlePass.levelRequirements.length, 40);
  assert.ok(battlePass.levelRequirements.slice(30).every((count) => count === 25));
  const premiumSkins = battlePass.levels.slice(0, 30).flatMap((level) => level.premium)
    .filter((reward) => reward.type === "skin").map(({ skinId }) => skinId);
  for (const skinId of ["shot-candy-cane", "shield-christmas-lights", "ship-christmas-tree"]) {
    assert.ok(premiumSkins.includes(skinId));
  }
  for (const track of ["free", "premium"]) {
    const originalRewards = battlePass.levels.slice(0, 30).flatMap((level) => level[track])
      .filter((reward) => reward.type !== "skin-trial" && reward.type !== "name-color");
    for (const [type, count] of Object.entries({ drop: 10, charge: 5, coins: 5, empty: 5 })) {
      assert.equal(originalRewards.filter((reward) => reward.type === type).length, count);
    }
  }
  for (const [levelNumber, skinId] of [
    [5, "shot-candy-cane"],
    [15, "shield-christmas-lights"],
    [35, "ship-christmas-tree"]
  ]) {
    assert.ok(battlePass.levels[levelNumber - 1].free.some((reward) =>
      reward.type === "skin-trial" && reward.skinId === skinId && reward.durationDays === 14));
  }
  assert.ok(battlePass.levels[24].premium.some((reward) =>
    reward.type === "name-color" && reward.color === "gold"));
  assert.deepEqual(
    ["free", "premium"].map((track) =>
      battlePass.levels[38][track].find((reward) => reward.type === "coins")?.amount),
    [10000, 10000]
  );
  assert.ok(solarPass.levels[9].premium.some((reward) => reward.skinId === "ship-mercury"));
  assert.deepEqual(
    solarPass.levels[24].premium.filter((reward) => reward.type === "skin").map((reward) => reward.skinId),
    ["ship-earth", "shield-earth-moon", "shot-earth-radio"]
  );
  assert.deepEqual(solarPass.levels[34].premium, [
    { type: "profile-frame", frameId: "solar_earth_banner" }
  ]);
  assert.deepEqual(solarPass.luckDrop.coinRewards, { common: 200, uncommon: 300 });
  assert.deepEqual(solarPass.luckDrop.skinIds, ["ship-red-diamond", "shield-hot-gold", "shot-diffuse"]);
  assert.deepEqual(
    solarPass.levels[39].premium.filter((reward) => reward.type === "skin").map((reward) => reward.skinId),
    ["ship-sun", "shield-sun-crown", "shot-sun-jets"]
  );
  assert.deepEqual(solarPass.levels[14].free.filter((reward) => reward.type === "skin").map(({ category, skinId }) =>
    [category, skinId]), [["shield", "shield-mars-moons"]]);
  assert.ok(solarPass.levels[38].free.some((reward) => reward.skinId === "shield-satellites"));
  assert.deepEqual(
    battlePass.levels.slice(31, 40).flatMap((level) =>
      ["free", "premium"].flatMap((track) => level[track]
        .filter((reward) => reward.type === "starting-charge")
        .map(({ abilityId, amount }) => [abilityId, amount]))),
    [
      ["triple", 2], ["triple", 2],
      ["shield", 1], ["shield", 1],
      ["extra-lives", 2], ["extra-lives", 2],
      ["triple", 1], ["triple", 1]
    ]
  );
  assert.match(app, /clamp\(activePassProgress\.level, 1, maximumPassLevel\)/);
  assert.match(app, /function expireSkinTrials\(\)/);
  assert.match(app, /function selectNameColor\(color\)/);
  assert.match(html, /id="profile-name-colors"/);
  assert.match(worker, /function publicNameColor\(profile\)/);

  const nameColorsSource = app.slice(
    app.indexOf("const NAME_COLORS ="),
    app.indexOf("const DEFAULT_NAME_COLORS =")
  );
  const nameColorsContext = {};
  runInNewContext(`${nameColorsSource}\nglobalThis.NAME_COLORS = NAME_COLORS;`, nameColorsContext);
  assert.deepEqual(
    Object.entries(nameColorsContext.NAME_COLORS).filter(([, color]) => color.price > 0)
      .map(([name, color]) => [name, color.price]),
    [["purple", 1000], ["green", 1000], ["yellow", 1000], ["blue", 1000]]
  );
});

test("pass profile emblems use the correct season and only reveal Solar at presale or launch", () => {
  const selectionSource = app.slice(
    app.indexOf("function selectBattlePassCatalog("),
    app.indexOf("let profileRequestId")
  );
  const selectionContext = {
    originalBattlePassData: battlePass,
    solarSystemBattlePassData: solarPass,
    battlePassData: null
  };
  runInNewContext(
    `${selectionSource}\nglobalThis.selectPassCatalog = selectBattlePassCatalog;`,
    selectionContext
  );
  selectionContext.selectPassCatalog(Date.parse("2026-12-30T12:00:00-03:00"));
  assert.equal(selectionContext.battlePassData.id, "neon-pass-2026");
  selectionContext.selectPassCatalog(Date.parse("2027-01-01T00:00:00-03:00"));
  assert.equal(selectionContext.battlePassData.seasonId, "solar-system-2027");

  const passSource = app.slice(
    app.indexOf("function battlePassSeasonId("),
    app.indexOf("function renderLeagueSummary(")
  );
  const clock = { now: 0 };
  const context = {
    originalBattlePassData: battlePass,
    solarSystemBattlePassData: solarPass,
    storeData: store,
    Date: {
      now: () => clock.now,
      parse: Date.parse
    },
    timestamp(value) {
      return Number.isFinite(value) ? value : Date.parse(value);
    },
    t(key) {
      return key;
    },
    localizedText(value) {
      return value["pt-BR"];
    },
    document: {
      createElement() {
        return {
          className: "",
          children: [],
          setAttribute() {},
          append(...children) {
            this.children.push(...children);
          }
        };
      }
    }
  };
  runInNewContext(`${passSource}\nglobalThis.renderPasses = renderBattlePassCollection;`, context);

  const renderAt = (date, ownedSeasonIds) => {
    clock.now = Date.parse(date);
    const element = {
      hidden: false,
      children: [],
      replaceChildren(...children) {
        this.children = children;
      },
      append(...children) {
        this.children.push(...children);
      }
    };
    context.renderPasses(element, ownedSeasonIds);
    return JSON.parse(JSON.stringify(element.children
      .filter((child) => child.className.startsWith("profile-pass-card"))
      .map((card) => card.className)));
  };

  assert.deepEqual(
    renderAt("2026-12-30T12:00:00-03:00", ["neon-pass-2026"]),
    ["profile-pass-card owned"]
  );
  assert.deepEqual(
    renderAt("2026-12-31T12:00:00-03:00", ["neon-pass-2026"]),
    ["profile-pass-card owned"]
  );
  assert.deepEqual(
    renderAt("2026-12-31T12:00:00-03:00", ["neon-pass-2026", "solar-system-2027"]),
    ["profile-pass-card owned", "profile-pass-card owned"]
  );
  assert.deepEqual(
    renderAt("2027-01-01T00:00:00-03:00", ["neon-pass-2026"]),
    ["profile-pass-card owned", "profile-pass-card silver"]
  );
});

test("temporary skins expire, while name-color purchases charge the wallet only once", () => {
  const skinAccessSource = app.slice(
    app.indexOf("function hasSkinAccess("),
    app.indexOf("function expireSkinTrials(")
  );
  const skinAccessContext = { Date: { now: () => 1000 }, isDevelopmentVersion: () => false };
  runInNewContext(`${skinAccessSource}\nglobalThis.hasSkinAccess = hasSkinAccess;`, skinAccessContext);
  assert.equal(skinAccessContext.hasSkinAccess({
    ownedSkins: [],
    trialSkinExpiresAt: { "shot-candy-cane": 1001 }
  }, "shot-candy-cane"), true);
  assert.equal(skinAccessContext.hasSkinAccess({
    ownedSkins: [],
    trialSkinExpiresAt: { "shot-candy-cane": 1000 }
  }, "shot-candy-cane"), false);
  assert.equal(skinAccessContext.hasSkinAccess({
    ownedSkins: ["shot-candy-cane"],
    trialSkinExpiresAt: {}
  }, "shot-candy-cane"), true);

  const purchaseSource = app.slice(
    app.indexOf("function selectNameColor("),
    app.indexOf("function renderOwnResources(")
  );
  const purchaseContext = {
    NAME_COLORS: {
      black: { price: 0 },
      white: { price: 0 },
      gray: { price: 0 },
      purple: { price: 1000 },
      yellow: { price: 1000 },
      gold: { price: 0 }
    },
    account: {
      coins: 1500,
      ownedNameColors: ["black", "white", "gray"],
      nameColor: "gray",
      battlePass: { premium: false, premiumClaimed: [] }
    },
    t: (key) => key,
    showToast: () => {}
  };
  purchaseContext.persistAccount = (nextAccount) => { purchaseContext.account = nextAccount; };
  runInNewContext(`${purchaseSource}\nglobalThis.selectNameColor = selectNameColor;`, purchaseContext);
  purchaseContext.selectNameColor("purple");
  assert.equal(purchaseContext.account.coins, 500);
  assert.equal(purchaseContext.account.nameColor, "purple");
  purchaseContext.selectNameColor("purple");
  assert.equal(purchaseContext.account.coins, 500);
  purchaseContext.selectNameColor("yellow");
  assert.equal(purchaseContext.account.coins, 500);

  const profileNameColorSource = worker.slice(
    worker.indexOf("const PUBLIC_NAME_COLORS"),
    worker.indexOf("function publicProfile(")
  );
  const profileNameColorContext = {};
  runInNewContext(`${profileNameColorSource}\nglobalThis.publicNameColor = publicNameColor;`, profileNameColorContext);
  assert.equal(profileNameColorContext.publicNameColor({
    nameColor: "purple",
    state: { ownedNameColors: ["purple"] }
  }), "purple");
  assert.equal(profileNameColorContext.publicNameColor({
    nameColor: "purple",
    state: { ownedNameColors: [] }
  }), "gray");
  assert.equal(profileNameColorContext.publicNameColor({
    nameColor: "gold",
    state: { battlePass: { premium: true, premiumClaimed: [25] } }
  }), "gold");
  assert.equal(profileNameColorContext.publicNameColor({
    nameColor: "gold",
    state: { battlePass: { premium: false, premiumClaimed: [25] } }
  }), "gray");
});

test("battle-pass rewards apply trial expirations, starting charges, and premium name colors", () => {
  const rewardSource = app.slice(
    app.indexOf("function applyBattlePassRewardsToLevel("),
    app.indexOf("function collectBattlePassToken(")
  );
  const rewardContext = {
    battlePassData: battlePass,
    STARTING_ABILITIES: [
      { id: "triple" },
      { id: "shield" },
      { id: "extra-lives" }
    ],
    t: (key) => key,
    Date: { now: () => 1000 },
    addVaultItem(nextAccount, type) {
      return {
        account: {
          ...nextAccount,
          vaultItems: [...(nextAccount.vaultItems || []), { type }]
        }
      };
    }
  };
  runInNewContext(
    `${rewardSource}\nglobalThis.applyBattlePassRewardsToLevel = applyBattlePassRewardsToLevel;`,
    rewardContext
  );
  const createAccount = () => ({
    coins: 0,
    ownedSkins: [],
    ownedNameColors: ["black", "white", "gray"],
    trialSkinExpiresAt: {},
    vaultItems: [],
    battlePass: {
      freeClaimed: [],
      premiumClaimed: [],
      premium: true,
      abilityCharges: 0,
      startingAbilityCharges: { triple: 0, shield: 0, "extra-lives": 0 },
      treeLevel: 0
    }
  });
  const trial = rewardContext.applyBattlePassRewardsToLevel(createAccount(), 5, "free");
  assert.equal(trial.trialSkinExpiresAt["shot-candy-cane"], 1000 + 14 * 24 * 60 * 60 * 1000);
  assert.equal(trial.vaultItems.length, 1);
  const charges = rewardContext.applyBattlePassRewardsToLevel(createAccount(), 32, "free");
  assert.equal(charges.battlePass.startingAbilityCharges.triple, 2);
  const gold = rewardContext.applyBattlePassRewardsToLevel(createAccount(), 25, "premium");
  assert.ok(gold.ownedNameColors.includes("gold"));
  assert.ok(gold.battlePass.premiumClaimed.includes(25));
});

test("battle-pass rewards are granted only when their unlocked track card is claimed", () => {
  const rewardSource = app.slice(
    app.indexOf("function applyBattlePassRewardsToLevel("),
    app.indexOf("function collectBattlePassToken(")
  );
  const context = {
    battlePassData: solarPass,
    STARTING_ABILITIES: [{ id: "triple" }, { id: "shield" }, { id: "extra-lives" }, { id: "x100" }],
    t: (key) => key,
    Date,
    addVaultItem: (nextAccount) => ({ account: nextAccount }),
    findAddedVaultItem: () => null,
    promptVaultAcquisition() {},
    showToast() {},
    persistAccount(nextAccount) { context.account = nextAccount; },
    account: {
      coins: 0,
      ownedSkins: [],
      ownedNameColors: ["black", "white", "gray"],
      trialSkinExpiresAt: {},
      vaultItems: [],
      battlePass: {
        level: 1,
        freeClaimed: [],
        premiumClaimed: [],
        premium: true,
        abilityCharges: 0,
        startingAbilityCharges: { triple: 0, shield: 0, "extra-lives": 0, x100: 0 },
        treeLevel: 0
      }
    }
  };
  runInNewContext(
    `${rewardSource}\nglobalThis.claimBattlePassReward = claimBattlePassReward;`,
    context
  );
  assert.equal(context.account.coins, 0);
  assert.equal(context.claimBattlePassReward(1, "free"), true);
  assert.equal(context.account.coins, 3000);
  assert.deepEqual([...context.account.battlePass.freeClaimed], [1]);
  assert.equal(context.claimBattlePassReward(1, "free"), false);
  assert.equal(context.account.coins, 3000);
  assert.equal(context.claimBattlePassReward(1, "premium"), true);
  assert.equal(context.account.coins, 6200);
  assert.deepEqual([...context.account.battlePass.premiumClaimed], [1]);
  assert.equal(context.claimBattlePassReward(2, "free"), false);
});

test("special-skin eliminations count eligible non-training play only once", () => {
  const helperStart = app.indexOf("function recordRunSpecialSkinEliminations(");
  const helperEnd = app.indexOf("\nfunction finishRun(", helperStart);
  const context = {
    MAX_GAME_SCORE: 10_000_000_000,
    SPECIAL_SKIN_IDS: new Set(["ship-special-ice"]),
    game: {
      currentRunShipId: "ship-special-ice",
      currentRunShipOwned: true,
      specialSkinKillsRecorded: false,
      kills: 12
    },
    isDevelopmentVersion: () => false,
    boundedInteger: (value, maximum) =>
      Number.isSafeInteger(value) && value >= 0 ? Math.min(value, maximum) : 0
  };
  runInNewContext(
    `${app.slice(helperStart, helperEnd)}\nglobalThis.recordRunSpecialSkinEliminations = recordRunSpecialSkinEliminations;`,
    context
  );
  const saved = context.recordRunSpecialSkinEliminations({ specialSkinEliminations: { "ship-special-ice": 8 } });
  assert.equal(saved.specialSkinEliminations["ship-special-ice"], 20);
  assert.equal(context.recordRunSpecialSkinEliminations(saved), saved);
  context.game.specialSkinKillsRecorded = false;
  assert.equal(
    context.recordRunSpecialSkinEliminations(saved, true),
    saved
  );
  context.game.specialSkinKillsRecorded = false;
  context.game.currentRunShipOwned = false;
  assert.equal(context.recordRunSpecialSkinEliminations(saved), saved);
  context.game.currentRunShipOwned = true;
  context.isDevelopmentVersion = () => true;
  assert.equal(context.recordRunSpecialSkinEliminations(saved), saved);
  const finishRunStart = app.indexOf("function finishRun()");
  const finishRunEnd = app.indexOf("\nfunction renderRunSummary(", finishRunStart);
  const finishRun = app.slice(finishRunStart, finishRunEnd);
  assert.match(finishRun, /updatedAccount = recordRunSpecialSkinEliminations\(updatedAccount\)/);
  assert.match(finishRun, /applyEventMilestoneRewards\(updatedAccount, game\.eventId, score\)/);
  assert.match(finishRun, /completeYetiEventPhase\(updatedAccount, event, game\.eventPhaseNumber\)/);
  assert.match(app, /recordRunSpecialSkinEliminations\(eventAccount, trainingRun\)/);
});

test("Worker sanitization preserves only bounded special-skin elimination counters", () => {
  const idsStart = worker.indexOf("const SPECIAL_SKIN_ELIMINATION_IDS = new Set(");
  const idsEnd = worker.indexOf("\n]);", idsStart) + 4;
  const helperStart = worker.indexOf("function sanitizeSpecialSkinEliminations(", idsEnd);
  const helperEnd = worker.indexOf("\nfunction sanitizeGameState(", helperStart);
  const context = {
    MAX_GAME_SCORE: 10_000_000_000,
    boundedInteger: (value, maximum) =>
      Number.isSafeInteger(value) && value >= 0 ? Math.min(value, maximum) : 0
  };
  runInNewContext(
    `${worker.slice(idsStart, idsEnd)}\n${worker.slice(helperStart, helperEnd)}\n` +
      "globalThis.sanitizeSpecialSkinEliminations = sanitizeSpecialSkinEliminations;",
    context
  );
  const sanitized = context.sanitizeSpecialSkinEliminations({
    "ship-special-ice": 24,
    "ship-special-flame": 10_000_000_001,
    "ship-not-special": 500
  });
  assert.equal(sanitized["ship-special-ice"], 24);
  assert.equal(sanitized["ship-special-flame"], 10_000_000_000);
  assert.equal("ship-not-special" in sanitized, false);
  assert.match(worker, /state\.specialSkinEliminations = sanitizeSpecialSkinEliminations\(state\.specialSkinEliminations\)/);
});

test("the Vault stores purchased and earned drops and migrates legacy drop balances", () => {
  assert.match(app, /function normalizeVaultItems\(savedItems\)/);
  assert.match(app, /function addVaultItem\(nextAccount, type, quantity = 1, details = \{\}\)/);
  assert.match(app, /legacyMissionDrops/);
  assert.match(app, /legacyPassDrops/);
  assert.match(app, /addWeeklyVaultDrops\(updated, rewards\.drops, weekNumber\)/);
  assert.match(app, /function openVaultItem\(itemId, requestedQuantity = 1\)/);
  assert.match(app, /promptVaultAcquisition\(item, quantity\)/);
  assert.match(html, /id="screen-vault"/);
  assert.match(html, /id="vault-acquire-dialog"/);
  assert.match(html, /id="vault-results-dialog"/);
});

test("Vault entries stack by item and weekly rarity while rejecting invalid quantities", () => {
  const helperSource = app.slice(
    app.indexOf("const VAULT_ITEM_TYPES ="),
    app.indexOf("function normalizeAccount(")
  );
  let nextId = 0;
  const context = {
    randomHex: () => `vault-${++nextId}`,
    t: (key) => key,
    account: { vaultItems: [] }
  };
  runInNewContext(`${helperSource}\nglobalThis.vaultHelpers = { addVaultItem, normalizeVaultItems };`, context);
  const { addVaultItem, normalizeVaultItems } = context.vaultHelpers;
  let result = addVaultItem({ vaultItems: [] }, "mission-drop", 2);
  result = addVaultItem(result.account, "mission-drop", 3);
  assert.equal(result.account.vaultItems.length, 1);
  assert.equal(result.account.vaultItems[0].quantity, 5);

  result = addVaultItem(result.account, "weekly-drop", 15, { weekNumber: 1, rarity: "rare" });
  result = addVaultItem(result.account, "weekly-drop", 3, { weekNumber: 1, rarity: "epic" });
  result = addVaultItem(result.account, "luck-day-drop");
  result = addVaultItem(result.account, "luck-day-drop");
  assert.equal(result.account.vaultItems.length, 4);
  assert.equal(result.account.vaultItems[1].quantity, 15);
  assert.equal(result.account.vaultItems[2].rarity, "epic");
  assert.equal(result.account.vaultItems[3].type, "luck-day-drop");
  assert.equal(result.account.vaultItems[3].quantity, 2);

  const normalized = normalizeVaultItems([
    ...result.account.vaultItems,
    { ...result.account.vaultItems[0] },
    { id: "invalid", type: "mission-drop", quantity: -1, acquiredAt: Date.now() }
  ]);
  assert.equal(normalized.length, 4);
});

test("the December events and Neon Pass are scheduled for the requested dates", () => {
  const frostRace = events.events.find((event) => event.id === "corrida-tokens-geada-2026");
  const christmas = events.events.find((event) => event.id === "natal-2026");
  const yeti = events.events.find((event) => event.id === "natal-yeti-2026");
  assert.equal(Date.parse(frostRace.startsAt), Date.parse("2026-12-01T00:00:00-03:00"));
  assert.equal(Date.parse(frostRace.endsAt), Date.parse("2027-01-01T00:00:00-03:00"));
  assert.equal(frostRace.gameMode, "frost-tokens");
  assert.equal(frostRace.shop.skinOffers.length, 3);
  assert.ok(frostRace.shop.skinOffers.every((offer) => offer.priceTokens === 350));
  assert.deepEqual(frostRace.shop.coinPacks.map(({ amount, priceTokens }) => [amount, priceTokens]), [
    [1000, 20], [2000, 40], [3000, 60]
  ]);
  assert.deepEqual(frostRace.shop.tokenBoost, {
    multiplier: 3,
    priceTokens: 15,
    durationMs: 86400000
  });
  assert.equal(Date.parse(christmas.startsAt), Date.parse("2026-12-01T00:00:00-03:00"));
  assert.equal(Date.parse(christmas.endsAt), Date.parse("2026-12-25T23:59:59-03:00"));
  assert.equal(christmas.phases.length, 4);
  assert.equal(Date.parse(yeti.startsAt), Date.parse("2026-12-10T00:00:00-03:00"));
  assert.equal(Date.parse(yeti.endsAt), Date.parse("2027-01-01T00:00:00-03:00"));
  assert.deepEqual(yeti.phases.map((phase) => [
    phase.hordes.easy, phase.hordes.medium, phase.hordes.hard
  ]), [[20, 50, 100], [30, 75, 150], [40, 100, 200]]);
  assert.deepEqual(yeti.phases.map((phase) => phase.kamikazesPerEnragedVolley), [3, 4, 5]);
  assert.equal(yeti.arena.id, "arena_11_natal");
  assert.equal(yeti.yeti.health, 400);
  assert.equal(yeti.yeti.enragedLaserIntervalMs, 300);
  assert.equal(yeti.completionReward.diamonds, 1000);
  assert.equal(badges.badges.length, 27);
  assert.equal(badges.badges.find((badge) => badge.id === yeti.completionReward.badgeId).rarity, "legendary");
  assert.equal(Date.parse(battlePass.visibleFrom), Date.parse("2026-12-01T00:00:00-03:00"));
  assert.ok(Date.parse(battlePass.visibleFrom) <= Date.parse("2026-12-01T00:00:00-03:00"));
  for (const [category, skinId] of [
    ["ship", "ship-frost-race"], ["shield", "shield-frost-race"], ["shot", "shot-frost-race"]
  ]) {
    const skin = skins.categories[category].find((entry) => entry.id === skinId);
    assert.ok(skin);
    assert.ok(skin.opacity < 1);
  }
});

test("Frost Token Rush isolates its currency and one-day multiplier from the Neon Pass", () => {
  assert.match(app, /function collectFrostEventToken\(\)/);
  assert.match(app, /const amount = frostTokenRace\.boostExpiresAt > now \? 3 : 1/);
  assert.match(app, /boostExpiresAt: Math\.max\(Date\.now\(\), tokenRace\.boostExpiresAt\) \+ boost\.durationMs/);
  assert.match(app, /type: frostTokenEvent \? "frost-token" : cardTokenEvent \? "card-token" : "pass-token"/);
  assert.match(app, /function isPlayableEvent\(event\)/);
  assert.match(app, /function purchaseFrostShopItem\(kind, value, spendConfirmed = false\)/);
  assert.match(app, /function eventScoreLimit\(event\)/);
  assert.match(html, /data-event-tab="shop"/);
  assert.match(html, /id="frost-shop-list"/);
});

test("January offers and the blue card-token event match their scheduled rewards", () => {
  assert.match(app, /const CARD_TOKEN_EVENT_ID = "vai-uma-carta-ai-2027";/);
  const loginEvent = store.neonLoginEvent;
  assert.deepEqual(loginEvent.rewards.find((reward) => reward.day === 10), {
    day: 10, type: "diamonds", amount: 150
  });
  assert.equal(loginEvent.rewards.some((reward) => reward.type === "badge" && reward.badgeId === "new-era"), false);
  assert.equal(store.yearTurnCoinOffer.coins, 220000);
  assert.equal(store.yearTurnCoinOffer.priceDiamonds, 800);
  assert.equal(store.newYearStartPack.priceDiamonds, 1100);
  assert.deepEqual(store.newYearStartPack.items.map(({ type, id }) => [type, id]), [
    ["skin", "ship-halley"],
    ["badge", "starting-2027"],
    ["badge", "preorder-solar-pass-2"],
    ["profile-frame", "newyear-fireworks"]
  ]);
  assert.equal(skins.categories.ship.find((skin) => skin.id === "ship-halley")?.accentColor, "#55eaff");
  for (const badgeId of ["starting-2027", "preorder-solar-pass-2"]) {
    assert.equal(badges.badges.find((badge) => badge.id === badgeId)?.secret, true);
  }
  assert.equal(solarPass.seasonName["pt-BR"], "O Sol");
  assert.equal(
    badges.badges.find((badge) => badge.id === "preorder-solar-pass-2")?.name["pt-BR"],
    `Passe ${solarPass.seasonName["pt-BR"]} · Pré-venda`
  );
  const fireworksFrame = profileFrames.frames.find((frame) => frame.id === "newyear-fireworks");
  assert.ok(fireworksFrame?.svgInline);
  for (const color of ["#ff4d6d", "#38bdf8", "#facc15", "#34d399"]) {
    assert.ok(fireworksFrame.svgInline.includes(color));
  }
  const validationSource = [
    app.slice(
      app.indexOf("function validateSkinData("),
      app.indexOf("\nfunction validateBattlePassData(", app.indexOf("function validateSkinData("))
    ),
    app.slice(
      app.indexOf("function validateBadgeData("),
      app.indexOf("\nfunction validatePromoCodeData(", app.indexOf("function validateBadgeData("))
    )
  ].join("\n");
  const validationContext = { skinCategories: ["ship", "shield", "shot"], skinData: skins };
  runInNewContext(
    `${validationSource}\nglobalThis.validateSkinData = validateSkinData; globalThis.validateBadgeData = validateBadgeData;`,
    validationContext
  );
  assert.doesNotThrow(() => validationContext.validateSkinData(skins));
  assert.doesNotThrow(() => validationContext.validateBadgeData(badges));
  const artworkSource = app.slice(
    app.indexOf("function profileFrameArtworkUri("),
    app.indexOf("\nfunction applyProfileFrame(", app.indexOf("function profileFrameArtworkUri("))
  );
  const artworkContext = { encodeURIComponent };
  runInNewContext(`${artworkSource}\nglobalThis.profileFrameArtworkUri = profileFrameArtworkUri;`, artworkContext);
  assert.match(artworkContext.profileFrameArtworkUri(fireworksFrame), /^data:image\/svg\+xml;utf8,/);
  const event = events.events.find((entry) => entry.id === "vai-uma-carta-ai-2027");
  assert.equal(event.startsAt, "2027-01-05T00:00:00-03:00");
  assert.equal(event.endsAt, "2027-01-21T00:00:00-03:00");
  assert.deepEqual(event.shop.packages.map(({ cards, priceTokens }) => [cards, priceTokens]), [
    [10, 12], [15, 29], [30, 45], [200, 200]
  ]);
  assert.equal(event.shop.tokenBoost.multiplier, 3);
  assert.match(app, /function collectCardEventToken\(\)/);
  assert.match(app, /cardTokenRace:/);
  assert.match(style, /\.card-token-symbol/);
});

test("Neon Store purchase rewards are visible in the inbox and notification badge", () => {
  const start = app.indexOf("function isInboxRewardVisible(");
  const end = app.indexOf("\nfunction updateInboxBadge(", start);
  const context = {};
  runInNewContext(
    `${app.slice(start, end)}\nglobalThis.isInboxRewardVisible = isInboxRewardVisible;`,
    context
  );
  assert.equal(context.isInboxRewardVisible({ source: "neon-store" }), true);
  assert.equal(context.isInboxRewardVisible({ source: "friend-gift" }), true);
  assert.equal(context.isInboxRewardVisible({ source: "untrusted-source" }), false);
  assert.match(app, /isInboxRewardVisible\(reward\) && !reward\.claimed/);
  assert.match(app, /account\.inbox\.rewards\.filter\(isInboxRewardVisible\)/);
});

test("New Year pack timer can be cleared when switching accounts", () => {
  const declaration = app.match(/^let newYearStartPackTimeout;$/m)?.[0];
  assert.ok(declaration, "New Year pack timer should be declared with app state");
  const start = app.indexOf("function scheduleNewYearStartPackRerender(");
  const end = app.indexOf("\nfunction vaultItemName(", start);
  const context = {
    storeData: null,
    account: null,
    clearTimeout,
    timestamp: () => 0,
    Date,
    setTimeout
  };
  runInNewContext(
    `${declaration}\n${app.slice(start, end)}\nscheduleNewYearStartPackRerender();`,
    context
  );
});

test("ADM redemption falls back when the master panel is not configured", () => {
  assert.match(app, /response\.status !== 401 && response\.status !== 503/);
  assert.match(app, /cloudRequest\("\/api\/adm\/activate"/);
  assert.match(app, /admRequiresCloud/);
});

test("new account registration uses Firebase without a misleading local-only greeting", () => {
  assert.match(app, /cloudRequest\("\/api\/auth\/register"/);
  assert.match(app, /inboxWelcomeBody: "Sua conta está pronta/);
  assert.doesNotMatch(app, /inboxWelcomeBody: "Sua conta local está pronta/);
  assert.doesNotMatch(app, /inboxWelcomeBody: "Your local account is ready/);
});

test("guest accounts persist locally until sign-out and cannot access ADM or cloud features", () => {
  assert.match(html, /id="guest-account-button"[^>]+data-i18n="guestContinue"/);
  assert.match(html, /data-i18n="guestAccountHint"/);
  assert.match(app, /localStorage\.removeItem\(`\$\{STORAGE_KEYS\.missions\}\.\$\{guestAccount\.playerId\}`\)/);
  assert.match(app, /if \(entry\.guestMode === true && !entry\.cloudUid\) return true;/);

  const guestFactorySource = app.slice(
    app.indexOf("function createGuestAccount()"),
    app.indexOf("\nfunction persistAccount(", app.indexOf("function createGuestAccount()"))
  );
  const factoryContext = {
    randomHex: () => "a1b2c3d4",
    normalizeAccount: (value) => value,
    t: (key) => key,
    defaultSkins: { ship: "ship-common", shield: "shield-common", shot: "shot-common" },
    newUpgradePrices: () => ({ damage: 100, hull: 100, shield: 100 }),
    STARTING_ABILITIES: [{ id: "triple" }, { id: "shield" }]
  };
  runInNewContext(`${guestFactorySource}\nglobalThis.createGuestAccount = createGuestAccount;`, factoryContext);
  const guestAccount = factoryContext.createGuestAccount();
  assert.equal(guestAccount.guestMode, true);
  assert.equal(guestAccount.cloudUid, undefined);
  assert.equal(guestAccount.adminMode, undefined);
  assert.equal(guestAccount.admEnabled, undefined);
  assert.equal(guestAccount.playerId, "NV-GUEST-A1B2C3D4");
  assert.deepEqual(Object.keys(guestAccount.battlePass.startingAbilityCharges), ["triple", "shield"]);

  const gateStart = app.indexOf("function hasAdminPanelAccess()");
  const gateEnd = app.indexOf("\nfunction getRankedConfig()", gateStart);
  const gateContext = {
    account: guestAccount,
    adminSessionToken: "untrusted-session",
    developmentModeActive: false,
    GAME_VERSION_AFTER_PATCH: "1.1.7.4",
    RANKED_RELEASE_VERSION: "1.2",
    hasAdminPanelAccess() { return false; }
  };
  runInNewContext(`${app.slice(gateStart, gateEnd)}\nglobalThis.gates = { hasAdminPanelAccess, hasDevelopmentAccess, rankedFeaturesEnabled, clanFeaturesEnabled };`, gateContext);
  assert.equal(gateContext.gates.hasAdminPanelAccess(), false);
  assert.equal(gateContext.gates.hasDevelopmentAccess(), false);
  assert.equal(gateContext.gates.rankedFeaturesEnabled(), true);
  assert.equal(gateContext.gates.clanFeaturesEnabled(), true);

  const persistenceSource = app.slice(
    app.indexOf("function persistAccount("),
    app.indexOf("\nfunction discardGuestAccountData(", app.indexOf("function persistAccount("))
  );
  const persistedAccounts = [guestAccount];
  const persistenceContext = {
    isDevelopmentVersion: () => false,
    readAccounts: () => persistedAccounts,
    normalizeAccount: (value) => value,
    writeAccounts(accounts) { persistedAccounts.splice(0, persistedAccounts.length, ...accounts); },
    updateAccount() {},
    scheduleCloudSync() {},
    t: (key) => key
  };
  runInNewContext(`${persistenceSource}\nglobalThis.persistAccount = persistAccount;`, persistenceContext);
  persistenceContext.persistAccount({ ...guestAccount, coins: 250 });
  assert.equal(persistedAccounts[0].coins, 250);
});

test("account backups reconnect cloud profiles and restore local mission progress", () => {
  assert.match(html, /data-i18n="accountPersistenceHint"/);
  assert.match(html, /id="account-cloud-status"/);
  assert.match(app, /if \(importedAccount\.cloudUid\)[\s\S]*cloudRequest\("\/api\/auth\/login"/);
  assert.match(app, /response\.profile\.uid !== importedAccount\.cloudUid/);
  assert.match(app, /localStorage\.setItem\(`\$\{STORAGE_KEYS\.missions\}\.\$\{restoredLocalAccount\.playerId\}`, JSON\.stringify\(importedMissions\)\)/);
  assert.match(app, /"cloudUid", "cloudRefreshToken", "cloudIdToken", "cloudSessionExpiresAt"/);
  assert.doesNotMatch(app, /STORAGE_KEYS\.missions\}\.\$\{restoredLocalAccount\.playerId\} `/);
});

test("the diamond shop sells the three requested skins at their configured prices", () => {
  assert.deepEqual(store.diamondSkins.map(({ category, skinId, priceDiamonds }) =>
    [category, skinId, priceDiamonds]), [
    ["ship", "ship-neon-pink", 750],
    ["shield", "shield-gray-dark", 450],
    ["shot", "shot-led", 500]
  ]);
  assert.ok(skins.categories.ship.some((skin) => skin.id === "ship-neon-pink"));
  assert.ok(skins.categories.shield.some((skin) => skin.id === "shield-gray-dark"));
  assert.ok(skins.categories.shot.some((skin) => skin.id === "shot-led" && skin.shape === "led"));
  assert.match(app, /function purchaseDiamondSkin\(\)/);
  assert.match(app, /context\.arc\(bullet\.x, bullet\.y - point \* 5, 2/);
});

test("the six donor and administrator badges have the requested criteria and rarities", () => {
  const addedBadges = badges.badges.filter((badge) => [
    "admin-account", "kind-donor", "extremely-kind-donor", "partner", "kind-partner",
    "extremely-kind-partner"
  ].includes(badge.id));
  assert.equal(addedBadges.length, 6);
  assert.equal(addedBadges.find((badge) => badge.id === "admin-account").secret, true);
  assert.equal(addedBadges.find((badge) => badge.id === "admin-account").rgb, true);
  assert.deepEqual(addedBadges.map(({ id, rarity }) => [id, rarity]), [
    ["admin-account", "legendary"],
    ["kind-donor", "uncommon"],
    ["extremely-kind-donor", "rare"],
    ["partner", "epic"],
    ["kind-partner", "epic"],
    ["extremely-kind-partner", "legendary"]
  ]);
  assert.match(app, /friendResourceGiftCount >= 5/);
  assert.match(app, /friendResourceGiftCount >= 15/);
  assert.match(app, /friendPassGiftCount >= 15/);
});

test("the December Special Box catalog has valid exact odds and rewards", () => {
  const box = store.specialLootBox;
  const skinsOdds = box.skinIds.length * box.skinOdds;
  const coinsOdds = box.coinRewards.reduce((total, reward) => total + reward.odds, 0);

  assert.equal(box.title["pt-BR"], "Inicial Box Especial!");
  assert.equal(box.priceDiamonds, 600);
  assert.equal(box.multiSpinMax, 50);
  assert.equal(skinsOdds, 12.4);
  assert.equal(coinsOdds, 87.6);
  assert.equal(skinsOdds + coinsOdds, 100);
  assert.deepEqual(box.coinRewards.map(({ amount, odds }) => [amount, odds]), [
    [100, 25],
    [500, 20],
    [1000, 15],
    [2500, 10],
    [5000, 7],
    [10000, 5],
    [25000, 3],
    [50000, 2.3],
    [100000, 0.3]
  ]);
  assert.ok(box.skinIds.every((skinId) => skins.categories.ship.find((skin) => skin.id === skinId).rarity === "mythic"));
  assert.equal(skins.rarities.mythic.color.toLowerCase(), "#ffffff");
  assert.equal(Date.parse(box.startsAt), Date.parse("2026-12-08T00:00:00-03:00"));
  assert.equal(Date.parse(box.endsAt), Date.parse("2026-12-25T00:00:00-03:00"));
});

test("the solar pass presale runs all of December 31 and grants the Tempest set", () => {
  const presale = store.passPresale;

  assert.equal(presale.priceDiamonds, 750);
  assert.equal(presale.diamondReward, 300);
  assert.equal(presale.level, 15);
  assert.equal(presale.seasonId, solarPass.seasonId);
  assert.deepEqual(presale.skinIds, ["ship-tempest", "shield-tempest", "shot-tempest"]);
  assert.ok(presale.skinIds.every((skinId) =>
    Object.values(skins.categories).flat().some((skin) => skin.id === skinId && skin.rarity === "legendary")));
  assert.equal(Date.parse(presale.startsAt), Date.parse("2026-12-31T00:00:00-03:00"));
  assert.equal(Date.parse(presale.endsAt), Date.parse("2027-01-01T00:00:00-03:00"));
  assert.match(app, /function purchasePassPresale\(\)/);
});

test("the Natal Neon Pass countdown shows days through seconds and hides without an end date", () => {
  const source = app.slice(
    app.indexOf("function formatSeasonCountdown("),
    app.indexOf("function renderBattlePass()")
  );
  const countdown = { hidden: false, textContent: "" };
  const context = {
    battlePassData: { endsAt: 90061000 },
    timestamp: (value) => Number.isFinite(value) ? value : Date.parse(value),
    $: () => countdown,
    t(key) {
      return {
        passSeasonCountdownFormat: "{days}d {hours}h {minutes}min {seconds}s",
        passSeasonEndsIn: "Até o fim da temporada: {time}",
        passSeasonEnded: "Esta temporada terminou."
      }[key];
    }
  };
  runInNewContext(
    `${source}\nglobalThis.updateBattlePassCountdown = updateBattlePassCountdown;`,
    context
  );

  context.updateBattlePassCountdown(0);
  assert.equal(countdown.textContent, "Até o fim da temporada: 1d 01h 01min 01s");
  assert.equal(countdown.hidden, false);
  context.battlePassData.endsAt = -1;
  context.updateBattlePassCountdown(0);
  assert.equal(countdown.textContent, "Esta temporada terminou.");
  context.battlePassData = {};
  context.updateBattlePassCountdown(0);
  assert.equal(countdown.hidden, true);
});

test("January NEON Login converts the New Era badge reward into 150 diamonds", () => {
  const event = store.neonLoginEvent;
  assert.equal(Date.parse(event.startsAt), Date.parse("2027-01-01T00:00:00-03:00"));
  assert.equal(Date.parse(event.endsAt), Date.parse("2027-01-26T00:00:00-03:00"));
  assert.equal(event.maxRewards, 20);
  assert.deepEqual(event.rewards.map(({ day, type, amount, itemType, badgeId }) =>
    [day, type, amount || itemType || badgeId]), [
    [1, "coins", 1000], [2, "diamonds", 25], [3, "coins", 1500],
    [4, "skill-cards", 1], [5, "vault-item", "luck-day-drop"],
    [6, "coins", 2500], [7, "skill-cards", 2], [8, "diamonds", 50],
    [9, "coins", 5000], [10, "diamonds", 150], [11, "skill-cards", 3],
    [12, "vault-item", "luck-day-drop"], [13, "diamonds", 100],
    [14, "coins", 10000], [15, "skill-cards", 5],
    [16, "vault-item", "luck-day-drop"], [17, "coins", 25000],
    [18, "diamonds", 250], [19, "skill-cards", 10], [20, "skill-cards", 25]
  ]);
  assert.equal(event.rewards[9].type, "diamonds");
  assert.equal(event.rewards[9].amount, 150);
  assert.ok(!event.rewards.some(({ type, badgeId }) => type === "badge" && badgeId === "new-era"));
  assert.equal(event.luckDayRewards.reduce((sum, reward) => sum + reward.odds, 0), 100);
  assert.deepEqual(event.luckDayRewards.map(({ type, amount, odds }) => [type, amount, odds]), [
    ["coins", 100, 48], ["coins", 1000, 25], ["coins", 10000, 5], ["coins", 100000, 0.5],
    ["diamonds", 100, 13], ["diamonds", 500, 4], ["diamonds", 700, 2],
    ["diamonds", 900, 1.2], ["diamonds", 1500, 1], ["diamonds", 10000, 0.3]
  ]);
  assert.match(html, /id="login-event-side-button"[^>]+data-screen="login-event"/);
  assert.match(html, /id="release-notes-dialog"/);
  assert.match(app, /function claimLoginEventReward\(requestedDay\)/);
  assert.match(app, /function updateLoginEventCountdown/);
});

test("NEON Login allows one ordered claim per Sao Paulo day without resetting missed days", () => {
  const normalizationSource = app.slice(
    app.indexOf("function normalizeLoginEventProgress("),
    app.indexOf("function addVaultItem(")
  );
  const statusSource = app.slice(
    app.indexOf("function saoPauloDateKey("),
    app.indexOf("function loginEventRewardLabel(")
  );
  const context = {
    storeData: { neonLoginEvent: store.neonLoginEvent },
    account: { neonSolarLoginEventProgress: { claimedDays: [], lastClaimDate: "" } },
    SAO_PAULO_DATE_FORMATTER: new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit"
    }),
    LOGIN_EVENT_DAY_MS: 24 * 60 * 60 * 1000,
    timestamp: (value) => Number.isFinite(value) ? value : Date.parse(value)
  };
  runInNewContext(
    `${normalizationSource}\n${statusSource}\nglobalThis.loginStatus = loginEventStatus;`,
    context
  );
  assert.equal(context.loginStatus(Date.parse("2026-12-31T23:59:59-03:00")).canClaim, false);
  const firstDay = context.loginStatus(Date.parse("2027-01-01T10:00:00-03:00"));
  assert.equal(firstDay.canClaim, true);
  assert.equal(firstDay.nextDay, 1);
  assert.equal(firstDay.today, "2027-01-01");

  context.account.neonSolarLoginEventProgress = { claimedDays: [1], lastClaimDate: "2027-01-01" };
  assert.equal(context.loginStatus(Date.parse("2027-01-01T20:00:00-03:00")).canClaim, false);
  const nextDay = context.loginStatus(Date.parse("2027-01-02T10:00:00-03:00"));
  assert.equal(nextDay.canClaim, true);
  assert.equal(nextDay.nextDay, 2);
  assert.equal(context.loginStatus(Date.parse("2027-01-26T00:00:00-03:00")).ended, true);
});

test("Luck Day can roll diamond jackpots and the Vault applies diamond rewards", () => {
  const rollSource = app.slice(
    app.indexOf("function rollLuckDayDropReward()"),
    app.indexOf("function createLuckDropTile(")
  );
  const context = {
    storeData: { neonLoginEvent: store.neonLoginEvent },
    crypto: {
      getRandomValues: (array) => {
        array[0] = 0xffffffff;
        return array;
      }
    }
  };
  runInNewContext(`${rollSource}\nglobalThis.rollLuckDayDropReward = rollLuckDayDropReward;`, context);
  const jackpot = context.rollLuckDayDropReward();
  assert.equal(jackpot.type, "diamonds");
  assert.equal(jackpot.amount, 10000);
  assert.equal(jackpot.rarity, "legendary");
  assert.equal(jackpot.source, "login-event");

  const applySource = app.slice(
    app.indexOf("function applyVaultReward("),
    app.indexOf("function openVaultItem(")
  );
  const applyContext = { t: (key) => key };
  runInNewContext(`${applySource}\nglobalThis.applyVaultReward = applyVaultReward;`, applyContext);
  const account = applyContext.applyVaultReward({ coins: 10, diamonds: 50 }, jackpot);
  assert.equal(account.coins, 10);
  assert.equal(account.diamonds, 10050);
});

test("basic coin-shop skins have unique catalog entries and configured category prices", () => {
  const coinShopSkins = Object.values(skins.categories).flat().filter((skin) => skin.coinShop === true);
  assert.equal(coinShopSkins.length, 15);
  assert.deepEqual(store.coinSkinBasePrices, { ship: 1000, shield: 750, shot: 500 });
  assert.deepEqual(store.coinSkinRarityIncreasePercent, {
    common: 5, uncommon: 1, rare: 7, epic: 12, legendary: 21
  });
  assert.equal(new Set(coinShopSkins.map((skin) => skin.id)).size, coinShopSkins.length);
  assert.ok(coinShopSkins.every((skin) => !skin.id.includes("pass") && !skin.id.includes("event")));
  assert.match(app, /function renderCoinSkinShop\(\)/);
  assert.match(html, /data-coin-skin-category="ship"/);
  assert.match(html, /id="coin-skin-purchase-dialog"/);
});

test("paid boxes allow 50 linear spins while mission rewards remain separate", () => {
  assert.equal(store.luckDrop.priceCoins * store.luckDrop.multiSpinMax, 50000);
  assert.equal(store.starsDrop.priceDiamonds * store.starsDrop.multiSpinMax, 5000);
  assert.equal(store.starsDrop.startsAt, "2027-01-01T00:00:00-03:00");
  assert.equal(store.starsDrop.endsAt, "2027-01-15T00:00:00-03:00");
  assert.equal(store.specialLootBox.priceDiamonds * store.specialLootBox.multiSpinMax, 30000);
  assert.match(html, /id="luck-drop-quantity" type="range" min="1" max="50"/);
  assert.match(html, /id="stars-drop-quantity" type="range" min="1" max="50"/);
  assert.match(html, /id="special-box-quantity" type="range" min="1" max="50"/);
  const spinSource = app.slice(
    app.indexOf("function confirmLuckDropSpin()"),
    app.indexOf("function openDiamondPurchase(")
  );
  assert.match(spinSource, /rollStarsDropReward/);
  assert.match(spinSource, /rollStoreLuckDropReward/);
  assert.match(spinSource, /applyPaidDropReward/);
  assert.doesNotMatch(spinSource, /addVaultItem/);
  assert.match(app, /addVaultItem\(purchased, "special-box", quantity\)/);
});

test("daily mission sets validate and include twelve distinct missions", () => {
  const validationSource = app.slice(
    app.indexOf("function validateMissionData("),
    app.indexOf("function loadMissionState(")
  );
  const validationContext = {};
  runInNewContext(`${validationSource}\nglobalThis.validateMissionData = validateMissionData;`, validationContext);
  validationContext.validateMissionData(missions);
  assert.equal(missions.missionSets.length, 2);
  assert.equal(missions.missionSets.reduce((total, set) => total + set.missions.length, 0), 12);
});

test("DEV mode does not persist or sync mission progress", () => {
  const missionSaveSource = app.slice(
    app.indexOf("function saveMissionState("),
    app.indexOf("function missionProgress(")
  );
  const calls = [];
  const context = {
    isDevelopmentVersion: () => true,
    saveStored: (...args) => calls.push(["save", ...args]),
    scheduleCloudSync: () => calls.push(["sync"])
  };
  runInNewContext(`${missionSaveSource}\nglobalThis.saveMissionState = saveMissionState;`, context);
  context.saveMissionState();
  assert.deepEqual(calls, []);
});

test("localized text falls back safely when the selected translation is missing", () => {
  const localizedTextSource = app.slice(
    app.indexOf("function localizedText("),
    app.indexOf("function updateInboxBadge(")
  );
  const context = { language: "en" };
  runInNewContext(
    `${localizedTextSource}\nglobalThis.localizedText = localizedText;`,
    context
  );
  assert.equal(context.localizedText({ "pt-BR": "Texto em português" }), "Texto em português");
  assert.equal(context.localizedText(undefined), "");
});

test("daily score challenge accumulates across runs and rewards only once per Sao Paulo day", () => {
  const challengeSource = app.slice(
    app.indexOf("function saoPauloDateKey("),
    app.indexOf("function loginEventStatus(")
  );
  const challengeContext = {
    account: null,
    SAO_PAULO_DATE_FORMATTER: new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }),
    DAILY_SCORE_TARGET: 90_000,
    DAILY_SCORE_REWARD: 4_500,
    MAX_CURRENCY_BALANCE: 10_000_000_000
  };
  runInNewContext(
    `${challengeSource}\nglobalThis.recordDailyScoreChallenge = recordDailyScoreChallenge;`,
    challengeContext
  );
  const today = Date.parse("2026-12-10T15:00:00Z");
  const firstRun = challengeContext.recordDailyScoreChallenge({ coins: 100 }, 45_000, today);
  assert.equal(firstRun.completed, false);
  assert.equal(firstRun.account.dailyScoreChallenge.score, 45_000);
  assert.equal(firstRun.account.coins, 100);

  const completingRun = challengeContext.recordDailyScoreChallenge(firstRun.account, 50_000, today);
  assert.equal(completingRun.completed, true);
  assert.equal(completingRun.account.dailyScoreChallenge.score, 90_000);
  assert.equal(completingRun.account.dailyScoreChallenge.rewarded, true);
  assert.equal(completingRun.account.coins, 4_600);

  const afterCompletion = challengeContext.recordDailyScoreChallenge(completingRun.account, 1_000, today);
  assert.equal(afterCompletion.completed, false);
  assert.equal(afterCompletion.account.coins, 4_600);

  const nextDay = challengeContext.recordDailyScoreChallenge(
    afterCompletion.account,
    1_000,
    Date.parse("2026-12-11T03:00:00Z")
  );
  assert.equal(nextDay.account.dailyScoreChallenge.dateKey, "2026-12-11");
  assert.equal(nextDay.account.dailyScoreChallenge.score, 1_000);
  assert.equal(nextDay.account.coins, 4_600);
});

test("event runs return to the same event after ending or abandoning", () => {
  const eventScreenSource = app.slice(
    app.indexOf("function showEvent("),
    app.indexOf("function renderPauseMissions(")
  );
  const abandonSource = app.slice(
    app.indexOf("function abandonRun("),
    app.indexOf("function gameFrame(")
  );
  const gameMenuSource = app.slice(
    app.indexOf('$("#game-menu-button").addEventListener("click"'),
    app.indexOf('$("#give-up-button").addEventListener("click"')
  );
  assert.match(eventScreenSource, /allowEnded = false/);
  assert.match(eventScreenSource, /allowEnded \|\| item\.endsAt > Date\.now\(\)/);
  assert.match(abandonSource, /if \(eventRun\) showEvent\(eventId, true\)/);
  assert.match(gameMenuSource, /if \(eventId\) showEvent\(eventId, true\)/);
});

test("the coin Luck Drop is limited to the Blue Light set, coins, and starting charges", () => {
  const rewards = store.luckDrop.shopRewards;
  assert.ok(Math.abs(rewards.reduce((sum, reward) => sum + reward.odds, 0) - 100) < 0.000001);
  assert.deepEqual(rewards.filter((reward) => reward.type === "skin-set").map((reward) =>
    [reward.setId, reward.odds, reward.skinIds]), [
    ["blue-light", 1.4, ["ship-blue", "shield-blue", "shot-blue"]]
  ]);
  assert.ok(rewards.every((reward) => ["skin-set", "coins", "charges"].includes(reward.type)));
  assert.ok(rewards.filter((reward) => reward.type === "charges")
    .every((reward) => [1, 3, 5, 7].includes(reward.amount)));
  assert.match(html, /data-luck-drop-info="luck-drop"/);
  assert.match(app, /function rollStoreLuckDropReward\(\)/);

  let roll = 0;
  const rewardContext = {
    storeData: store,
    STARTING_ABILITIES: [{ id: "extra-lives" }, { id: "shield" }, { id: "triple" }],
    crypto: {
      getRandomValues(values) {
        values[0] = Math.floor(roll * 0x100000000);
        return values;
      }
    }
  };
  const rollerSource = app.slice(
    app.indexOf("function rollStoreLuckDropReward()"),
    app.indexOf("function applyPaidDropReward(")
  );
  runInNewContext(`${rollerSource}\nglobalThis.rollStoreLuckDropReward = rollStoreLuckDropReward;`, rewardContext);
  roll = 0.005;
  const blueSet = rewardContext.rollStoreLuckDropReward();
  assert.equal(blueSet.type, "skin-set");
  assert.equal(JSON.stringify(blueSet.skinIds), JSON.stringify(["ship-blue", "shield-blue", "shot-blue"]));
  roll = 0.03;
  const coins = rewardContext.rollStoreLuckDropReward();
  assert.equal(coins.type, "coins");
  roll = 0.3;
  const charges = rewardContext.rollStoreLuckDropReward();
  assert.equal(charges.type, "charges");
  assert.ok([1, 3, 5, 7].includes(charges.amount));
});

test("As Estrelas has a 100% pool, complete mythic sets, and interactive loot previews", () => {
  const stars = store.starsDrop;
  const starsRenderSource = app.slice(
    app.indexOf("function renderStarsDrop()"),
    app.indexOf("function starsDropIsActive(")
  );
  assert.match(starsRenderSource, /#stars-drop-card"\)\.hidden = !starsDropIsActive\(\)/);
  const starsAvailabilityContext = { storeData: { starsDrop: stars } };
  runInNewContext(
    `${app.slice(app.indexOf("function starsDropIsActive("), app.indexOf("function updateStarsDropQuantity("))}\nglobalThis.starsDropIsActive = starsDropIsActive;`,
    starsAvailabilityContext
  );
  assert.equal(starsAvailabilityContext.starsDropIsActive(Date.parse("2027-01-01T02:59:59Z")), false);
  assert.equal(starsAvailabilityContext.starsDropIsActive(Date.parse("2027-01-01T03:00:00Z")), true);
  assert.equal(starsAvailabilityContext.starsDropIsActive(Date.parse("2027-01-15T02:59:59Z")), true);
  assert.equal(starsAvailabilityContext.starsDropIsActive(Date.parse("2027-01-15T03:00:00Z")), false);
  const oddsTotal = [...stars.planetSets, ...stars.rewards]
    .reduce((sum, reward) => sum + reward.odds, 0);
  assert.equal(oddsTotal, 100);
  assert.deepEqual(stars.planetSets.map(({ id, odds }) => [id, odds]), [
    ["saturn", 1.1],
    ["uranus", 2.5],
    ["neptune", 4.4],
    ["venus", 7.3]
  ]);
  assert.deepEqual(stars.planetSets.map(({ skinIds }) => skinIds.map((skinId) =>
    Object.values(skins.categories).flat().find((skin) => skin.id === skinId)?.rarity)), [
    ["mythic", "mythic", "mythic"],
    ["mythic", "mythic", "mythic"],
    ["mythic", "mythic", "mythic"],
    ["mythic", "mythic", "mythic"]
  ]);
  assert.equal(stars.rewards.filter((reward) => reward.type === "diamonds")
    .reduce((sum, reward) => sum + reward.odds, 0), 43);
  assert.match(html, /id="stars-drop-card"/);
  assert.match(html, /id="buy-stars-drop"/);
  assert.match(html, /data-luck-drop-info="stars"/);
  assert.match(html, /data-luck-drop-info="mission"/);
  assert.match(html, /data-luck-drop-info="special-box"/);
  assert.match(html, /id="loot-skin-preview-dialog"/);
  assert.match(app, /function openLootSkinPreview\(skinId\)/);
});

test("the Solar System event has four cumulative phases and grants its badge at the final milestone", () => {
  const validationSource = app.slice(
    app.indexOf("function validateEventData("),
    app.indexOf("function validateBadgeData(")
  );
  const eventsContext = {
    badgeData: badges,
    skinData: skins,
    CARD_TOKEN_EVENT_ID: "vai-uma-carta-ai-2027",
    YETI_EVENT_ID: "natal-yeti-2026",
    SCORE_EVENT_ID: "pontuacao-neon-2027",
    CLOSE_CALL_EVENT_ID: "por-um-triz-2027",
    MAX_ENEMY_SPEED: 800,
    CLOSE_CALL_AGGRO_DISTANCE: 20,
    CLOSE_CALL_SHIELD_HP: 5,
    CLOSE_CALL_RETRY_COOLDOWN_MS: 4 * 60 * 60 * 1000,
    CLOSE_CALL_RETRY_COST_DIAMONDS: 100,
    CLOSE_CALL_RESTORE_COST_DIAMONDS: 200,
    CLOSE_CALL_POWER_UPS: ["triple", "shield", "regeneration", "temporal-distortion", "titanic"],
    KAMIKAZE_FUSE_SECONDS: 1.2,
    skinCategories: ["ship", "shield", "shot"],
    findSkin(skinId) {
      return Object.values(skins.categories).flat().find((skin) => skin.id === skinId);
    }
  };
  runInNewContext(`${validationSource}\nglobalThis.validateEventData = validateEventData;`, eventsContext);
  const catalog = JSON.parse(JSON.stringify(events));
  eventsContext.validateEventData(catalog);
  const event = catalog.events.find((entry) => entry.id === "joia-do-sistema-2027");
  assert.equal(event.phases.length, 4);
  assert.deepEqual(event.phases.map((phase) => phase.scoreTargets.at(-1)), [100000, 250000, 600000, 900000]);
  assert.deepEqual(event.milestoneRewards.filter((reward) => reward.atScore === 250000)
    .map((reward) => reward.skinId), ["ship-jupiter", "shield-jupiter-ring", "shot-jupiter-stone"]);
  assert.ok(event.milestoneRewards.some((reward) =>
    reward.atScore === 900000 && reward.badgeId === "jewel-of-the-system"));

  const playableSource = app.slice(app.indexOf("function isPlayableEvent("), app.indexOf("function tutorialStorageKey("));
  let now = Date.parse("2026-12-15T00:00:00-03:00");
  const accessContext = {
    account: { adminMode: false },
    Date: { now: () => now }
  };
  runInNewContext(`${playableSource}\nglobalThis.isPlayableEvent = isPlayableEvent;`, accessContext);
  assert.equal(accessContext.isPlayableEvent(event), false);
  accessContext.account.adminMode = true;
  assert.equal(accessContext.isPlayableEvent(event), true);

  const rewardsSource = app.slice(
    app.indexOf("function applyEventMilestoneRewards("),
    app.indexOf("function renderInbox(")
  );
  const rewardsContext = {
    eventData: catalog,
    account: { adminMode: true },
    timestamp: (value) => typeof value === "number" ? value : Date.parse(value),
    boundedInteger(value, maximum) {
      return Number.isSafeInteger(value) && value >= 0 ? Math.min(value, maximum) : 0;
    },
    recordBadge(next, badgeId) {
      return { ...next, badges: { ...next.badges, [badgeId]: 1 } };
    }
  };
  runInNewContext(`${rewardsSource}\nglobalThis.applyEventMilestoneRewards = applyEventMilestoneRewards;`, rewardsContext);
  const finalAccount = rewardsContext.applyEventMilestoneRewards({
    ownedSkins: [],
    badges: {},
    eventProgress: {}
  }, event.id, 900000);
  assert.ok(finalAccount.ownedSkins.includes("ship-jupiter-brown-dwarf"));
  assert.equal(finalAccount.badges["jewel-of-the-system"], 1);
});

test("the Yeti event validates its custom mode and unlocks each phase only after its boss", () => {
  const validationSource = app.slice(
    app.indexOf("function validateEventData("),
    app.indexOf("function validateBadgeData(")
  );
  const context = {
    badgeData: badges,
    skinData: skins,
    CARD_TOKEN_EVENT_ID: "vai-uma-carta-ai-2027",
    YETI_EVENT_ID: "natal-yeti-2026",
    SCORE_EVENT_ID: "pontuacao-neon-2027",
    CLOSE_CALL_EVENT_ID: "por-um-triz-2027",
    MAX_ENEMY_SPEED: 800,
    CLOSE_CALL_AGGRO_DISTANCE: 20,
    CLOSE_CALL_SHIELD_HP: 5,
    CLOSE_CALL_RETRY_COOLDOWN_MS: 4 * 60 * 60 * 1000,
    CLOSE_CALL_RETRY_COST_DIAMONDS: 100,
    CLOSE_CALL_RESTORE_COST_DIAMONDS: 200,
    CLOSE_CALL_POWER_UPS: ["triple", "shield", "regeneration", "temporal-distortion", "titanic"],
    KAMIKAZE_FUSE_SECONDS: 1.2,
    skinCategories: ["ship", "shield", "shot"],
    findSkin(skinId) {
      return Object.values(skins.categories).flat().find((skin) => skin.id === skinId);
    }
  };
  runInNewContext(`${validationSource}\nglobalThis.validateEventData = validateEventData;`, context);
  const catalog = JSON.parse(JSON.stringify(events));
  context.validateEventData(catalog);
  const event = catalog.events.find((entry) => entry.id === "natal-yeti-2026");
  assert.equal(event.gameMode, "yeti-arena");

  const playableSource = app.slice(app.indexOf("function isPlayableEvent("), app.indexOf("function tutorialStorageKey("));
  let now = Date.parse("2026-12-10T00:00:00-03:00");
  const accessContext = {
    account: { adminMode: false, eventPhaseProgress: {} },
    Date: { now: () => now }
  };
  runInNewContext(`${playableSource}\nglobalThis.isPlayableEvent = isPlayableEvent;`, accessContext);
  assert.equal(accessContext.isPlayableEvent(event), true);
  accessContext.account.eventPhaseProgress[event.id] = 3;
  assert.equal(accessContext.isPlayableEvent(event), true);
  now = Date.parse("2026-12-09T23:59:59-03:00");
  accessContext.account.eventPhaseProgress[event.id] = 0;
  assert.equal(accessContext.isPlayableEvent(event), false);

  const completionSource = app.slice(
    app.indexOf("function completeYetiEventPhase("),
    app.indexOf("function applyEventMilestoneRewards(")
  );
  const completionContext = {
    MAX_CURRENCY_BALANCE: 10_000_000_000,
    boundedInteger(value, maximum) {
      return Number.isSafeInteger(value) && value >= 0 ? Math.min(value, maximum) : 0;
    },
    recordBadge(nextAccount, badgeId, earnedAt) {
      return nextAccount.badges?.[badgeId]
        ? nextAccount
        : { ...nextAccount, badges: { ...nextAccount.badges, [badgeId]: earnedAt } };
    }
  };
  runInNewContext(`${completionSource}\nglobalThis.completeYetiEventPhase = completeYetiEventPhase;`, completionContext);
  const initialAccount = { diamonds: 250, badges: {}, eventPhaseProgress: {} };
  const firstPhase = completionContext.completeYetiEventPhase(initialAccount, event, 1, 100);
  assert.equal(firstPhase.completed, true);
  assert.equal(firstPhase.account.eventPhaseProgress[event.id], 1);
  assert.equal(firstPhase.account.diamonds, 250);
  assert.equal(completionContext.completeYetiEventPhase(firstPhase.account, event, 3, 200).completed, false);
  const secondPhase = completionContext.completeYetiEventPhase(firstPhase.account, event, 2, 200);
  const finalPhase = completionContext.completeYetiEventPhase(secondPhase.account, event, 3, 300);
  assert.equal(finalPhase.account.eventPhaseProgress[event.id], 3);
  assert.equal(finalPhase.account.badges[event.completionReward.badgeId], 300);
  assert.equal(finalPhase.account.diamonds, 1250);
  assert.equal(finalPhase.diamondsGranted, 1000);
  assert.equal(completionContext.completeYetiEventPhase(finalPhase.account, event, 3, 400).diamondsGranted, 0);
  assert.equal(completionContext.completeYetiEventPhase(finalPhase.account, event, 1, 500).completed, false);
  assert.match(app, /completedYetiPhases >= selectedEvent\.phases\.length/);
  assert.match(app, /game\.yetiReplayNoRewards \? 1 : completedYetiPhases \+ 1/);
  assert.match(app, /replayNoRewards: yetiEvent && game\.yetiReplayNoRewards/);
  assert.match(app, /if \(summary\.event\.finalRewardGranted\)/);
  assert.match(app, /if \(summary\.event\.replayNoRewards\)/);
  assert.match(app, /eventYetiCompletedNoRewards/);
});

test("January events validate their schedules and grant score-event tickets only once", () => {
  const validationSource = app.slice(
    app.indexOf("function validateEventData("),
    app.indexOf("function validateBadgeData(")
  );
  const context = {
    badgeData: badges,
    skinData: skins,
    CARD_TOKEN_EVENT_ID: "vai-uma-carta-ai-2027",
    YETI_EVENT_ID: "natal-yeti-2026",
    SCORE_EVENT_ID: "pontuacao-neon-2027",
    CLOSE_CALL_EVENT_ID: "por-um-triz-2027",
    MAX_ENEMY_SPEED: 800,
    CLOSE_CALL_AGGRO_DISTANCE: 20,
    CLOSE_CALL_SHIELD_HP: 5,
    CLOSE_CALL_RETRY_COOLDOWN_MS: 4 * 60 * 60 * 1000,
    CLOSE_CALL_RETRY_COST_DIAMONDS: 100,
    CLOSE_CALL_RESTORE_COST_DIAMONDS: 200,
    CLOSE_CALL_POWER_UPS: ["triple", "shield", "regeneration", "temporal-distortion", "titanic"],
    KAMIKAZE_FUSE_SECONDS: 1.2,
    skinCategories: ["ship", "shield", "shot"],
    findSkin(skinId) {
      return Object.values(skins.categories).flat().find((skin) => skin.id === skinId);
    }
  };
  runInNewContext(`${validationSource}\nglobalThis.validateEventData = validateEventData;`, context);
  const catalog = JSON.parse(JSON.stringify(events));
  context.validateEventData(catalog);

  const scoreEvent = catalog.events.find((event) => event.id === "pontuacao-neon-2027");
  assert.equal(scoreEvent.startsAt, Date.parse("2027-01-05T00:00:00-03:00"));
  assert.equal(scoreEvent.endsAt, Date.parse("2027-01-16T23:59:59-03:00"));
  assert.deepEqual(scoreEvent.phases.map((phase) =>
    [phase.scoreTargets.at(-1), phase.ticketReward]), [
    [100000, 2], [250000, 2], [425000, 4], [625000, 4], [850000, 12]
  ]);
  const closeCall = catalog.events.find((event) => event.id === "por-um-triz-2027");
  assert.equal(closeCall.gameMode, "close-call");
  assert.equal(closeCall.phases.length, 11);
  assert.deepEqual(closeCall.phases.map((phase) => phase.segmentSeconds),
    [60, 66, 72, 78, 84, 90, 96, 102, 108, 114, 120]);
  assert.equal(closeCall.closeCall.choiceSeconds, 15);
  assert.equal(closeCall.closeCall.maximumEnemySpeed, 800);
  assert.equal(closeCall.closeCall.aggroDistancePx, 20);
  assert.equal(closeCall.closeCall.shieldHitPoints, 5);

  const rewardSource = app.slice(
    app.indexOf("function applyEventMilestoneRewards("),
    app.indexOf("\nfunction renderInbox(")
  );
  const rewardContext = {
    eventData: catalog,
    account: { adminMode: true },
    timestamp: (value) => typeof value === "number" ? value : Date.parse(value),
    boundedInteger(value, maximum) {
      return Number.isSafeInteger(value) && value >= 0 ? Math.min(value, maximum) : 0;
    },
    recordBadge: (nextAccount) => nextAccount
  };
  runInNewContext(
    `${rewardSource}\nglobalThis.applyEventMilestoneRewards = applyEventMilestoneRewards;`,
    rewardContext
  );
  const initial = {
    ownedSkins: [],
    badges: {},
    eventProgress: {},
    eventPhaseProgress: {},
    giantRouletteTickets: 0
  };
  const completed = rewardContext.applyEventMilestoneRewards(initial, scoreEvent.id, 850000);
  assert.equal(completed.giantRouletteTickets, 24);
  assert.equal(completed.eventPhaseProgress[scoreEvent.id], 5);
  const repeated = rewardContext.applyEventMilestoneRewards(completed, scoreEvent.id, 850000);
  assert.equal(repeated.giantRouletteTickets, 24);
});

test("Frost Token Rush can render game progress without score phases", () => {
  const elements = {
    "game-progress-card": { hidden: false },
    "game-progress-icon": {},
    "game-progress-label": {},
    "game-progress-value": {},
    "game-progress-copy": {}
  };
  const context = {
    game: { trainingMode: false, finalized: false, eventId: "corrida-tokens-geada-2026", score: 0 },
    eventData: { events: [{ id: "corrida-tokens-geada-2026", gameMode: "frost-tokens" }] },
    rankedRunActive: false,
    $: (selector) => elements[selector.slice(1)]
  };
  const source = app.slice(
    app.indexOf("function renderGameProgressCard()"),
    app.indexOf("\nasync function loadGameProgressLeaderboard()")
  );
  runInNewContext(`${source}\nglobalThis.renderGameProgressCard = renderGameProgressCard;`, context);
  assert.doesNotThrow(() => context.renderGameProgressCard());
  assert.equal(elements["game-progress-card"].hidden, true);
});

test("Solar Crown stages stay locked until the matching Sun stage is purchased", () => {
  const solarEvolutionSource = app.slice(
    app.indexOf("function selectSunStage("),
    app.indexOf("function purchaseChristmasTreeEvolution(")
  );
  const context = {
    account: {
      diamonds: 5000,
      battlePass: { sunLevel: 1, sunStage: 1, sunShieldStage: 1 }
    },
    ownedSkins: new Set(["ship-sun", "shield-sun-crown"]),
    battlePassData: { treeEvolutionCosts: [0, 450, 700] },
    recordBadge(updated) { return updated; },
    renderSkins() {},
    showToast() {},
    t(key) { return key; }
  };
  context.persistAccount = (updated) => { context.account = updated; };
  runInNewContext(
    `${solarEvolutionSource}\nglobalThis.solar = { selectSunStage, purchaseSunEvolution, selectSunShieldStage };`,
    context
  );

  context.solar.selectSunStage(2);
  context.solar.selectSunShieldStage(2);
  assert.equal(context.account.battlePass.sunLevel, 1);
  assert.equal(context.account.battlePass.sunStage, 1);
  assert.equal(context.account.battlePass.sunShieldStage, 1);

  context.solar.purchaseSunEvolution(2);
  assert.equal(context.account.diamonds, 4550);
  assert.equal(context.account.battlePass.sunLevel, 2);
  context.solar.selectSunStage(3);
  context.solar.selectSunShieldStage(3);
  assert.equal(context.account.battlePass.sunStage, 2);
  assert.equal(context.account.battlePass.sunShieldStage, 2);

  context.solar.purchaseSunEvolution(3);
  assert.equal(context.account.diamonds, 3850);
  assert.equal(context.account.battlePass.sunLevel, 3);
  context.solar.selectSunShieldStage(2);
  assert.equal(context.account.battlePass.sunShieldStage, 2);
});

test("Sun stages are not standalone ship skins and legacy stage ownership is preserved", () => {
  const stageStart = app.indexOf("function getLegacySunStage(");
  const stageEnd = app.indexOf("\n}", stageStart) + 2;
  const stageSource = app.slice(stageStart, stageEnd);
  const context = {};
  runInNewContext(`${stageSource}\nglobalThis.getLegacySunStage = getLegacySunStage;`, context);
  assert.equal(context.getLegacySunStage(["ship-sun-white"], "ship-sun-white"), 2);
  assert.equal(context.getLegacySunStage(["ship-sun-red-giant"], "ship-sun"), 3);
  assert.equal(context.getLegacySunStage(["ship-sun"], "ship-sun-red-giant"), 1);
  assert.match(app, /activeSkinCategory !== "ship" \|\| !SUN_STAGE_SKIN_IDS\.has\(skin\.id\)/);
  assert.match(app, /const skinId = category === "ship" && SUN_STAGE_SKIN_IDS\.has\(storedSkinId\)\s+\? "ship-sun"/);
  assert.match(app, /activePassSeasonId === "neon-pass-2026"\s+\? getLegacySunStage/);
});

test("skin favorites are valid, deduplicated, limited per category, and rarity sorting keeps favorites first", () => {
  const normalizeStart = app.indexOf("function normalizeFavoriteSkins(");
  const normalizeEnd = app.indexOf("\nfunction normalizeAccount(", normalizeStart);
  const sortStart = app.indexOf("function sortSkinsByRarity(");
  const sortEnd = app.indexOf("\nfunction toggleSkinFavorite(", sortStart);
  const catalog = {
    ship: Array.from({ length: 14 }, (_, index) => ({ id: `ship-${index}` })),
    shield: [{ id: "shield-ok" }],
    shot: [{ id: "shot-ok" }]
  };
  const appContext = { skinCategories: ["ship", "shield", "shot"], skinData: { categories: catalog } };
  runInNewContext(
    `${app.slice(normalizeStart, normalizeEnd)}\n${app.slice(sortStart, sortEnd)}\n` +
      "globalThis.normalizeFavoriteSkins = normalizeFavoriteSkins;" +
      "globalThis.sortSkinsByRarity = sortSkinsByRarity;",
    appContext
  );
  const saved = appContext.normalizeFavoriteSkins({
    ship: [...catalog.ship.map(({ id }) => id), "ship-0", "../invalid"],
    shield: ["shield-ok", "not-in-catalog"],
    shot: ["shot-ok"]
  });
  assert.equal(JSON.parse(JSON.stringify(saved.ship)).length, 12);
  assert.deepEqual(JSON.parse(JSON.stringify(saved.shield)), ["shield-ok"]);
  assert.match(app, /favoriteSkins: normalizeFavoriteSkins\(nextAccount\.favoriteSkins\)/);
  const ordered = appContext.sortSkinsByRarity([
    { id: "rare", rarity: "rare" },
    { id: "common", rarity: "common" },
    { id: "mythic", rarity: "mythic" }
  ], ["rare"], "asc").map(({ id }) => id);
  assert.deepEqual(JSON.parse(JSON.stringify(ordered)), ["rare", "common", "mythic"]);
  const descending = appContext.sortSkinsByRarity([
    { id: "common", rarity: "common" },
    { id: "mythic", rarity: "mythic" }
  ], [], "desc").map(({ id }) => id);
  assert.deepEqual(JSON.parse(JSON.stringify(descending)), ["mythic", "common"]);
  const workerNormalizeStart = worker.indexOf("function sanitizeFavoriteSkins(");
  const workerNormalizeEnd = worker.indexOf("\nfunction sanitizeGameState(", workerNormalizeStart);
  const workerContext = {};
  runInNewContext(
    `${worker.slice(workerNormalizeStart, workerNormalizeEnd)}\n` +
      "globalThis.sanitizeFavoriteSkins = sanitizeFavoriteSkins;",
    workerContext
  );
  const cloudFavorites = workerContext.sanitizeFavoriteSkins({
    ship: [...Array.from({ length: 14 }, (_, index) => `ship-${index}`), "ship-0", "../invalid"],
    shield: ["shield-ok"],
    shot: "invalid"
  });
  assert.equal(JSON.parse(JSON.stringify(cloudFavorites.ship)).length, 12);
  assert.deepEqual(JSON.parse(JSON.stringify(cloudFavorites.shield)), ["shield-ok"]);
  assert.deepEqual(JSON.parse(JSON.stringify(cloudFavorites.shot)), []);
  assert.match(worker, /state\.favoriteSkins = sanitizeFavoriteSkins\(state\.favoriteSkins\)/);
  assert.match(app, /skin\.id !== "ship-void-neon" \|\| ownedSkins\.has\(skin\.id\)/);
  assert.match(app, /data-skin-favorite="\$\{escapeHtml\(skin\.id\)\}"/);
  assert.match(app, /target\.dataset\.screen === "events"[\s\S]*eventAudio\.events/);
  assert.match(app, /target\.dataset\.screen === "skins"[\s\S]*eventAudio\.skins/);
});

test("Christmas Lights modes use selectable visual previews inside their skin card", () => {
  const controlsSource = app.slice(
    app.indexOf("function renderLightsModeCardControls()"),
    app.indexOf("function renderSkinExtras()")
  );
  const context = {
    account: { battlePass: { lightsMode: "slow" } },
    LIGHTS_MODES: ["off", "fast", "slow", "steady"],
    escapeHtml: (value) => String(value),
    t: (key) => key
  };
  runInNewContext(
    `${controlsSource}\nglobalThis.controls = renderLightsModeCardControls();`,
    context
  );
  assert.equal((context.controls.match(/data-lights-mode-option=/g) || []).length, 4);
  assert.match(context.controls, /data-lights-mode="slow"/);
  assert.match(context.controls, /tree-evolution-preview active" type="button" data-lights-mode-option="slow"/);
  assert.match(app, /skin\.id === "shield-christmas-lights"\s+\? renderLightsModeCardControls\(\)/);
  assert.doesNotMatch(
    app.slice(app.indexOf("function renderSkinExtras()"), app.indexOf("function selectSunStage(")),
    /lightsModeTitle|data-lights-mode-option/
  );
});

test("background music settings apply the saved volume, mute, and menu/game filter", () => {
  const musicSource = app.slice(
    app.indexOf("function updateBackgroundMusic()"),
    app.indexOf("function initializeBackgroundMusic()")
  );
  const values = {};
  const context = {
    settings: { musicMuted: false, musicVolume: 45 },
    audioContext: { currentTime: 3 },
    musicGain: { gain: { setTargetAtTime: (value) => { values.volume = value; } } },
    musicFilter: { frequency: { setTargetAtTime: (value) => { values.frequency = value; } } },
    musicInGame: false
  };
  runInNewContext(`${musicSource}\nglobalThis.updateBackgroundMusic = updateBackgroundMusic;`, context);

  context.updateBackgroundMusic();
  assert.equal(values.volume, 0.45);
  assert.equal(values.frequency, 850);
  context.musicInGame = true;
  context.settings.musicMuted = true;
  context.updateBackgroundMusic();
  assert.equal(values.volume, 0);
  assert.equal(values.frequency, 22000);
  assert.match(html, /id="music-mute"/);
  assert.match(html, /id="music-volume" type="range"/);
  assert.match(html, /id="music-track"/);
  assert.match(html, /<option value="3" data-i18n="musicTrackNatal3">Corrida Neon<\/option>/);
  assert.match(html, /<option value="4" data-i18n="musicTrackLoop" hidden>Looping<\/option>/);
  assert.match(html, /id="jukebox-dialog"/);
  assert.match(html, /id="open-jukebox"/);
  assert.match(app, /JUKEBOX_PREVIEW_DURATION_MS = 15_000/);
  assert.match(app, /audio\.currentTime = Math\.max\(0, audio\.duration \/ 2\)/);
  assert.match(html, /data-i18n="releaseNotesMusic1173"/);
  assert.match(html, /data-i18n="releaseNotesMenuSounds1173"/);
  assert.match(html, /data-score-animation="off"/);
  assert.match(html, /data-score-animation="smooth"/);
  assert.match(html, /<source src="\.\/MUSICAS\/MusicaNatal\.mpeg" type="audio\/mpeg">/);
  assert.match(app, /backgroundMusic\.loop = false/);
  assert.match(app, /settings\.scoreAnimation === "off"/);
  assert.match(app, /UI_BUTTON_SOUND/);
  assert.match(app, /STORE_ENTER_SOUND/);
  assert.match(app, /VAULT_ENTER_SOUND = "\.\/SONS\/EntrarCofre\.mpeg"/);
  assert.match(app, /RANKING_ENTER_SOUND = "\.\/SONS\/EntrarRanking\.mpeg"/);
  assert.match(app, /target\.dataset\.screen === "vault"\) \{\s*playEventAudio\(eventAudio\.vault\)/);
  assert.match(app, /target\.dataset\.screen === "leaderboard"\) \{\s*playEventAudio\(eventAudio\.ranking\)/);
  assert.match(app, /\["all", "1", "2", "3"\]\.includes\(saved\.musicTrack\)/);
  assert.match(app, /const selectedTrack = \["1", "2", "3"\]\.includes\(settings\.musicTrack\)/);

  const playlistSource = app.slice(
    app.indexOf("function advanceBackgroundMusic()"),
    app.indexOf("function hasDevelopmentAccess()")
  );
  let endedHandler;
  const playlistContext = {};
  Object.assign(playlistContext, {
    BACKGROUND_MUSIC_TRACKS: [
      "./MUSICAS/MusicaNatal.mpeg",
      "./MUSICAS/MusicaNatal2.mpeg",
      "./MUSICAS/MusicaNatal3.mpeg",
      "./MUSICAS/Neonloop.mpeg"
    ],
    backgroundMusicTrackIndex: 0,
    versionIsAtLeast: () => false,
    GAME_VERSION_AFTER_PATCH: "1.1.7.4",
    RANKED_RELEASE_VERSION: "1.2",
    hasAdminPanelAccess: () => false,
    account: null,
    backgroundMusic: {
      src: "./MUSICAS/MusicaNatal.mpeg",
      addEventListener(event, handler) {
        assert.equal(event, "ended");
        endedHandler = handler;
      }
    },
    settings: { musicMuted: false, musicTrack: "all" },
    startBackgroundMusic() { playlistContext.startedTrack = playlistContext.backgroundMusic.src; }
  });
  runInNewContext(playlistSource, playlistContext);
  endedHandler();
  assert.equal(playlistContext.backgroundMusic.src, "./MUSICAS/MusicaNatal2.mpeg");
  assert.equal(playlistContext.startedTrack, "./MUSICAS/MusicaNatal2.mpeg");
  endedHandler();
  assert.equal(playlistContext.backgroundMusic.src, "./MUSICAS/MusicaNatal3.mpeg");
  endedHandler();
  assert.equal(playlistContext.backgroundMusic.src, "./MUSICAS/MusicaNatal.mpeg");

  return readFile(new URL("../sw.js", import.meta.url), "utf8").then((serviceWorker) => {
    assert.match(serviceWorker, /"\.\/MUSICAS\/MusicaNatal\.mpeg"/);
    assert.match(serviceWorker, /"\.\/MUSICAS\/MusicaNatal2\.mpeg"/);
    assert.match(serviceWorker, /"\.\/MUSICAS\/MusicaNatal3\.mpeg"/);
    assert.match(serviceWorker, /"\.\/MUSICAS\/Neonloop\.mpeg"/);
    assert.match(serviceWorker, /"\.\/SONS\/BotaoClicar\.mpeg"/);
    assert.match(serviceWorker, /"\.\/SONS\/EntrarNaLoja\.mpeg"/);
    assert.match(serviceWorker, /"\.\/SONS\/EntrarModoRanqueado\.mpeg"/);
    assert.match(serviceWorker, /"\.\/SONS\/EntrarCofre\.mpeg"/);
    assert.match(serviceWorker, /"\.\/SONS\/EntrarRanking\.mpeg"/);
    assert.match(serviceWorker, /"\.\/SONS\/NaveEspacialExplosão\.mpeg"/);
    assert.match(serviceWorker, /"\.\/SONS\/NaveEspacialMotor\.mpeg"/);
    assert.match(serviceWorker, /"\.\/SONS\/entraremeventos\.mpeg"/);
    assert.match(serviceWorker, /"\.\/SONS\/entraremskins\.mpeg"/);
    assert.match(serviceWorker, /const CACHE_NAME = `\$\{CACHE_PREFIX\}v116`/);
    assert.match(serviceWorker, /"\.\/js\/app\.js\?v=122"/);
    assert.match(serviceWorker, /"\.\/css\/style\.css\?v=86"/);
    assert.match(serviceWorker, /"\.\/VIDEOS\/FelizNavidad\.mp4"/);
    assert.match(serviceWorker, /"\.\/data\/clan-crests\.json"/);
    assert.match(serviceWorker, /"\.\/data\/skins\.json\?v=121"/);
    assert.match(serviceWorker, /"\.\/data\/events\.json\?v=122"/);
    assert.match(app, /"data\/skins\.json\?v=121"/);
    assert.match(app, /"data\/events\.json\?v=122"/);
    assert.match(serviceWorker, /"\.\/data\/store\.json\?v=121"/);
    assert.match(serviceWorker, /"\.\/data\/badges\.json\?v=1"/);
    assert.match(serviceWorker, /"\.\/data\/profile-frames\.json\?v=2"/);
  });
});

test("mission Luck Drops open the Vault directly and wait until an active run ends", () => {
  const source = app.slice(
    app.indexOf("function maybeStartMissionTimer()"),
    app.indexOf("function recordMissionMetric(")
  );
  const createContext = (running) => {
    const context = {
      allMissionsComplete: () => true,
      missionState: { rewardGranted: false },
      account: { vaultItems: [] },
      game: { running },
      settings: { missionPopups: false },
      pendingMissionVaultNavigation: false,
      addVaultItem: (currentAccount, type) => ({
        account: { ...currentAccount, vaultItems: [{ id: "drop-1", type }] },
        item: { id: "drop-1", type }
      }),
      persistAccount(updatedAccount) { context.account = updatedAccount; },
      openMissionLuckDrop() { context.openedVault = true; },
      saveMissionState() {},
      showToast() {},
      t(key) { return key; }
    };
    runInNewContext(`${source}\nglobalThis.maybeStartMissionTimer = maybeStartMissionTimer;`, context);
    return context;
  };

  const menuContext = createContext(false);
  menuContext.maybeStartMissionTimer();
  assert.equal(menuContext.openedVault, true);
  assert.equal(menuContext.pendingMissionVaultNavigation, false);

  const runContext = createContext(true);
  runContext.maybeStartMissionTimer();
  assert.equal(runContext.openedVault, undefined);
  assert.equal(runContext.pendingMissionVaultNavigation, true);
  assert.doesNotMatch(source, /promptVaultAcquisition/);
  const gameOverSource = app.slice(
    app.indexOf("function showGameOverlay("),
    app.indexOf("function togglePause(", app.indexOf("function showGameOverlay("))
  );
  const menuActionSource = app.slice(
    app.indexOf('$("#game-menu-button").addEventListener("click"'),
    app.indexOf('$("#give-up-button").addEventListener("click"')
  );
  assert.match(gameOverSource, /renderRunSummary\(game\.runSummary\)/);
  assert.match(gameOverSource, /pendingMissionVaultNavigation \? "openVault" : "mainMenu"/);
  assert.match(menuActionSource, /if \(pendingMissionVaultNavigation\)[\s\S]*openMissionLuckDrop\(\)/);
});

test("skin evolution controls render in their cards and disable locked stages", () => {
  const controlsSource = app.slice(
    app.indexOf("function renderTreeEvolutionCardControls()"),
    app.indexOf("function renderSkinExtras()")
  );
  const context = {
    account: {
      diamonds: 5000,
      battlePass: {
        treeLevel: 1,
        selectedTreeLevel: 1,
        sunLevel: 2,
        sunStage: 2,
        sunShieldStage: 1
      }
    },
    battlePassData: { treeEvolutionCosts: [0, 450, 700] },
    language: "pt-BR",
    findSkin: () => ({ color: "#fff", accentColor: "#f80" }),
    escapeHtml: (value) => String(value),
    t: (key) => key
  };
  runInNewContext(
    `${controlsSource}\nglobalThis.controls = { tree: renderTreeEvolutionCardControls(), sun: renderSolarEvolutionCardControls(), crown: renderSolarShieldEvolutionCardControls() };`,
    context
  );

  assert.match(context.controls.tree, /data-tree-selected-level="2" disabled/);
  assert.match(context.controls.sun, /data-sun-stage="3" disabled/);
  assert.match(context.controls.crown, /data-sun-shield-stage="2"/);
  assert.doesNotMatch(context.controls.crown, /data-sun-shield-stage="2" disabled/);
  assert.match(app, /return `<article class="skin-card-group skin-card-favorite-group">/);
  assert.match(app, /const stageControls = selected && owned\s+\?/);
  assert.doesNotMatch(
    app.slice(app.indexOf("function renderSkinExtras()"), app.indexOf("function selectSunStage(")),
    /treeEvolution|solarEvolution/
  );
});

test("ADM can preview and equip 2027 Pass and event skins without owning them", () => {
  const accessSource = app.slice(
    app.indexOf("function hasSkinAccess("),
    app.indexOf("function expireSkinTrials(")
  );
  const context = {
    Date,
    isDevelopmentVersion: () => false,
    solarSystemBattlePassData: solarPass,
    eventData: events,
    storeData: store,
    skinData: skins,
    findSkin(skinId) {
      return Object.values(skins.categories).flat().find((skin) => skin.id === skinId);
    }
  };
  runInNewContext(`${accessSource}\nglobalThis.hasSkinAccess = hasSkinAccess;`, context);

  const adminAccount = { adminMode: true, ownedSkins: [], trialSkinExpiresAt: {} };
  const previewSkinIds = context.getAdminPreviewSkinIds(adminAccount);
  for (const skinId of [
    "ship-mercury", "ship-earth", "shield-earth-moon", "ship-sun",
    "ship-jupiter", "ship-jupiter-brown-dwarf", "ship-saturn", "ship-venus"
  ]) {
    assert.ok(previewSkinIds.has(skinId), `${skinId} should be included in the ADM preview`);
    assert.equal(context.hasSkinAccess(adminAccount, skinId), true);
    assert.equal(adminAccount.ownedSkins.includes(skinId), false);
  }
  assert.equal(context.hasSkinAccess({ ...adminAccount, adminMode: false }, "ship-jupiter"), false);
  assert.match(app, /adminPreviewSkinIds\.has\(skin\.id\)/);
  assert.match(app, /admSeasonSkinPreview/);
});

test("planet skins use textured surfaces and Saturn shields use layered three-dimensional rings", () => {
  const planetDrawing = app.slice(
    app.indexOf("function drawPlanetBands("),
    app.indexOf("function drawGame(")
  );
  const shieldDrawing = app.slice(
    app.indexOf("function drawPlanetaryRing("),
    app.indexOf("function drawGame(")
  );
  assert.match(planetDrawing, /createRadialGradient/);
  assert.match(planetDrawing, /ship-earth/);
  assert.match(planetDrawing, /ship-jupiter/);
  assert.match(planetDrawing, /ship-mercury/);
  assert.match(shieldDrawing, /shield-saturn-rings/);
  assert.match(shieldDrawing, /drawHalf\(false\);\s*drawHalf\(true\)/);
  assert.match(app, /drawPlanetaryRing\(shieldSkin, game\.player\.x, game\.player\.y, 31, 17, rotation\)/);
  assert.match(app, /shieldSkin\.id === "shield-mars-moons"/);
  assert.match(app, /angle: angle \+ Math\.PI/);
  assert.match(app, /function drawMoonSphere\(x, y, radius\)/);
  assert.match(app, /drawMoonSphere\(moonX, moonY, 6\.4\)/);
  assert.doesNotMatch(app.slice(app.indexOf("function drawGame("), app.indexOf("function renderLives(")),
    /shipSkin\.shape === "(?:saturn-orb|uranus-orb)"\)\s*\{\s*drawPlanetaryRing/);
  for (const skinId of ["ship-earth", "ship-mercury", "ship-jupiter", "ship-saturn", "ship-uranus", "ship-neptune", "ship-venus"]) {
    assert.match(style, new RegExp(`\\.skin-visual\\.skin-${skinId}`));
  }
  assert.match(style, /\.skin-visual\.planet-rings::before/);
  assert.match(style, /repeating-linear-gradient\(180deg/);
  assert.match(style, /\.skin-visual\.skin-shield-earth-moon\.moon-orbit::after/);
  assert.match(style, /\.skin-visual\.skin-shield-mars-moons/);
});

test("Via renders only the galactic core while Láctea renders only larger spiral arms", () => {
  const via = skins.categories.ship.find((skin) => skin.id === "ship-via");
  const lactea = skins.categories.shield.find((skin) => skin.id === "shield-lactea");
  assert.ok(via);
  assert.ok(lactea);
  assert.equal(via.artwork.mode, "full-galaxy");
  assert.deepEqual(via.artwork.galaxy, lactea.artwork.galaxy);
  assert.match(app, /function createMilkyWayTexture\(galaxy, \{ includeCore = true, includeArms = true \} = \{\}\)/);
  assert.match(app, /if \(includeCore && includeArms\) \{/);
  assert.match(app, /if \(includeArms && spiral\.visible\) \{/);
  assert.match(app, /if \(mode === "spiral-shield"\)/);
  assert.match(app, /createMilkyWayTexture\(galaxy, \{ includeCore: false \}\)/);
  assert.match(app, /createMilkyWayTexture\(galaxy, \{ includeArms: false \}\)/);
  assert.match(app, /const drawSize = radius \* 2\.8/);
  assert.match(app, /const drawSize = radius \* 3;/);
  assert.match(app, /shieldSkin\.id === "shield-lactea" \? "spiral-shield"/);
  assert.match(app, /ctx\.globalCompositeOperation = "lighter"/);
  assert.match(app, /context\.drawImage\(texture, -drawSize \/ 2, -drawSize \/ 2, drawSize, drawSize\)/);
  assert.match(app, /context\.rotate\(game\.elapsed \* galaxy\.spiralArms\.rotationSpeed\)/);
});

test("the store validator accepts the presale, coin-skin catalog, and updated box prices", () => {
  const validationSource = app.slice(
    app.indexOf("function validateStoreData("),
    app.indexOf("function selectedSkin(")
  );
  const validationContext = {
    badgeData: badges,
    GAME_PATCH_RELEASE_AT: Date.parse("2026-12-01T00:00:00-03:00"),
    GAME_VERSION_12_RELEASE_AT: Date.parse("2027-01-01T00:00:00-03:00"),
    skinCategories: ["ship", "shield", "shot"],
    timestamp: (value) => typeof value === "number" ? value : Date.parse(value)
  };
  runInNewContext(`${validationSource}\nglobalThis.validateStoreData = validateStoreData;`, validationContext);
  validationContext.validateStoreData(JSON.parse(JSON.stringify(store)), skins, profileFrames, badges);
  const invalidStore = JSON.parse(JSON.stringify(store));
  invalidStore.giantRoulette.rewards[0].odds = 0.4;
  assert.throws(
    () => validationContext.validateStoreData(invalidStore, skins, profileFrames, badges),
    /Roleta dos Gigantes/
  );
});

test("December diamond offers schedule the Christmas gift and render safely without an account", () => {
  const schedulerSource = app.slice(
    app.indexOf("function scheduleDiamondOfferRerender("),
    app.indexOf("\nfunction findDiamondStoreOffer(")
  );
  const now = Date.parse("2026-12-24T12:00:00-03:00");
  let scheduledDelay;
  const schedulerContext = {
    diamondOfferTimeout: null,
    timestamp: (value) => typeof value === "number" ? value : Date.parse(value),
    clearTimeout() {},
    setTimeout(callback, delay) {
      scheduledDelay = delay;
      return 1;
    },
    $: () => null,
    renderDiamondPackages() {}
  };
  runInNewContext(
    `${schedulerSource}\nglobalThis.scheduleDiamondOfferRerender = scheduleDiamondOfferRerender;`,
    schedulerContext
  );
  schedulerContext.scheduleDiamondOfferRerender(store.decemberDiamondOffers, now);
  assert.equal(
    scheduledDelay,
    Date.parse(store.decemberDiamondOffers.christmasGift.startsAt) - now + 50
  );

  const rendererSource = app.slice(
    app.indexOf("function renderDiamondStoreOfferCard("),
    app.indexOf("\nfunction isDecemberOfferActive(")
  );
  const rendererContext = {
    document: {
      createElement: () => ({
        children: [],
        dataset: {},
        style: { setProperty() {} },
        append(...children) { this.children.push(...children); },
        setAttribute() {}
      })
    },
    account: { diamonds: 500, coins: 0, battlePass: { level: 39 } },
    battlePassData: { levels: Array(40) },
    language: "en",
    MAX_CURRENCY_BALANCE: 10_000_000_000,
    t: (key) => key === "decemberPassProgress"
      ? "Current Pass: level {current}/{maximum} → {target}/{maximum}"
      : key,
    findSkin: (id) => ({ id, color: "#ff762e", name: { en: id } }),
    skinVisualClass: () => "skin-visual",
    localizedText: (value) => value.en
  };
  runInNewContext(
    `${rendererSource}\nglobalThis.renderDiamondStoreOfferCard = renderDiamondStoreOfferCard;`,
    rendererContext
  );
  rendererContext.account = null;
  const anonymousCard = rendererContext.renderDiamondStoreOfferCard({
    id: "december-season-pack",
    kind: "season-pack",
    priceDiamonds: 500,
    coins: 15_000,
    passLevels: 5,
    skinId: "ship-betelgeuse"
  });
  assert.equal(anonymousCard.children.at(-1).disabled, true);

  rendererContext.account = { diamonds: 500, coins: 0, battlePass: { level: 39 } };
  const card = rendererContext.renderDiamondStoreOfferCard({
    id: "december-season-pack",
    kind: "season-pack",
    priceDiamonds: 500,
    coins: 15_000,
    passLevels: 5,
    skinId: "ship-betelgeuse"
  });
  assert.equal(card.children.at(-1).disabled, false);
  assert.match(card.children[1].children[2].textContent, /39\/40 → 40\/40/);
  assert.equal(card.children[1].children[3].textContent, "decemberPassAdjusted");

  rendererContext.account.battlePass.level = 40;
  const maxLevelCard = rendererContext.renderDiamondStoreOfferCard({
    id: "december-season-pack",
    kind: "season-pack",
    priceDiamonds: 500,
    coins: 15_000,
    passLevels: 5,
    skinId: "ship-betelgeuse"
  });
  assert.equal(maxLevelCard.children.at(-1).disabled, false);
  assert.equal(maxLevelCard.children[1].children[3].textContent, "decemberPassAtMaximum");
});

test("Giants' Roulette has exact odds, a complete Pop-Star set, and persistent frame artwork", () => {
  const roulette = store.giantRoulette;
  assert.equal(roulette.priceDiamonds, 45);
  assert.equal(roulette.startsAt, "2027-01-14T00:00:00-03:00");
  assert.equal(roulette.endsAt, "2027-01-27T00:00:00-03:00");
  assert.equal(roulette.rewards.reduce((total, reward) => total + reward.odds, 0), 100);
  const gold = roulette.rewards.find((reward) => reward.type === "gold");
  assert.equal(gold.odds, 53.1);
  assert.equal(gold.rewards.reduce((total, reward) => total + reward.odds, 0), 100);
  assert.deepEqual(
    roulette.rewards.filter((reward) => reward.type === "skin-set").map((reward) => reward.odds),
    [0.3, 0.3, 0.3]
  );
  assert.deepEqual(
    roulette.rewards.filter((reward) => reward.type === "ticket").map(({ amount, odds }) => [amount, odds]),
    [[1, 5], [3, 3.5], [5, 2.5]]
  );
  assert.equal(roulette.rewards.find((reward) => reward.type === "profile-frame").odds, 35);
  assert.equal(profileFrames.frames.find((frame) => frame.id === "popstar_pack_rgb")?.dataUri.startsWith("data:image/svg+xml;"), true);
  assert.equal(profileFrames.frames.find((frame) => frame.id === "sol_e_terra")?.svgInline.startsWith("<svg"), true);
  for (const reward of roulette.rewards.filter((entry) => entry.type === "skin-set")) {
    assert.deepEqual(reward.skinIds.map((id) =>
      ["ship", "shield", "shot"].find((category) => skins.categories[category].some((skin) => skin.id === id))),
    ["ship", "shield", "shot"]);
    assert.ok(reward.skinIds.every((id) =>
      skins.categories.ship.concat(skins.categories.shield, skins.categories.shot)
        .some((skin) => skin.id === id && skin.rarity === "mythic" && skin.popstar)));
  }
  assert.match(worker, /state\.giantRouletteTickets = boundedInteger\(state\.giantRouletteTickets, Number\.MAX_SAFE_INTEGER\)/);
  assert.match(worker, /"popstar_pack_rgb", "newyear-fireworks", "feliz-navidad-2026"\]\.includes\(id\)/);
  assert.match(app, /element\.style\.backgroundImage = artworkUri \? `url\("\$\{artworkUri\}"\)` : ""/);
  assert.match(app, /giantRouletteTickets: boundedInteger\(nextAccount\.giantRouletteTickets, Number\.MAX_SAFE_INTEGER\)/);
});

test("Giants' Roulette selects all configured odds and converts complete duplicates", () => {
  const start = app.indexOf("function giantRouletteWheelSegments(");
  const end = app.indexOf("\nfunction rollStoreLuckDropReward", start);
  const context = {
    storeData: store,
    MAX_CURRENCY_BALANCE: 10_000_000_000,
    t: (key) => key
  };
  runInNewContext(
    `${app.slice(start, end)}\nglobalThis.giantRouletteWheelSegments = giantRouletteWheelSegments; globalThis.giantRouletteTargetRotation = giantRouletteTargetRotation; globalThis.rollGiantRouletteReward = rollGiantRouletteReward; globalThis.applyGiantRouletteReward = applyGiantRouletteReward;`,
    context
  );
  const roll = context.rollGiantRouletteReward;
  const wheelSegments = context.giantRouletteWheelSegments(store.giantRoulette);
  assert.equal(wheelSegments.length, 14);
  assert.ok(Math.abs(wheelSegments.reduce((total, segment) => total + segment.odds, 0) - 100) < 1e-10);
  assert.deepEqual(Array.from(wheelSegments.slice(0, 3), (segment) => segment.odds), [0.3, 0.3, 0.3]);
  assert.deepEqual(
    Array.from(wheelSegments.slice(-7), (segment) => Number(segment.odds.toFixed(3))),
    [21.24, 13.275, 7.965, 5.31, 3.186, 1.593, 0.531]
  );
  const pink = roll(0);
  const blue = roll(0.3);
  const green = roll(0.6);
  const oneTicket = roll(0.9);
  const threeTickets = roll(5.9);
  const fiveTickets = roll(9.4);
  const frameReward = roll(11.9);
  const goldRewards = [0, 40, 65, 80, 90, 96, 99].map((goldRoll) => roll(46.9, goldRoll));
  const smallestGold = goldRewards[goldRewards.length - 1];
  assert.equal(pink.setId, "popstar-pink");
  assert.equal(blue.setId, "popstar-blue");
  assert.equal(green.setId, "popstar-green");
  assert.equal(oneTicket.amount, 1);
  assert.equal(threeTickets.amount, 3);
  assert.equal(fiveTickets.amount, 5);
  assert.equal(frameReward.frameId, "popstar_pack_rgb");
  assert.deepEqual(goldRewards.map((reward) => reward.amount), [100, 300, 500, 2300, 4000, 7000, 15000]);
  assert.deepEqual(
    goldRewards.map((reward) => reward.rouletteWheelIndex),
    [7, 8, 9, 10, 11, 12, 13]
  );
  assert.equal(smallestGold.amount, 15000);
  assert.deepEqual(
    [pink, blue, green, oneTicket, threeTickets, fiveTickets, frameReward, smallestGold]
      .map((reward) => reward.rouletteWheelIndex),
    [0, 1, 2, 3, 4, 5, 6, 13]
  );
  const selectedRotation = context.giantRouletteTargetRotation(
    smallestGold.rouletteWheelIndex, wheelSegments
  );
  let oddsBeforeSelected = 0;
  for (const segment of wheelSegments.slice(0, smallestGold.rouletteWheelIndex)) {
    oddsBeforeSelected += segment.odds;
  }
  const selectedMidpoint = (oddsBeforeSelected + wheelSegments[13].odds / 2) / 100 * 360;
  const expectedPointerAlignment = (360 - selectedMidpoint + 360) % 360;
  assert.ok(selectedRotation >= 2160);
  assert.ok(Math.abs(((selectedRotation - 2160) % 360) - expectedPointerAlignment) < 1e-8);
  assert.match(style, /\.giant-roulette-wheel\s*\{[^}]*transition:\s*transform 3s/);
  assert.match(html, /class="giant-roulette-pointer"/);

  const base = { coins: 0, diamonds: 0, giantRouletteTickets: 0, ownedSkins: [], ownedProfileFrames: [] };
  const firstSet = context.applyGiantRouletteReward(base, roll(0));
  assert.equal(firstSet.account.ownedSkins.length, 3);
  assert.equal(firstSet.result.duplicate, false);
  const duplicateSet = context.applyGiantRouletteReward(firstSet.account, roll(0));
  assert.equal(duplicateSet.account.diamonds, 300);
  assert.equal(duplicateSet.result.duplicate, true);
  const ticket = context.applyGiantRouletteReward(base, { type: "ticket", amount: 5 });
  assert.equal(ticket.account.giantRouletteTickets, 5);
  const frame = context.applyGiantRouletteReward(base, { type: "profile-frame", frameId: "popstar_pack_rgb" });
  assert.ok(frame.account.ownedProfileFrames.includes("popstar_pack_rgb"));
  const duplicateFrame = context.applyGiantRouletteReward(frame.account, { type: "profile-frame", frameId: "popstar_pack_rgb" });
  assert.equal(duplicateFrame.account.diamonds, 100);
  const partialSet = context.applyGiantRouletteReward(
    { ...base, ownedSkins: ["ship-popstar-pink"] },
    roll(0)
  );
  assert.equal(partialSet.account.ownedSkins.length, 3);
  assert.equal(partialSet.account.diamonds, 0);
  const maxBalance = context.applyGiantRouletteReward(
    { ...base, coins: 10_000_000_000, diamonds: 10_000_000_000 },
    { type: "coins", amount: 15000 }
  );
  assert.equal(maxBalance.account.coins, 10_000_000_000);
  const maxDiamondDuplicate = context.applyGiantRouletteReward(
    { ...base, diamonds: 10_000_000_000, ownedSkins: firstSet.account.ownedSkins },
    roll(0)
  );
  assert.equal(maxDiamondDuplicate.account.diamonds, 10_000_000_000);
});

test("Giants' Roulette uses tickets only when sufficient and is bounded to its event dates", () => {
  const paymentStart = app.indexOf("function giantRoulettePayment(");
  const paymentEnd = app.indexOf("\nfunction renderGiantRoulette", paymentStart);
  const paymentContext = {};
  runInNewContext(
    `${app.slice(paymentStart, paymentEnd)}\nglobalThis.giantRoulettePayment = giantRoulettePayment;`,
    paymentContext
  );
  const roulette = store.giantRoulette;
  const player = { giantRouletteTickets: 1, diamonds: 500 };
  const oneTicketPayment = paymentContext.giantRoulettePayment(1, roulette, player);
  assert.equal(oneTicketPayment.usesTickets, true);
  assert.equal(oneTicketPayment.currency, "tickets");
  assert.equal(oneTicketPayment.balance, 1);
  assert.equal(oneTicketPayment.cost, 1);
  const tenSpinPayment = paymentContext.giantRoulettePayment(10, roulette, player);
  assert.equal(tenSpinPayment.usesTickets, false);
  assert.equal(tenSpinPayment.currency, "diamonds");
  assert.equal(tenSpinPayment.balance, 500);
  assert.equal(tenSpinPayment.cost, 450);
  assert.equal(paymentContext.giantRoulettePayment(10, roulette, {
    giantRouletteTickets: 10, diamonds: 0
  }).usesTickets, true);

  const activeStart = app.indexOf("function giantRouletteIsActive(");
  const activeEnd = app.indexOf("\nfunction giantRoulettePayment", activeStart);
  const activeContext = { storeData: store };
  runInNewContext(
    `${app.slice(activeStart, activeEnd)}\nglobalThis.giantRouletteIsActive = giantRouletteIsActive;`,
    activeContext
  );
  const start = Date.parse(roulette.startsAt);
  const end = Date.parse(roulette.endsAt);
  assert.equal(activeContext.giantRouletteIsActive(start - 1), false);
  assert.equal(activeContext.giantRouletteIsActive(start), true);
  assert.equal(activeContext.giantRouletteIsActive(end - 1), true);
  assert.equal(activeContext.giantRouletteIsActive(end), false);
});

test("the Uncommon Pack grants its 15 unique skins for 10,000 coins", () => {
  const pack = store.uncommonPack;
  const packSkins = pack.items.map(({ category, skinId }) =>
    skins.categories[category].find((skin) => skin.id === skinId));
  assert.equal(pack.priceCoins, 10000);
  assert.deepEqual(
    ["ship", "shield", "shot"].map((category) =>
      pack.items.filter((item) => item.category === category).length),
    [5, 5, 5]
  );
  assert.equal(new Set(packSkins.map((skin) => skin.color)).size, 15);
  assert.ok(packSkins.every((skin) => skin.rarity === "uncommon"));
  assert.match(app, /"data\/skins\.json\?v=120"/);
  assert.match(app, /"data\/store\.json\?v=121"/);
  assert.match(html, /id="uncommon-pack-card"/);
  assert.match(html, /id="uncommon-pack-purchase-dialog"/);
  assert.match(style, /\.uncommon-pack-card/);

  const purchaseSource = app.slice(
    app.indexOf("function purchaseUncommonPack()"),
    app.indexOf("function purchaseYearEndPack()")
  );
  const createContext = (coins) => {
    const buttons = {
      "#confirm-uncommon-pack": { disabled: false },
      "#uncommon-pack-purchase-dialog": { close() { this.closed = true; } },
      "#uncommon-pack-error": { textContent: "" }
    };
    const context = {
      storeData: store,
      account: { coins, admEnabled: false, ownedSkins: [pack.items[0].skinId] },
      ownedSkins: new Set([pack.items[0].skinId]),
      ADM_BALANCE: Number.MAX_SAFE_INTEGER,
      recordBadge: (account) => account,
      persistAccount(account) {
        context.account = account;
        context.ownedSkins = new Set(account.ownedSkins);
      },
      recordMissionMetric(metric, amount) { context.metric = [metric, amount]; },
      $: (selector) => buttons[selector],
      t: (key) => key,
      showToast() {},
      renderStore() {},
      buttons
    };
    runInNewContext(`${purchaseSource}\nglobalThis.purchaseUncommonPack = purchaseUncommonPack;`, context);
    return context;
  };

  const purchase = createContext(10000);
  purchase.purchaseUncommonPack();
  assert.equal(purchase.account.coins, 0);
  assert.equal(purchase.account.ownedSkins.length, 15);
  assert.equal(new Set(purchase.account.ownedSkins).size, 15);
  assert.deepEqual([...purchase.metric], ["coinsSpent", 10000]);
  assert.equal(purchase.buttons["#uncommon-pack-purchase-dialog"].closed, true);

  const insufficient = createContext(9999);
  insufficient.purchaseUncommonPack();
  assert.equal(insufficient.account.coins, 9999);
  assert.deepEqual(insufficient.account.ownedSkins, [pack.items[0].skinId]);
  assert.equal(insufficient.buttons["#uncommon-pack-error"].textContent, "uncommonPackInsufficient");
});

test("the four-skin Special Box stays hidden outside its December 8–24 window", () => {
  const renderSpecialLootBox = app.slice(
    app.indexOf("function renderSpecialLootBox()"),
    app.indexOf("function STARTING_ABILITY_PRICES")
  );

  assert.match(html, /<article class="special-box-card" id="special-box-card" hidden>/);
  assert.match(renderSpecialLootBox, /const active = specialBoxIsActive\(\);\s*\$\("#special-box-card"\)\.hidden = !active;/);
});

test("special ship abilities are wired to the game and expose the H control", () => {
  const requiredIds = [
    "ship-special-flame",
    "ship-special-ice",
    "ship-special-void",
    "ship-special-explosive"
  ];
  assert.deepEqual(
    skins.categories.ship.filter((skin) => skin.rarity === "mythic" && skin.id.startsWith("ship-special-")).map((skin) => skin.id),
    requiredIds
  );
  assert.match(app, /const SPECIAL_SHIP_ABILITIES = \{/);
  assert.match(app, /"ship-special-flame": \{ id: "flame", duration: 190, cost: 4/);
  assert.match(app, /"ship-special-ice": \{ id: "ice", duration: 120, cost: 0/);
  assert.match(app, /"ship-special-void": \{ id: "void", duration: 30, cost: 2/);
  assert.match(app, /"ship-special-explosive": \{ id: "explosive", duration: 200, cost: 1/);
  assert.match(app, /function selectedSpecialAbility\(\)/);
  assert.match(app, /function useSpecialAbility\(\)/);
  assert.match(app, /specialLifePenalty = specialAbility\?\.id === "flame" \? 1/);
  assert.match(app, /specialAbility\?\.id === "ice" \? 4/);
  assert.match(app, /game\.boss\.maxHealth \* 0\.75/);
  assert.match(app, /game\.boss\.maxHealth \* 0\.5/);
  assert.match(app, /game\.iceFrozenUntil = game\.elapsed \+ 50/);
  assert.match(app, /selectedSkins\.ship === "ship-special-ice" \? 3 : 0/);
  assert.match(app, /upgradeValue\("hull"\) <= 4/);
  assert.match(app, /game\.bossesDefeated < 2/);
  assert.match(app, /event\.code === "KeyH"/);
  assert.match(html, /id="special-ability-button"/);
});

test("mythic ship skills show ownership and only equip owned skins that meet hull requirements", () => {
  const optionsSource = app.slice(
    app.indexOf("function specialShipSkillOptions("),
    app.indexOf("\nfunction hasLastBreathEquipped(")
  );
  const ids = [
    "ship-special-flame",
    "ship-special-ice",
    "ship-special-void",
    "ship-special-explosive"
  ];
  const context = {
    SPECIAL_SHIP_ABILITIES: {
      "ship-special-flame": { id: "flame" },
      "ship-special-ice": { id: "ice" },
      "ship-special-void": { id: "void" },
      "ship-special-explosive": { id: "explosive" }
    },
    skinData: skins,
    account: {
      ownedSkins: ids,
      equippedSkins: { ship: "ship-special-ice" }
    },
    hasSkinAccess: (account, skinId) => account.ownedSkins.includes(skinId),
    upgradeValue: () => 5
  };
  runInNewContext(
    `${optionsSource}\nglobalThis.specialShipSkillOptions = specialShipSkillOptions;`,
    context
  );
  let options = context.specialShipSkillOptions();
  assert.deepEqual([...options].map((option) => option.skin.id), ids);
  assert.equal(options.every((option) => option.available && !option.hullLocked), true);
  assert.equal(options.find((option) => option.skin.id === "ship-special-ice").equipped, true);

  context.upgradeValue = () => 4;
  options = context.specialShipSkillOptions();
  assert.equal(options.find((option) => option.skin.id === "ship-special-ice").hullLocked, true);

  context.account.ownedSkins = [];
  options = context.specialShipSkillOptions();
  assert.equal(options.every((option) => !option.available), true);
  assert.match(html, /data-ship-skill-category="shield"/);
  assert.match(html, /data-ship-skill-category="shot"/);
  assert.match(app, /shipSkillNoShieldAbilities/);
  assert.match(app, /shipSkillNoShotAbilities/);

  const equipSource = app.slice(
    app.indexOf("function equipSpecialShipSkin("),
    app.indexOf("\nfunction equipLastBreath(")
  );
  let hullLevel = 5;
  const equipContext = {
    SPECIAL_SHIP_ABILITIES: context.SPECIAL_SHIP_ABILITIES,
    skinData: skins,
    account: {
      ownedSkins: ["ship-special-flame", "ship-special-ice"],
      equippedSkins: { ship: "ship-common" }
    },
    hasSkinAccess: (account, skinId) => account.ownedSkins.includes(skinId),
    upgradeValue: () => hullLevel,
    t: (key) => key,
    showToast: (message) => { equipContext.lastToast = message; },
    renderUpgrades() {},
    renderSkins() {}
  };
  equipContext.persistAccount = (nextAccount) => { equipContext.account = nextAccount; };
  runInNewContext(
    `${equipSource}\nglobalThis.equipSpecialShipSkin = equipSpecialShipSkin;`,
    equipContext
  );
  equipContext.equipSpecialShipSkin("ship-special-flame");
  assert.equal(equipContext.account.equippedSkins.ship, "ship-special-flame");
  hullLevel = 4;
  equipContext.equipSpecialShipSkin("ship-special-ice");
  assert.equal(equipContext.account.equippedSkins.ship, "ship-special-flame");
  assert.equal(equipContext.lastToast, "iceHullRequirement");
  hullLevel = 5;
  equipContext.equipSpecialShipSkin("ship-special-ice");
  assert.equal(equipContext.account.equippedSkins.ship, "ship-special-ice");
});

test("skin skill view shows ability effects without rarity cards and preserves separate categories", () => {
  const renderSource = app.slice(
    app.indexOf("function renderShipSkills("),
    app.indexOf("\nfunction equipSpecialShipSkin(")
  );
  const element = (tagName) => ({
    tagName,
    children: [],
    dataset: {},
    attributes: {},
    classList: {
      toggle() {},
      add() {}
    },
    setAttribute(name, value) { this.attributes[name] = value; },
    append(...children) { this.children.push(...children); },
    replaceChildren(...children) { this.children = children; }
  });
  const tabs = ["ship", "shield", "shot"].map((category) => ({
    id: `ship-skill-tab-${category}`,
    dataset: { shipSkillCategory: category },
    setAttribute() {}
  }));
  const list = element("div");
  const status = element("p");
  const section = element("section");
  const bySelector = {
    "#ship-skill-panel": section,
    "#ship-skill-list": list,
    "#ship-skill-status": status
  };
  const specialAbilities = {
    "ship-special-flame": { id: "flame", icon: "🔥" },
    "ship-special-ice": { id: "ice", icon: "❄️" },
    "ship-special-void": { id: "void", icon: "◉" },
    "ship-special-explosive": { id: "explosive", icon: "💥" }
  };
  const ownedIds = Object.keys(specialAbilities);
  const context = {
    account: {
      ownedSkins: ownedIds,
      equippedSkins: { ship: "ship-special-ice" },
      badges: { "last-warrior": true },
      shipSkills: {}
    },
    skinData: skins,
    SPECIAL_SHIP_ABILITIES: specialAbilities,
    LAST_BREATH_SKILL_ID: "last-breath",
    activeShipSkillCategory: "ship",
    selectedShipSkillSkin: "ship-special-ice",
    shipSkillOnlyView: false,
    $: (selector) => bySelector[selector],
    $$: (selector) => selector === "[data-ship-skill-category]" ? tabs : [],
    document: { createElement: element },
    t: (key) => key,
    localizedText: (value) => typeof value === "string" ? value : value["pt-BR"],
    eligibleShipSkillSkins: () => skins.categories.ship.filter((skin) =>
      ["epic", "legendary", "mythic"].includes(skin.rarity)),
    specialShipSkillOptions: () => Object.entries(specialAbilities).map(([id, ability]) => ({
      skin: skins.categories.ship.find((skin) => skin.id === id),
      ability,
      available: true,
      hullLocked: false,
      equipped: id === "ship-special-ice"
    }))
  };
  runInNewContext(
    `${renderSource}\nglobalThis.renderShipSkills = renderShipSkills;`,
    context
  );

  context.renderShipSkills();
  assert.equal(list.children.length, 5);
  assert.deepEqual([...list.children].map((card) => card.children[0].textContent), [
    "🔥 abilityFlame",
    "❄️ abilityIce",
    "◉ abilityVoid",
    "💥 abilityExplosive",
    "lastBreathTitle"
  ]);
  assert.equal(list.children.every((card) => card.children.length === 3), true);
  assert.equal(list.children[1].children[1].textContent, "shipSkillDescriptionIce");
  assert.equal(list.children[1].children[2].textContent, "shipSkillSpecialEquipped");
  assert.equal(list.children[4].children[1].textContent, "lastBreathDescription");
  assert.equal(list.children[4].children[2].textContent, "shipSkillEquip");

  context.activeShipSkillCategory = "shield";
  context.renderShipSkills();
  assert.equal(list.children.length, 1);
  assert.equal(list.children[0].textContent, "shipSkillNoShieldAbilities");
  assert.equal(status.textContent, "shipSkillCategoryHintShield");

  context.activeShipSkillCategory = "shot";
  context.renderShipSkills();
  assert.equal(list.children.length, 1);
  assert.equal(list.children[0].textContent, "shipSkillNoShotAbilities");
  assert.equal(status.textContent, "shipSkillCategoryHintShot");
});

test("quick menu exposes a game-sites card screen and Balanceamento returns to it", () => {
  assert.match(html, /data-screen="sites"/);
  assert.match(html, /id="screen-sites"/);
  assert.match(html, /data-open-game-site="SITES\/balanceamento-neon-01\/index\.html"/);
  assert.match(app, /SITES\/balanceamento-neon-01\/index\.html/);
  assert.match(app, /neonVoidBackToSites/);
  assert.match(app, /showScreen\("sites"\)/);

  assert.match(app, /target\.dataset\.openGameSite/);
});

test("Betelgeuse classic reformulation adapts the supplied palette and keeps the shop ID", async () => {
  const source = await readFile(
    new URL("../data/betelgeuse_classic_01.json", import.meta.url),
    "utf8"
  ).then(JSON.parse);
  const local = await readFile(
    new URL("../data/skins.json", import.meta.url),
    "utf8"
  ).then(JSON.parse);
  const svg = await readFile(
    new URL("../data/betelgeuse_classic_01.svg", import.meta.url),
    "utf8"
  );
  const skin = local.categories.ship.find((entry) => entry.id === "ship-betelgeuse");
  assert.equal(source.id, "betelgeuse_classic_01");
  assert.equal(source.name, "Supergigante Clássica");
  assert.equal(source.star.name, "Betelgeuse");
  assert.deepEqual(source.appearance.palette, {
    core: "#fff3b0",
    photosphere: "#f95716",
    limbAndCorona: "#7f1d1d"
  });
  assert.equal(skin.shape, "betelgeuse-orb");
  assert.equal(skin.color, source.appearance.palette.photosphere);
  assert.equal(skin.accentColor, source.appearance.palette.core);
  assert.equal(skin.appearance.physics.seed, source.appearance.physics.seed);
  assert.match(app, /shipSkin\.shape === "betelgeuse-orb"/);
  assert.match(style, /\.skin-visual\.skin-ship-betelgeuse/);
  assert.match(style, /betelgeuse_classic_01\.svg/);
  assert.match(svg, /data-star="Betelgeuse"/);
  assert.match(svg, /data-skin-id="betelgeuse_classic_01"/);
});

test("the plus-button skill view returns to skins while the Evolution tab returns home", () => {
  const source = app.slice(
    app.indexOf("function configureEvolutionView("),
    app.indexOf("\nfunction renderShipSkills(")
  );
  const panel = {
    classList: { toggle(name, enabled) { panel[name] = enabled; } }
  };
  const title = { textContent: "" };
  const back = { dataset: {} };
  const skillPanel = { setAttribute(name, value) { skillPanel[name] = value; } };
  const context = {
    $: (selector) => selector === ".evolution-panel"
      ? panel
      : selector === "#evolution-title" ? title
        : selector === "#evolution-back-button" ? back : skillPanel,
    t: (key) => key
  };
  runInNewContext(`${source}\nglobalThis.configureEvolutionView = configureEvolutionView;`, context);

  context.configureEvolutionView(true);
  assert.equal(panel["skills-only"], true);
  assert.equal(title.textContent, "shipSkillsTitle");
  assert.equal(back.dataset.screen, "skins");
  assert.equal(skillPanel["aria-labelledby"], "evolution-title");

  context.configureEvolutionView(false);
  assert.equal(panel["skills-only"], false);
  assert.equal(title.textContent, "evolution");
  assert.equal(back.dataset.screen, "home");
  assert.equal(skillPanel["aria-labelledby"], "ship-skills-title");
  assert.match(app, /target\.dataset\.configureShipSkill[\s\S]*shipSkillOnlyView = true/);
  assert.match(app, /target\.dataset\.screen === "evolution"\) shipSkillOnlyView = false/);
  assert.match(app, /activeSkinCategory === "ship" && owned &&/);
});

test("Balanceamento Neon 01 uses the ten-level table for bosses and kamikazes", async () => {
  const balanceSource = app.slice(
    app.indexOf("const BALANCE_NEON_01"),
    app.indexOf("\nconst BACKUP_ITERATIONS")
  );
  const context = {
    account: { upgrades: { damage: 6, hull: 6, shield: 6 } },
    MAX_UPGRADE_LEVEL: 10
  };
  runInNewContext(
    `${balanceSource}\nglobalThis.BALANCE_NEON_01 = BALANCE_NEON_01;`,
    context
  );
  assert.deepEqual(
    Object.values(context.BALANCE_NEON_01).map((entry) => entry.bossHealth),
    [150, 155, 170, 170, 170, 175, 180, 190, 240, 340]
  );
  assert.deepEqual(
    Object.values(context.BALANCE_NEON_01).map((entry) => entry.kamikazeExtra),
    [0, 0, 0, 0, 0, 1, 1.7, 2.4, 4.4, 6]
  );
  assert.deepEqual(
    Object.values(context.BALANCE_NEON_01).map((entry) => entry.homingCount),
    [0, 0, 0, 0, 0, 1, 2, 3, 4, 5]
  );
  assert.deepEqual(
    Object.values(context.BALANCE_NEON_01).map((entry) => entry.homingCycle),
    [1, 1, 1, 1, 1, 1, 3, 4, 5, 6]
  );

  const subsite = await readFile(
    new URL("../SITES/balanceamento-neon-01/index.html", import.meta.url),
    "utf8"
  );
  assert.match(subsite, /Balanceamento Neon 01/);
  assert.match(subsite, /Versão <strong>1\.1\.7\.6<\/strong>/);
  assert.match(subsite, /menor nível entre dano, casco e escudo/);
  assert.match(app, /function balanceNeon01Level\(\)/);
  assert.match(app, /homingRate/);
  assert.match(app, /GAME_VERSION_AFTER_PATCH = "1\.1\.7\.6"/);
});

test("equipped ship abilities and Last Breath are marked on their skin cards", () => {
  const source = app.slice(
    app.indexOf("function hasLastBreathEquipped("),
    app.indexOf("\nfunction configureEvolutionView(")
  );
  const context = {
    account: {
      badges: { "last-warrior": true },
      shipSkills: { "ship-epic-test": "last-breath" }
    },
    activeSkinCategory: "ship",
    selectedSkins: { ship: "ship-special-flame" },
    SPECIAL_SHIP_ABILITIES: { "ship-special-flame": { id: "flame" } },
    LAST_BREATH_SKILL_ID: "last-breath"
  };
  runInNewContext(
    `${source}\nglobalThis.hasEquippedShipSkill = hasEquippedShipSkill;`,
    context
  );
  assert.equal(context.hasEquippedShipSkill("ship-special-flame"), true);
  assert.equal(context.hasEquippedShipSkill("ship-epic-test"), true);
  context.activeSkinCategory = "shield";
  assert.equal(context.hasEquippedShipSkill("ship-special-flame"), false);
});

test("master access stays server-side and old admin settings links are removed", () => {
  assert.match(app, /\/api\/master\/verify-code/);
  assert.match(html, /id="game-site-frame"/);
  assert.doesNotMatch(html, /id="open-admin-request-site"/);
  assert.doesNotMatch(html, /id="open-master-panel"/);
  assert.match(masterSite, /id="master-password"/);
  assert.match(adminRequestSite, /id="request-form"/);
  assert.match(adminRequestScript, /api\/admin\/requests/);
  assert.match(worker, /url\.pathname === "\/api\/admin\/requests" \|\| url\.pathname === "\/api\/adm\/requests"/);
  assert.match(wrangler, /127\.0\.0\.1:8765/);
  assert.match(wrangler, /localhost:5500/);
  assert.match(html, /settings-version[\s\S]*1\.1\.7/);
  assert.match(app, /openGameSite\("SITES\/master\.html"\)/);
  assert.match(masterSite, /ACCOUNT_SPECIAL_CODE/);
  assert.match(masterSite, /MASTER_PASSWORD/);
  assert.match(masterSite, /Senha mestre/);
  assert.match(html, /id="adm-quick-button"/);
  assert.match(html, /id="screen-adm"/);
  assert.match(app, /\/api\/adm\/activate/);
  assert.match(worker, /url\.pathname === "\/api\/adm\/activate"/);
  assert.match(worker, /ADM_ACTIVATION_CODE/);
  assert.match(html, /id="username-change-form"/);
  assert.match(worker, /30 \* 24 \* 60 \* 60 \* 1000/);
});

test("ADM accounts receive the full admin panel while retaining bounded ADM gifts", () => {
  assert.match(worker, /admEnabled: profile\.admEnabled === true/);
  assert.match(worker, /O limite de 10 Passes do modo ADM foi atingido/);
  assert.match(worker, /body\.type === "coins" \? 10_000 : 1_000/);
  assert.match(worker, /state\.coins = ADM_BALANCE/);
  assert.match(worker, /state\.diamonds = ADM_BALANCE/);
  assert.match(app, /admEnabled: profile\.admEnabled === true/);
  assert.match(app, /account\.admEnabled \? \(type === "diamonds" \? 1_000 : 10_000\)/);
  assert.match(app, /admPassGiftCount >= 10/);
  assert.match(worker, /async function masterLogin/);
  assert.match(worker, /function adminRoleForProfile\(profile\)[\s\S]*if \(profile\?\.admEnabled === true\) return "permanent"/);
  assert.match(worker, /ACCOUNT_SPECIAL_CODE/);
  assert.match(worker, /adminApprovedAt \+ 7 \* 24 \* 60 \* 60 \* 1000/);
  assert.match(worker, /recipients\.size > 5/);
  assert.match(worker, /now - 24 \* 60 \* 60 \* 1000/);
  assert.match(app, /LOCAL_MIGRATION_GRACE_MS = 3 \* 24 \* 60 \* 60 \* 1000/);
});

test("ADM unlocks all cataloged cosmetics and both admin panels can gift skins, frames, badges, and name colors", () => {
  const giftCatalogSource = app.slice(
    app.indexOf("function populateAdminGiftCatalogs()"),
    app.indexOf("\nfunction updateAdminGiftFields()")
  );
  assert.match(giftCatalogSource, /^function populateAdminGiftCatalogs\(\) \{\s*populateAdminGiftSkins\(\);/);
  assert.match(app, /if \(normalized\.adminMode\) \{/);
  assert.match(app, /normalized\.coins = ADM_BALANCE/);
  assert.match(app, /normalized\.diamonds = ADM_BALANCE/);
  assert.match(app, /normalized\.ownedSkins = \[\.\.\.new Set\(\[\s*\.\.\.normalized\.ownedSkins,\s*\.\.\.\(skinData \? skinCategories\.flatMap\(\(category\) => skinData\.categories\[category\]\.map\(\(skin\) => skin\.id\)\)/);
  assert.match(app, /normalized\.ownedProfileFrames = \[\.\.\.new Set/);
  assert.match(app, /profileFrameData\.frames\s+\.filter\(\(frame\) => !isVersion12ProfileFrame\(frame\.id\) \|\| isVersion12BannerAvailable\(\)\)\s+\.forEach\(\(frame\) => ownedProfileFrames\.add\(frame\.id\)\)/);
  assert.match(app, /normalized\.badges = \{/);
  assert.match(html, /<option value="skin" data-i18n="skinGift">/);
  assert.match(html, /<option value="profile-frame" data-i18n="profileFrameGift">/);
  assert.match(html, /<option value="name-color" data-i18n="nameColorGift">/);
  assert.match(html, /name="frameId"/);
  assert.match(html, /name="badgeId"/);
  assert.match(html, /name="color"/);
  assert.match(masterSite, /id="master-gift-skin"/);
  assert.match(masterSite, /id="master-gift-frame"/);
  assert.match(masterSite, /<option value="badge">Emblema<\/option>/);
  assert.match(masterSite, /<option value="name-color">Cor do nome<\/option>/);
  assert.match(masterAdminScript, /loadGiftCatalogs/);
  assert.match(masterAdminScript, /"name-color": \{ color: String\(data\.get\("color"\)\) \}/);
  assert.match(worker, /type === "profile-frame"/);
  assert.match(worker, /type === "badge"/);
  assert.match(worker, /type === "name-color" && PUBLIC_NAME_COLORS\.has\(color\)/);
  for (const frame of profileFrames.frames) {
    assert.ok(worker.includes(`"${frame.id}"`), `Worker accepts cataloged profile frame ${frame.id}`);
  }
  assert.match(worker, /fallbackCoins: 100/);
});

test("mobile game data loading retries transient failures and reports the failing resource", async () => {
  const start = app.indexOf("async function fetchGameData(");
  const source = app.slice(start, app.indexOf("\nasync function initialize()", start));
  let requests = 0;
  const context = {
    fetch: async () => {
      requests += 1;
      if (requests === 1) throw new Error("temporary network failure");
      return { ok: true, json: async () => ({ loaded: true }) };
    },
    setTimeout: (callback) => callback(),
    console: { error() {} }
  };
  runInNewContext(`${source}\nglobalThis.fetchGameData = fetchGameData;`, context);

  const data = await context.fetchGameData("data/profile-frames.json");
  assert.deepEqual({ ...data }, { loaded: true });
  assert.equal(requests, 2);
});

test("transient mobile authentication failures preserve the refreshable account session", async () => {
  const start = app.indexOf("async function refreshCloudSession(");
  const source = app.slice(start, app.indexOf("\nasync function cloudRequest(", start));
  let cleared = false;
  const context = {
    cloudSession: { refreshToken: "refresh-token" },
    API_BASE_URL: "https://accounts.example.test",
    t: () => "Account service unavailable.",
    fetch: async () => ({ ok: false, status: 503, json: async () => ({ error: "Try again." }) }),
    clearCloudSession: () => { cleared = true; },
    saveCloudSession() {}
  };
  runInNewContext(`${source}\nglobalThis.refreshCloudSession = refreshCloudSession;`, context);

  await assert.rejects(() => context.refreshCloudSession(), /Try again\./);
  assert.equal(cleared, false);
  assert.equal(context.cloudSession.refreshToken, "refresh-token");
});

test("admin-gifted gold name colors display publicly only after the gift is claimed", () => {
  const start = worker.indexOf("function publicNameColor(");
  const publicNameColorSource = worker.slice(start, worker.indexOf("\nfunction publicProfile(", start));
  const context = { PUBLIC_NAME_COLORS: new Set(["gray", "gold"]) };
  runInNewContext(`${publicNameColorSource}\nglobalThis.publicNameColor = publicNameColor;`, context);
  assert.equal(context.publicNameColor({
    nameColor: "gold",
    state: { inbox: { rewards: [{ source: "admin", type: "name-color", color: "gold", claimed: true }] } }
  }), "gold");
  assert.equal(context.publicNameColor({
    nameColor: "gold",
    state: { inbox: { rewards: [{ source: "admin", type: "name-color", color: "gold", claimed: false }] } }
  }), "gray");
});

test("admin gifts unlock cataloged profile frames, badges, and name colors when claimed", () => {
  const claimSource = app.slice(
    app.indexOf("function claimInboxReward("),
    app.indexOf("\nfunction openGameSite(", app.indexOf("function claimInboxReward("))
  );
  const rewards = [
    { id: "frame-gift", type: "profile-frame", frameId: "sol_e_terra", source: "admin", claimed: false },
    { id: "feliz-navidad-2026", type: "profile-frame", frameId: "feliz-navidad-2026", source: "holiday-gift", claimed: false },
    { id: "badge-gift", type: "badge", badgeId: "badge-one", source: "admin", claimed: false },
    { id: "color-gift", type: "name-color", color: "gold", source: "admin", claimed: false }
  ];
  const context = {
    CHRISTMAS_VIDEO_FRAME_ID: "feliz-navidad-2026",
    CHRISTMAS_VIDEO_FRAME_START_AT: 0,
    account: {
      ownedSkins: [],
      ownedProfileFrames: ["default_cyan"],
      ownedNameColors: ["gray"],
      badges: {},
      inbox: { rewards }
    },
    profileFrameData: { frames: [{ id: "sol_e_terra" }, { id: "feliz-navidad-2026" }] },
    badgeData: { badges: [{ id: "badge-one" }] },
    NAME_COLORS: { gold: {} },
    skinCategories: ["ship", "shield", "shot"],
    skinData: { categories: { ship: [], shield: [], shot: [] } },
    recordBadge(nextAccount, badgeId) {
      return { ...nextAccount, badges: { ...nextAccount.badges, [badgeId]: Date.now() } };
    },
    persistAccount(nextAccount) {
      context.account = nextAccount;
    },
    showToast() {},
    t: (key) => key
  };
  runInNewContext(`${claimSource}\nglobalThis.claimInboxReward = claimInboxReward;`, context);
  for (const reward of rewards) context.claimInboxReward(reward.id);
  assert.ok(context.account.ownedProfileFrames.includes("sol_e_terra"));
  assert.ok(context.account.ownedProfileFrames.includes("feliz-navidad-2026"));
  assert.ok(context.account.badges["badge-one"]);
  assert.ok(context.account.ownedNameColors.includes("gold"));
  assert.ok(context.account.inbox.rewards.every((reward) => reward.claimed));
});

test("the Christmas video frame reward is delivered once from December 24 and stays claimable", () => {
  const helperStart = app.indexOf("function trimInboxRewards(");
  const helperEnd = app.indexOf("\nconst VAULT_ITEM_TYPES", helperStart);
  const startAt = Date.parse("2026-12-24T00:00:00-03:00");
  const context = {
    CHRISTMAS_VIDEO_FRAME_ID: "feliz-navidad-2026",
    CHRISTMAS_VIDEO_FRAME_START_AT: startAt
  };
  runInNewContext(
    `${app.slice(helperStart, helperEnd)}\n` +
      "globalThis.ensureChristmasVideoFrameReward = ensureChristmasVideoFrameReward;",
    context
  );
  assert.equal(context.ensureChristmasVideoFrameReward([], [], startAt - 1).length, 0);
  const gift = context.ensureChristmasVideoFrameReward([], [], startAt);
  assert.equal(gift.length, 1);
  assert.equal(gift[0].type, "profile-frame");
  assert.equal(gift[0].source, "holiday-gift");
  assert.equal(context.ensureChristmasVideoFrameReward(gift, [], startAt).length, 1);
  assert.equal(context.ensureChristmasVideoFrameReward([], ["feliz-navidad-2026"], startAt).length, 0);
  assert.match(app, /\["coins", "diamonds", "skin", "profile-frame"\]/);
  assert.match(app, /"promo-code", "admin", "friend-gift", "neon-store", "holiday-gift"/);
  assert.match(app, /"data\/profile-frames\.json\?v=2"/);
  assert.equal(profileFrames.frames.find((frame) => frame.id === "feliz-navidad-2026")?.videoSrc,
    "./VIDEOS/FelizNavidad.mp4");
});

test("profile frame videos are paused and removed when their profile closes", () => {
  const start = app.indexOf("function removeProfileFrameVideo(");
  const end = app.indexOf("\nfunction applyProfileFrame(", start);
  let paused = false;
  let removed = false;
  let videoClassRemoved = false;
  const video = {
    classList: { contains: (name) => name === "profile-frame-video" },
    pause() { paused = true; },
    remove() { removed = true; }
  };
  const element = {
    children: [video],
    classList: { remove: (name) => { videoClassRemoved = name === "frame-video"; } }
  };
  const context = { element };
  runInNewContext(
    `${app.slice(start, end)}\nremoveProfileFrameVideo(element);`,
    context
  );
  assert.equal(paused, true);
  assert.equal(removed, true);
  assert.equal(videoClassRemoved, true);
});

test("clearing inbox messages preserves unread messages and every reward", () => {
  const start = app.indexOf("function clearReadInboxMessages()");
  const end = app.indexOf("\nfunction renderDiamondPackages()", start);
  const savedRewards = [{ id: "reward", type: "profile-frame", claimed: false }];
  const context = {
    account: {
      inbox: {
        messages: [
          { id: "read-one", read: true },
          { id: "unread", read: false },
          { id: "read-two", read: true }
        ],
        rewards: savedRewards
      }
    },
    language: "pt-BR",
    window: { confirm: () => true },
    t: (key) => key,
    showToast() {},
    persistAccount(nextAccount) {
      context.account = nextAccount;
    }
  };
  runInNewContext(
    `${app.slice(start, end)}\nglobalThis.clearReadInboxMessages = clearReadInboxMessages;`,
    context
  );
  context.clearReadInboxMessages();
  assert.deepEqual(context.account.inbox.messages.map(({ id }) => id), ["unread"]);
  assert.deepEqual(context.account.inbox.rewards, savedRewards);
});

test("clearing a read friend-pass notice does not remove the gifted pass", () => {
  const start = worker.indexOf("function mergeFriendGiftState(");
  const end = worker.indexOf("\nasync function saveCurrentUser(", start);
  const context = {};
  runInNewContext(
    `${worker.slice(start, end)}\nglobalThis.mergeFriendGiftState = mergeFriendGiftState;`,
    context
  );
  const merged = context.mergeFriendGiftState(
    {
      battlePass: { premium: true },
      inbox: { messages: [{ id: "pass-gift", source: "friend-pass-gift", read: true }] }
    },
    {
      battlePass: { premium: false },
      inbox: { messages: [], rewards: [{ id: "unclaimed", claimed: false }] }
    }
  );
  assert.equal(merged.battlePass.premium, true);
  assert.deepEqual([...merged.inbox.messages], []);
  assert.equal(merged.inbox.rewards[0].id, "unclaimed");
});

test("the December maintenance screen blocks ADM too and the home menu has Christmas styling", () => {
  const scheduleSource = app.slice(
    app.indexOf("const SCHEDULED_UPDATE_START_AT"),
    app.indexOf("const GAME_VERSION_BEFORE_PATCH")
  );
  const activeSource = app.slice(
    app.indexOf("function isScheduledUpdateActive("),
    app.indexOf("function updateScheduledUpdateCountdown(")
  );
  const context = {};
  runInNewContext(`${scheduleSource}\n${activeSource}\nglobalThis.schedule = { SCHEDULED_UPDATE_START_AT, SCHEDULED_UPDATE_END_AT, isScheduledUpdateActive };`, context);
  const { SCHEDULED_UPDATE_START_AT, SCHEDULED_UPDATE_END_AT, isScheduledUpdateActive } = context.schedule;
  assert.equal(SCHEDULED_UPDATE_START_AT, Date.parse("2026-11-30T23:00:00-03:00"));
  assert.equal(SCHEDULED_UPDATE_END_AT, Date.parse("2026-12-01T02:00:00-03:00"));
  assert.equal(isScheduledUpdateActive(SCHEDULED_UPDATE_START_AT - 1), false);
  assert.equal(isScheduledUpdateActive(SCHEDULED_UPDATE_START_AT), true);
  assert.equal(isScheduledUpdateActive(SCHEDULED_UPDATE_END_AT - 1), true);
  assert.equal(isScheduledUpdateActive(SCHEDULED_UPDATE_END_AT), false);
  assert.match(app, /if \(isScheduledUpdateActive\(\)\) return;/);
  assert.match(app, /document\.addEventListener\("keydown", \(event\) => \{\s*if \(isScheduledUpdateActive\(\)\) return;/);
  assert.match(html, /id="scheduled-update-dialog"/);
  assert.match(style, /\.scheduled-update-dialog::backdrop/);
  assert.match(style, /\.main-menu > \.neon-button::before/);
});

test("the holiday inbox card updates from its announcement to the 1.1 release", () => {
  const source = app.slice(
    app.indexOf("function updatePatchAnnouncement("),
    app.indexOf("function updateReleaseUi(")
  );
  const context = {
    GAME_PATCH_RELEASE_AT: Date.parse("2026-12-01T00:00:00-03:00"),
    translations: {
      "pt-BR": {
        patchMessageUpcomingTitle: "Chegando",
        patchMessageUpcomingBody: "Em breve",
        patchMessageReleasedTitle: "Disponível",
        patchMessageReleasedBody: "Chegou",
        diamondTokenMessageTitle: "Nova ficha de diamantes",
        diamondTokenMessageBody: "Colete para receber 10 diamantes."
      },
      en: {
        patchMessageUpcomingTitle: "Coming",
        patchMessageUpcomingBody: "Soon",
        patchMessageReleasedTitle: "Available",
        patchMessageReleasedBody: "Here",
        diamondTokenMessageTitle: "New diamond token",
        diamondTokenMessageBody: "Collect it for 10 diamonds."
      }
    }
  };
  runInNewContext(`${source}\nglobalThis.updatePatchAnnouncement = updatePatchAnnouncement;`, context);
  const announcedAt = Date.parse("2026-11-27T12:00:00-03:00");
  const upcoming = context.updatePatchAnnouncement([], announcedAt);
  assert.equal(upcoming.length, 1);
  assert.equal(upcoming[0].title["pt-BR"], "Chegando");
  assert.equal(upcoming[0].read, false);

  const released = context.updatePatchAnnouncement(
    [{ ...upcoming[0], read: true }],
    Date.parse("2026-12-01T00:00:00-03:00")
  );
  assert.equal(released.length, 2);
  assert.equal(released[0].title["pt-BR"], "Disponível");
  assert.equal(released[0].title.en, "Available");
  assert.equal(released[0].read, true);
  assert.equal(released[0].createdAt, announcedAt);
  assert.equal(released[1].id, "diamond-token-update-1-1-7");
  assert.equal(released[1].title["pt-BR"], "Nova ficha de diamantes");
  assert.equal(released[1].title.en, "New diamond token");
  assert.equal(released[1].read, false);
  assert.equal(context.updatePatchAnnouncement(released, Date.parse("2026-12-03T00:00:00-03:00")).length, 2);
  assert.match(app, /const GAME_VERSION_AFTER_PATCH = "1\.1\.7\.6"/);
  assert.match(html, /id="game-version">1\.1\.7\.6/);
  assert.match(app, /version\.textContent = released \? GAME_VERSION_AFTER_PATCH : GAME_VERSION_BEFORE_PATCH/);
  assert.match(app, /christmas-update-message/);
  assert.match(html, /data-i18n="releaseNotesDiamondToken"/);
});

test("diamond token rolls every five seconds only in casual and ranked matches", () => {
  const source = app.slice(
    app.indexOf("function scheduleDiamondTokenDrop("),
    app.indexOf("\nfunction collectDiamondToken(", app.indexOf("function scheduleDiamondTokenDrop("))
  );
  const randomValues = [0.09, 0.5];
  const context = {
    DIAMOND_TOKEN_INTERVAL_SECONDS: 5,
    DIAMOND_TOKEN_DROP_CHANCE: 0.1,
    game: { eventId: null, trainingMode: false, diamondTokenElapsed: 0, powerUps: [] },
    canvas: { width: 360 },
    Math: { random: () => randomValues.shift() }
  };
  runInNewContext(`${source}\nglobalThis.scheduleDiamondTokenDrop = scheduleDiamondTokenDrop;`, context);
  context.scheduleDiamondTokenDrop(4.99);
  assert.equal(context.game.powerUps.length, 0);
  context.scheduleDiamondTokenDrop(0.01);
  assert.equal(context.game.powerUps.length, 1);
  assert.equal(context.game.powerUps[0].type, "diamond-token");
  assert.equal(context.game.powerUps[0].x, 180);
  assert.equal(context.game.diamondTokenElapsed, 0);
  randomValues.push(0.5);
  context.scheduleDiamondTokenDrop(5);
  assert.equal(context.game.powerUps.length, 1);
  context.game.eventId = "event";
  context.scheduleDiamondTokenDrop(5);
  assert.equal(context.game.powerUps.length, 1);
  context.game.eventId = null;
  context.game.trainingMode = true;
  context.scheduleDiamondTokenDrop(5);
  assert.equal(context.game.powerUps.length, 1);
});

test("collecting a diamond token credits ten diamonds to the account", () => {
  const source = app.slice(
    app.indexOf("function collectDiamondToken("),
    app.indexOf("\nfunction updateGame(", app.indexOf("function collectDiamondToken("))
  );
  const notices = [];
  const context = {
    DIAMOND_TOKEN_REWARD: 10,
    MAX_CURRENCY_BALANCE: 10_000_000_000,
    game: { elapsed: 2 },
    account: { id: "player", diamonds: 30 },
    persistAccount(updated) { context.account = updated; },
    showToast: (message) => notices.push(message),
    t: () => "Token collected: +{amount} diamonds!"
  };
  runInNewContext(`${source}\nglobalThis.collectDiamondToken = collectDiamondToken;`, context);
  assert.equal(context.collectDiamondToken({}), true);
  assert.equal(context.account.diamonds, 40);
  assert.equal(notices[0], "Token collected: +10 diamonds!");
  context.account.diamonds = context.MAX_CURRENCY_BALANCE;
  assert.equal(context.collectDiamondToken({}), true);
  assert.equal(context.account.diamonds, context.MAX_CURRENCY_BALANCE);
});

test("pass tokens stay unavailable before December 1 and pass drops do not open automatically", () => {
  const source = app.slice(
    app.indexOf("function collectBattlePassToken()"),
    app.indexOf("function collectFrostEventToken()")
  );
  const releaseAt = Date.parse("2026-12-01T00:00:00-03:00");
  const notices = [];
  let promptOpened = false;
  const context = {
    Date: { now: () => releaseAt + 1000 },
    battlePassData: { visibleFrom: releaseAt, levels: [{}, {}], levelRequirements: [5, 5] },
    account: {
      battlePass: { level: 1, tokens: 4, premium: false },
      vaultItems: []
    },
    t: (key) => key,
    showToast: (message) => notices.push(message),
    requestAnimationFrame: () => {},
    $: () => ({ classList: { add: () => {} } }),
    promptVaultAcquisition: () => { promptOpened = true; },
    findAddedVaultItem: (previous, next) => next.length > previous.length
      ? { item: next[next.length - 1] }
      : null,
    applyBattlePassRewardsToLevel: (next) => ({
      ...next,
      vaultItems: [{ id: "pass-drop", type: "pass-drop", quantity: 1 }]
    }),
    persistAccount: (next) => { context.account = next; }
  };
  runInNewContext(`${source}\nglobalThis.canCollectPassTokens = canCollectPassTokens;\nglobalThis.collectBattlePassToken = collectBattlePassToken;`, context);
  assert.equal(context.canCollectPassTokens(releaseAt - 1), false);
  assert.equal(context.canCollectPassTokens(releaseAt), true);
  const collected = context.collectBattlePassToken();
  assert.equal(collected, true, notices.join(" | "));
  assert.equal(context.account.battlePass.level, 2);
  assert.equal(promptOpened, false);
  assert.deepEqual(notices, ["battlePassLevelUp"]);
});

test("event cards show their date range and accumulation badges use rarity-colored progress", () => {
  const renderEvents = app.slice(app.indexOf("function renderEvents()"), app.indexOf("function updateEventCountdown()"));
  const badgesRenderer = app.slice(app.indexOf("function renderBadges()"), app.indexOf("function populateAdminGiftSkins()"));
  const solarNeon = events.events.find((event) => event.id === "solar-neon-2027");
  assert.match(renderEvents, /const startsAt = timestamp\(event\.startsAt\)/);
  assert.match(renderEvents, /const endsAt = timestamp\(event\.endsAt\)/);
  assert.match(renderEvents, /eventDateRange/);
  assert.equal(solarNeon.cardGalaxy.metadata.id, "M31-ANDROMEDA");
  assert.equal(solarNeon.bossScoreBonus, 25000);
  assert.deepEqual(
    solarNeon.milestoneRewards.map(({ skinId }) => skinId),
    ["ship-via", "shield-lactea", "ship-popstar-white"]
  );
  assert.match(app, /awardScore\(eventBoss\.bossScoreBonus\)/);
  assert.match(renderEvents, /event\.id === "solar-neon-2027" && event\.cardGalaxy/);
  assert.match(renderEvents, /drawEventGalaxy\(canvas, event\.cardGalaxy\)/);
  assert.match(renderEvents, /button\.dataset\.eventId = event\.id/);
  assert.match(style, /\.event-list-card\.solar-neon-event-card/);
  assert.match(badgesRenderer, /ACCUMULATION_BADGE_TARGETS/);
  assert.match(badgesRenderer, /document\.createElement\("progress"\)/);
  assert.match(style, /\.badge-progress[\s\S]*var\(--badge-color\)/);
});

test("the year-end pack is time-limited, costs 1,000 diamonds, and has the requested skins", () => {
  const pack = store.yearEndPack;
  assert.equal(pack.priceDiamonds, 1000);
  assert.equal(Date.parse(pack.startsAt), Date.parse("2026-12-01T00:00:00-03:00"));
  assert.equal(Date.parse(pack.endsAt), Date.parse("2027-01-01T00:00:00-03:00"));
  assert.deepEqual(pack.items.map(({ category, skinId }) => [category, skinId]), [
    ["ship", "ship-year-end-2027"],
    ["shield", "shield-new-era"],
    ["shot", "shot-fireworks"]
  ]);
  assert.ok(pack.items.every(({ category, skinId }) =>
    skins.categories[category].some((skin) => skin.id === skinId)));
  assert.ok(skins.categories.ship.some((skin) => skin.id === "ship-christmas-diamond" && skin.rarity === "common"));
  assert.match(app, /function yearEndPackIsActive\(/);
  assert.match(app, /function purchaseYearEndPack\(/);
  assert.match(app, /data-inscription=/);
  assert.match(html, /id="year-end-pack-purchase-dialog"/);
});

test("seasonal skin definitions validate and the Christmas Luck Drop skin waits until December 1", () => {
  const validationSource = app.slice(
    app.indexOf("function validateSkinData("),
    app.indexOf("function validateBattlePassData(")
  );
  const validationContext = { skinCategories: ["ship", "shield", "shot"] };
  runInNewContext(`${validationSource}\nglobalThis.validateSkinData = validateSkinData;`, validationContext);
  validationContext.validateSkinData(skins);

  const eligibilitySource = app.slice(
    app.indexOf("function getLuckDropEligibleSkins("),
    app.indexOf("function getPassAndEventSkinIds(")
  );
  const releaseAt = Date.parse("2026-12-01T00:00:00-03:00");
  let now = releaseAt - 1;
  const eligibilityContext = {
    skinData: skins,
    skinCategories: ["ship", "shield", "shot"],
    ownedSkins: new Set(),
    storeData: store,
    getPassAndEventSkinIds: () => new Set(),
    Date: { now: () => now },
    timestamp: (value) => Date.parse(value)
  };
  runInNewContext(`${eligibilitySource}\nglobalThis.getLuckDropEligibleSkins = getLuckDropEligibleSkins;`, eligibilityContext);
  assert.equal(eligibilityContext.getLuckDropEligibleSkins("common")
    .some((skin) => skin.id === "ship-christmas-diamond"), false);
  now = releaseAt;
  assert.equal(eligibilityContext.getLuckDropEligibleSkins("common")
    .some((skin) => skin.id === "ship-christmas-diamond"), true);
});

test("bosses rotate through distinct attacks and stay below the health cap", () => {
  const catalogStart = app.indexOf("const BOSS_TYPES =");
  const catalogEnd = app.indexOf("\nconst KAMIKAZE_SPAWN_CHANCE", catalogStart);
  const bossContext = {};
  runInNewContext(
    `${app.slice(catalogStart, catalogEnd)}\nglobalThis.BOSS_TYPES = BOSS_TYPES;`,
    bossContext
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(bossContext.BOSS_TYPES.map(({ id, health, attack }) => ({ id, health, attack })))),
    [
      { id: "hexagon", health: 150, attack: "spread" },
      { id: "solar", health: 210, attack: "aimed" },
      { id: "prism", health: 280, attack: "fan" },
      { id: "void", health: 380, attack: "radial" },
      { id: "demolition", health: 220, attack: "explosive" }
    ]
  );
  assert.match(app, /const bossType = chooseBossType\(\)/);
  assert.match(app, /weight: 3, nameKey: "bossNameDemolition"/);
  assert.match(app, /bossType\.id === "hexagon" \? holidayEvent : null/);

  const attackSource = app.slice(
    app.indexOf("function updateBoss("),
    app.indexOf("\nfunction updateGameParticles(", app.indexOf("function updateBoss("))
  );
  for (const [attack, expectedCount, expectedShape, expectedSpeed] of [
    ["spread", 3, "orb", 185], ["aimed", 3, "orb", 220], ["fan", 4, "diamond", 165],
    ["radial", 4, "square", 145], ["explosive", 3, "explosive", 175]
  ]) {
    const attackContext = {
      game: {
        boss: {
          id: "test", phase: "vulnerable", eventBoss: null, shotElapsed: 0,
          attackInterval: 0.1, attack, color: "#fff", x: 180, y: 88, guards: []
        },
        iceFrozenUntil: 0, elapsed: 0, player: { x: 180, y: 500 }, enemyBullets: []
      },
      BOSS_TELEGRAPH_SECONDS: 0.45,
      BOSS_PROJECTILE_SPEED_MULTIPLIER: 1.25,
      balanceNeon01Config: () => ({
        bossExtraDamage: 0,
        homingCount: 0,
        homingCycle: 1
      }),
      renderBossHud() {}, createBossGuardians() {}
    };
    runInNewContext(`${attackSource}\nglobalThis.updateBoss = updateBoss;`, attackContext);
    attackContext.updateBoss(0.1);
    assert.equal(attackContext.game.boss.telegraph.remaining, 0.45);
    assert.equal(attackContext.game.enemyBullets.length, 0);
    attackContext.updateBoss(0.45);
    assert.equal(attackContext.game.enemyBullets.length, expectedCount);
    assert.equal(attackContext.game.enemyBullets.every(({ shape }) => shape === expectedShape), true);
    assert.equal(attackContext.game.enemyBullets.every(({ damage, shieldDamage }) =>
      damage === 3 && shieldDamage === 2), true);
    assert.equal(Math.hypot(
      attackContext.game.enemyBullets[0].vx,
      attackContext.game.enemyBullets[0].vy
    ), expectedSpeed * 1.25);
  }
  const timingSource = app.slice(
    app.indexOf("function nextBossSpawnAt("),
    app.indexOf("\nfunction finishBoss(", app.indexOf("function nextBossSpawnAt("))
  );
  const timingContext = { BOSS_INTERVAL_SECONDS: 70 };
  runInNewContext(`${timingSource}\nglobalThis.nextBossSpawnAt = nextBossSpawnAt;`, timingContext);
  assert.equal(timingContext.nextBossSpawnAt(100), 170);
  assert.match(app, /const BOSS_INTERVAL_SECONDS = 70/);
});

test("boss modifiers offer sixteen choices, pause for fifteen seconds, and bosses take 50% less damage", () => {
  const catalogStart = app.indexOf("const BOSS_TYPES =");
  const catalogEnd = app.indexOf("\nconst KAMIKAZE_SPAWN_CHANCE", catalogStart);
  const catalogs = {};
  runInNewContext(
    `${app.slice(catalogStart, catalogEnd)}\nglobalThis.RUN_MODIFIERS = RUN_MODIFIERS; globalThis.ARENA_EVENT_TYPES = ARENA_EVENT_TYPES;`,
    catalogs
  );
  assert.equal(catalogs.RUN_MODIFIERS.length, 16);
  assert.equal(catalogs.ARENA_EVENT_TYPES.length, 9);
  assert.deepEqual(
    JSON.parse(JSON.stringify(catalogs.ARENA_EVENT_TYPES.slice(2))),
    ["minefield", "laser-sweep", "gravity-well", "supply-drop", "enemy-rush", "combo-surge", "plasma-rain"]
  );
  assert.match(app, /modifierOfferDeadline = Date\.now\(\) \+ MODIFIER_SELECTION_SECONDS \* 1000/);
  assert.match(app, /options\.slice\(0, 3\)/);
  assert.match(app, /game\.running = false;\s*game\.overlayMode = "modifier"/);

  const helperStart = app.indexOf("function modifierLevel(");
  const helperEnd = app.indexOf("\nfunction scoreForEnemyKill(", helperStart);
  const combatContext = {
    BOSS_TYPES: [
      { id: "hexagon", health: 150 }, { id: "solar", health: 210 },
      { id: "prism", health: 280 }, { id: "void", health: 380 },
      { id: "demolition", health: 220, weight: 3 }
    ],
    BOSS_DAMAGE_REDUCTION: 0.5,
    COMBO_TIMEOUT_SECONDS: 3,
    game: {
      activeModifiers: [],
      activeArenaEvent: null,
      combo: 4,
      comboTimer: 0.1,
      boss: { health: 100 }
    },
    renderCombo() {},
    renderBossHud() {},
    finishBoss() {}
  };
  runInNewContext(
    `${app.slice(helperStart, helperEnd)}\nglobalThis.bossDamageMultiplier = bossDamageMultiplier; globalThis.damageBoss = damageBoss; globalThis.chooseBossType = chooseBossType;`,
    combatContext
  );
  assert.equal(combatContext.chooseBossType(() => 0.99).id, "demolition");
  assert.equal(combatContext.bossDamageMultiplier(), 0.5);
  combatContext.damageBoss(combatContext.game.boss, 100);
  assert.equal(combatContext.game.boss.health, 50);
  assert.equal(combatContext.game.comboTimer, 3);
  combatContext.game.activeModifiers.push("boss-breaker");
  assert.ok(Math.abs(combatContext.bossDamageMultiplier() - 0.575) < 1e-10);
});

test("Lost Treasure doubles the completed-run coin payout without stacking past x2", () => {
  const modifierStart = app.indexOf("function modifierLevel(");
  const modifierEnd = app.indexOf("\nfunction comboTimeoutDuration(", modifierStart);
  const context = { game: { activeModifiers: [] } };
  runInNewContext(
    `${app.slice(modifierStart, modifierEnd)}\nglobalThis.runCoinMultiplier = runCoinMultiplier;`,
    context
  );
  assert.equal(context.runCoinMultiplier(), 1);
  context.game.activeModifiers.push("lost-treasure");
  assert.equal(context.runCoinMultiplier(), 2);
  context.game.activeModifiers.push("lost-treasure");
  assert.equal(context.runCoinMultiplier(), 2);
  assert.match(app, /coinsForScore\(earnedScore\) \* runCoinMultiplier\(\)/);
});

test("new power-ups restore shield and lives, cap triple shot, and limit time buffs to 7 and 25 seconds", () => {
  const restoreStart = app.indexOf("function restoreShield(");
  const restoreEnd = app.indexOf("\nfunction damagePlayer(", restoreStart);
  const collectStart = app.indexOf("function collectGamePowerUp(");
  const collectEnd = app.indexOf("\nfunction ", collectStart + 1);
  const context = {
    game: {
      shieldHp: 85, elapsed: 10, tripleShotUntil: 100,
      temporalDistortionUntil: 0, titanicUntil: 0, lives: 1, extraLivesUntil: 0
    },
    MAX_SHIELD_HP: 90,
    SHIELD_PICKUP_HP: 15,
    TRIPLE_SHOT_MAX_DURATION_SECONDS: 99,
    TRIPLE_SHOT_DURATION_SECONDS: 15,
    TEMPORAL_DISTORTION_DURATION_SECONDS: 7,
    TITANIC_DURATION_SECONDS: 25,
    upgradeValue: () => 2,
    maximumPlayerLives: () => 5,
    renderLives() {},
    updatePowerupStatus() {},
    playSound() {},
    showToast() {},
    t: (key) => key === "powerupHealingCollected" ? "+{amount}" : key
  };
  runInNewContext(
    `${app.slice(restoreStart, restoreEnd)}\n${app.slice(collectStart, collectEnd)}\nglobalThis.collectGamePowerUp = collectGamePowerUp;`,
    context
  );
  context.collectGamePowerUp({ type: "shield" });
  assert.equal(context.game.shieldHp, 90);
  context.collectGamePowerUp({ type: "triple" });
  assert.equal(context.game.tripleShotUntil, 109);
  context.collectGamePowerUp({ type: "regeneration" });
  assert.equal(context.game.lives, 4);
  context.collectGamePowerUp({ type: "temporal-distortion" });
  assert.equal(context.game.temporalDistortionUntil, 17);
  context.collectGamePowerUp({ type: "temporal-distortion" });
  assert.equal(context.game.temporalDistortionUntil, 17);
  context.collectGamePowerUp({ type: "titanic" });
  assert.equal(context.game.titanicUntil, 35);
  context.collectGamePowerUp({ type: "titanic" });
  assert.equal(context.game.titanicUntil, 35);

  assert.match(app, /REGENERATION_DROP_CHANCE = 0\.03/);
  assert.match(app, /TEMPORAL_DISTORTION_DROP_CHANCE = 0\.05/);
  assert.match(app, /TITANIC_DROP_CHANCE = 0\.05/);
});

test("life bar renders fractional ship health as a partially filled segment", () => {
  const elements = {
    "lives-value": { textContent: "" },
    "life-bars": {
      dataset: {},
      attributes: {},
      setAttribute(name, value) { this.attributes[name] = value; },
      replaceChildren(...children) { this.children = children; }
    }
  };
  class Segment {
    constructor() {
      this.dataset = {};
      this.style = { properties: {}, setProperty(name, value) { this.properties[name] = value; } };
    }
  }
  const context = {
    game: { lives: 2.5 },
    maximumPlayerLives: () => 5,
    t: (key) => key,
    $: (selector) => elements[selector.slice(1)],
    document: { createElement: () => new Segment() }
  };
  const renderStart = app.indexOf("function renderLives()");
  const renderEnd = app.indexOf("\nfunction maximumPlayerLives()", renderStart);
  runInNewContext(
    `${app.slice(renderStart, renderEnd)}\nglobalThis.renderLives = renderLives;`,
    context
  );
  context.renderLives();
  assert.equal(elements["lives-value"].textContent, "2.5");
  assert.deepEqual(
    elements["life-bars"].children.map((segment) => segment.className),
    ["life-segment active", "life-segment active", "life-segment partial", "life-segment", "life-segment"]
  );
  assert.equal(elements["life-bars"].children[2].style.properties["--life-fill"], "50%");
  assert.match(style, /\.life-segment\.partial\s*\{[^}]*linear-gradient/s);
});

test("arena hazards last fifteen seconds and hit for four ship damage and three shield HP", () => {
  const eventStart = app.indexOf("function startRandomArenaEvent(");
  const eventEnd = app.indexOf("\nfunction scheduleDiamondTokenDrop(", eventStart);
  const eventSource = app.slice(eventStart, eventEnd);
  assert.match(app, /const ARENA_EVENT_DURATION_SECONDS = 15/);
  assert.equal((eventSource.match(/damagePlayer\(4, \{ shieldDamage: 3 \}\)/g) || []).length, 5);
  assert.match(eventSource, /damage: 4,\s*shieldDamage: 3/);
  assert.match(app, /eventWaveEnemy \? 4 : 1/);

  const speedStart = app.indexOf("function enemySpeedAt(");
  const speedEnd = app.indexOf("\nfunction updateYetiHorde(", speedStart);
  const speedContext = { MAX_ENEMY_SPEED: 150, game: { elapsed: 1000 } };
  runInNewContext(
    `${app.slice(speedStart, speedEnd)}\nglobalThis.enemySpeedAt = enemySpeedAt;`,
    speedContext
  );
  assert.equal(speedContext.enemySpeedAt(100, 0.8), 150);
  assert.equal(speedContext.enemySpeedAt(100), 100);
});

test("clan card purchases update local data from the batch response without reloading the clan", async () => {
  const shopStart = app.indexOf("async function performClanShop(");
  const shopEnd = app.indexOf("\nasync function submitClanForm(", shopStart);
  let requests = 0;
  let renders = 0;
  const context = {
    clanData: {
      ownClan: { id: "clan-1", cards: { attack: 0 }, guildBalance: 50, guildCoins: 20 }
    },
    async cloudRequest(path, options) {
      requests += 1;
      assert.equal(path, "/api/clans/clan-1/shop");
      assert.equal(options.body.quantity, 10);
      return {
        clan: { id: "clan-1", cards: { attack: 10 } },
        guildBalance: 0,
        guildCoins: 0
      };
    },
    renderClans() { renders += 1; },
    showToast() {},
    t: (key) => key,
    $: () => ({ textContent: "" })
  };
  runInNewContext(
    `${app.slice(shopStart, shopEnd)}\nglobalThis.performClanShop = performClanShop;`,
    context
  );
  await context.performClanShop("cards", { type: "attack", quantity: 10 });
  assert.equal(requests, 1);
  assert.equal(renders, 1);
  assert.equal(context.clanData.ownClan.cards.attack, 10);
  assert.equal(context.clanData.ownClan.guildBalance, 0);
  assert.match(app, /quantity\.max = "100"/);
  assert.match(app, /dataset\.clanCardQuantity/);
});

test("weekly clan ranking renders each position and reward as a separate card", async () => {
  class Element {
    constructor(tagName) {
      this.tagName = tagName;
      this.children = [];
      this.attributes = {};
      this.className = "";
      this.textContent = "";
    }

    append(...children) { this.children.push(...children); }
    setAttribute(name, value) { this.attributes[name] = value; }
  }
  const content = new Element("main");
  const rankingStart = app.indexOf("async function renderClanRankingPanel(");
  const rankingEnd = app.indexOf("\nasync function loadClanAiMarket(", rankingStart);
  const context = {
    document: { createElement: (tagName) => new Element(tagName) },
    clanData: { ownClan: { id: "clan-1" } },
    async cloudRequest() {
      return {
        ranking: [{ name: "Nova", trophies: 1234, eligible: true }, { name: "Comet", trophies: 900, ai: true }],
        rewards: [{ place: 1, amount: 1000 }]
      };
    },
    $: () => ({ hidden: false }),
    language: "en",
    t: (key) => key
  };
  runInNewContext(
    `${app.slice(rankingStart, rankingEnd)}\nglobalThis.renderClanRankingPanel = renderClanRankingPanel;`,
    context
  );
  await context.renderClanRankingPanel(content);
  assert.equal(content.children[1].className, "clan-ranking-list");
  assert.deepEqual(content.children[1].children.map((item) => item.className), [
    "clan-ranking-card", "clan-ranking-card"
  ]);
  assert.equal(content.children[1].children[0].children[1].children[0].textContent, "Nova");
  assert.equal(content.children[2].className, "clan-ranking-rewards");
  assert.equal(content.children[2].children[0].className, "clan-ranking-reward");

  assert.match(app, /className = "clan-management-grid"/);
  assert.match(app, /createManagementCard\(t\("clanManagementSettings"\)\)/);
  assert.match(style, /\.clan-management-card\s*\{/);
  assert.match(style, /\.clan-ranking-card\s*\{/);
});

test("boss modifier offer pauses the run for fifteen seconds, renders three options, then resumes", () => {
  const elements = new Map();
  for (const id of [
    "modifier-offer-options", "modifier-offer", "overlay-actions", "game-overlay",
    "game-overlay-title", "game-overlay-copy", "run-summary", "pause-missions-wrap",
    "revive-offer"
  ]) {
    elements.set(id, { hidden: true, textContent: "", children: [], replaceChildren(...children) { this.children = children; } });
  }
  const offerSource = app.slice(
    app.indexOf("function offerBossModifier("),
    app.indexOf("\nfunction chooseBossModifier(", app.indexOf("function offerBossModifier("))
  );
  const chooseSource = app.slice(
    app.indexOf("function chooseBossModifier("),
    app.indexOf("\nfunction renderCombo(", app.indexOf("function chooseBossModifier("))
  );
  const context = {
    RUN_MODIFIERS: [
      { id: "rapid-fire", nameKey: "rapid", descriptionKey: "rapid-hint" },
      { id: "extra-life", nameKey: "life", descriptionKey: "life-hint" },
      { id: "shield-battery", nameKey: "shield", descriptionKey: "shield-hint" },
      { id: "long-combo", nameKey: "combo", descriptionKey: "combo-hint" }
    ],
    MODIFIER_SELECTION_SECONDS: 15,
    game: { modifierOfferActive: false, activeModifiers: [], running: true, elapsed: 0, lives: 3 },
    offeredModifiers: [],
    modifierOfferDeadline: 0,
    modifierOfferInterval: null,
    document: {
      createElement: () => ({
        dataset: {},
        append(...children) { this.children = children; }
      })
    },
    $: (selector) => elements.get(selector.slice(1)),
    t: (key) => key,
    Math,
    Date: { now: () => 1000 },
    clearInterval() {},
    setInterval: () => 1,
    stopShipMotorAudio() {},
    updateModifierOfferTimer() {},
    updateSpecialAbilityStatus() {},
    updateShipMotorAudio() {},
    updatePowerupStatus() {},
    cancelAnimationFrame() {},
    requestAnimationFrame: () => 1,
    gameFrame() {},
    renderLives() {},
    showToast() {},
    upgradeValue: () => 1,
    restoreShield() {},
    SHIELD_PICKUP_HP: 15
  };
  runInNewContext(
    `${offerSource}\n${chooseSource}\nglobalThis.offerBossModifier = offerBossModifier; globalThis.chooseBossModifier = chooseBossModifier;`,
    context
  );
  context.offerBossModifier();
  assert.equal(context.game.modifierOfferActive, true);
  assert.equal(context.game.running, false);
  assert.equal(elements.get("modifier-offer").hidden, false);
  assert.equal(elements.get("overlay-actions").hidden, true);
  assert.equal(elements.get("modifier-offer-options").children.length, 3);
  const selectedModifier = context.offeredModifiers[0].id;
  context.chooseBossModifier(selectedModifier);
  assert.equal(context.game.modifierOfferActive, false);
  assert.equal(context.game.running, true);
  assert.equal(elements.get("game-overlay").hidden, true);
  assert.equal(context.game.activeModifiers[0], selectedModifier);

  const timerSource = app.slice(
    app.indexOf("function updateModifierOfferTimer("),
    app.indexOf("\nfunction offerBossModifier(", app.indexOf("function updateModifierOfferTimer("))
  );
  let automaticChoice = null;
  const timer = { textContent: "" };
  const timerContext = {
    modifierOfferDeadline: 5000,
    offeredModifiers: [{ id: "extra-life" }],
    Date: { now: () => 5000 },
    Math,
    $: () => timer,
    t: (key) => key === "modifierOfferTimer" ? "Choose in {seconds}s" : key,
    chooseBossModifier(id, automatic) { automaticChoice = { id, automatic }; }
  };
  runInNewContext(`${timerSource}\nglobalThis.updateModifierOfferTimer = updateModifierOfferTimer;`, timerContext);
  timerContext.updateModifierOfferTimer();
  assert.equal(timer.textContent, "Choose in 0s");
  assert.deepEqual(automaticChoice, { id: "extra-life", automatic: true });
});

test("kill combos expire after three seconds, cap at x50, and x100 scores 300", () => {
  const comboSource = app.slice(
    app.indexOf("function renderCombo("),
    app.indexOf("\nfunction spawnBoss(", app.indexOf("function renderCombo("))
  );
  const display = { hidden: true, textContent: "" };
  const comboContext = {
    COMBO_TIMEOUT_SECONDS: 3,
    COMBO_MAXIMUM: 50,
    ENEMY_SCORE: 50,
    game: { combo: 0, comboTimer: 0, x100Until: 0, elapsed: 0 },
    $: () => display,
    t: (key) => key
  };
  runInNewContext(
    `${comboSource}\nglobalThis.registerComboKill = registerComboKill; globalThis.scoreForEnemyKill = scoreForEnemyKill;`,
    comboContext
  );
  for (let kill = 0; kill < 50; kill += 1) comboContext.registerComboKill();
  assert.equal(comboContext.game.combo, 50);
  assert.equal(comboContext.game.comboTimer, 3);
  assert.equal(comboContext.scoreForEnemyKill(), 150);
  comboContext.registerComboKill();
  assert.equal(comboContext.game.combo, 50);
  comboContext.game.x100Until = 60;
  assert.equal(comboContext.scoreForEnemyKill(), 300);
  comboContext.game.elapsed = 60;
  assert.equal(comboContext.scoreForEnemyKill(), 150);
});

test("kamikaze blasts and HP shields preserve damage boundaries, and Titanic halves incoming damage", () => {
  const kamikazeSource = app.slice(
    app.indexOf("function updateKamikaze("),
    app.indexOf("\nfunction updateGame(", app.indexOf("function updateKamikaze("))
  );
  let receivedDamage = 0;
  let damageOptions;
  const kamikazeContext = {
    KAMIKAZE_BLAST_RADIUS: 56,
    KAMIKAZE_FUSE_SECONDS: 1.2,
    KAMIKAZE_EXPLOSION_SECONDS: 0.36,
    game: { player: { x: 0, y: 0 } },
    modifierLevel: () => 0,
    modifierStacks: () => 0,
    balanceNeon01Config: () => ({ kamikazeExtra: 0 }),
    damagePlayer: (damage, options) => {
      receivedDamage = damage;
      damageOptions = options;
    },
    burst() {}
  };
  runInNewContext(
    `${kamikazeSource}\nglobalThis.updateKamikaze = updateKamikaze; globalThis.detonateKamikaze = detonateKamikaze;`,
    kamikazeContext
  );
  const enemy = { x: 0, y: 100, speed: 100, state: "approaching", fuseRemaining: 0 };
  kamikazeContext.updateKamikaze(enemy, 0.5);
  assert.equal(enemy.state, "arming");
  assert.equal(enemy.fuseRemaining, 1.2);
  kamikazeContext.updateKamikaze(enemy, 1.2);
  assert.equal(enemy.state, "exploding");
  kamikazeContext.detonateKamikaze(enemy);
  assert.equal(receivedDamage, 6);
  assert.deepEqual({ ...damageOptions }, { shieldDamage: 4 });
  const damageSource = app.slice(
    app.indexOf("function damagePlayer("),
    app.indexOf("\nfunction useSpecialAbility(", app.indexOf("function damagePlayer("))
  );
  let reviveOffers = 0;
  const damageContext = {
    game: {
      iceFrozenUntil: 0, invulnerableUntil: 0, elapsed: 0, damageCooldown: 0,
      shieldHp: 90, titanicUntil: 0, lives: 8, player: { x: 0, y: 0 }
    },
    playSound() {}, playEventAudio() {}, eventAudio: { explosion: {} }, renderLives() {}, showGameOverlay() {},
    showReviveOffer() { reviveOffers += 1; }, burst() {},
    updatePowerupStatus() {}, updateSpecialAbilityStatus() {}
  };
  runInNewContext(`${damageSource}\nglobalThis.damagePlayer = damagePlayer;`, damageContext);
  damageContext.damagePlayer(6, { shieldDamage: 3 });
  assert.equal(damageContext.game.shieldHp, 87);
  assert.equal(damageContext.game.lives, 8);
  damageContext.game.shieldHp = 0;
  damageContext.game.damageCooldown = 0;
  damageContext.damagePlayer(6);
  assert.equal(damageContext.game.lives, 2);
  assert.equal(reviveOffers, 0);
  damageContext.game.lives = 8;
  damageContext.game.shieldHp = 2;
  damageContext.game.damageCooldown = 0;
  damageContext.damagePlayer(6, { shieldDamage: 4 });
  assert.equal(damageContext.game.lives, 8);
  assert.equal(damageContext.game.shieldHp, 0);
  damageContext.game.damageCooldown = 0;
  damageContext.game.titanicUntil = 10;
  damageContext.damagePlayer(4, { shieldDamage: 3 });
  assert.equal(damageContext.game.lives, 6);
  damageContext.game.lives = 8;
  damageContext.game.shieldHp = 90;
  damageContext.game.invulnerableUntil = 45;
  damageContext.game.damageCooldown = 0;
  damageContext.damagePlayer(6);
  assert.equal(damageContext.game.lives, 8);
  assert.equal(damageContext.game.shieldHp, 90);
});

test("mobile match HUD hides wallet balances and shows power-up timers", () => {
  assert.match(style, /body\.game-screen-active \.wallet-currencies/);
  assert.match(style, /#powerup-status\s*\{\s*display: block;/);
  assert.match(app, /function drawPlayerLifeBar\(\)/);
  assert.match(app, /game\.shieldHp \/ maximumShield/);
  assert.match(app, /initialShieldActive\s*\?\s*1/);
});

test("the bar under the ship shows shield HP and gray initial protection", () => {
  const barSource = app.slice(
    app.indexOf("function drawPlayerLifeBar()"),
    app.indexOf("\nfunction burst(", app.indexOf("function drawPlayerLifeBar()"))
  );
  const fills = [];
  const barContext = {
    MAX_SHIELD_HP: 90,
    game: {
      player: { x: 100, y: 500 },
      elapsed: 0,
      initialShieldUntil: 0,
      shieldHp: 45,
      lives: 99
    },
    upgradeValue: () => 4,
    modifierLevel: () => 0,
    canvas: { height: 640 },
    selectedSkin: () => ({ color: "#31eaff" }),
    settings: { quality: "minimum" },
    context: {
      save() {},
      restore() {},
      fillRect(...args) { fills.push({ color: this.fillStyle, args }); },
      strokeRect() {}
    }
  };
  runInNewContext(`${barSource}\nglobalThis.drawPlayerLifeBar = drawPlayerLifeBar;`, barContext);
  barContext.drawPlayerLifeBar();
  assert.equal(fills[1].args[2], 22);
  assert.equal(fills[1].color, "#31eaff");
  fills.length = 0;
  barContext.game.shieldHp = 0;
  barContext.game.initialShieldUntil = 5;
  barContext.drawPlayerLifeBar();
  assert.equal(fills[1].args[2], 44);
  assert.equal(fills[1].color, "#a4a9b5");
});

test("last breath restores arena colors before showing the death flow", () => {
  assert.match(app, /game\.lastBreathActive = false;\s+renderLives\(\);\s+renderCloseCallHud\(\);\s+handlePlayerDeath\(\);/);
});

test("currency and game scores are capped at ten billion", () => {
  const maximum = 10_000_000_000;
  const boundedSource = app.slice(
    app.indexOf("function boundedInteger("),
    app.indexOf("\nfunction normalizeAccount(")
  );
  const boundedContext = {};
  runInNewContext(`${boundedSource}\nglobalThis.boundedInteger = boundedInteger;`, boundedContext);
  assert.equal(boundedContext.boundedInteger(maximum + 10, maximum), maximum);
  assert.equal(boundedContext.boundedInteger(-1, maximum), 0);
  assert.match(app, /coins: boundedInteger\(nextAccount\.coins, MAX_CURRENCY_BALANCE\)/);
  assert.match(app, /diamonds: boundedInteger\(nextAccount\.diamonds, MAX_CURRENCY_BALANCE\)/);

  const scoreSource = app.slice(
    app.indexOf("function eventScoreLimit("),
    app.indexOf("\nfunction renderGameProgressCard(")
  );
  const scoreContext = {
    MAX_GAME_SCORE: maximum,
    game: { score: maximum - 50, eventId: null },
    eventData: { events: [] },
    renderScore() {},
    renderGameProgressCard() {}
  };
  runInNewContext(`${scoreSource}\nglobalThis.awardScore = awardScore;`, scoreContext);
  scoreContext.awardScore(100);
  assert.equal(scoreContext.game.score, maximum);
  scoreContext.game.eventId = "event";
  scoreContext.game.score = 450;
  scoreContext.eventData.events = [{
    id: "event",
    phases: [{ scoreTargets: [500] }]
  }];
  scoreContext.awardScore(100);
  assert.equal(scoreContext.game.score, 500);
});

test("ADM collection unlock is repeatable and gated to ADM accounts", () => {
  const unlockSource = app.slice(
    app.indexOf("function unlockAdmCollection()"),
    app.indexOf("function renderUsernameSettings()")
  );
  let persisted;
  const context = {
    account: {
      admEnabled: false,
      cloudUid: "test-user",
      ownedSkins: [],
      ownedProfileFrames: [],
      ownedNameColors: ["gray"],
      badges: {}
    },
    skinCategories: ["ship", "shield", "shot"],
    skinData: { categories: {
      ship: [{ id: "ship-one" }],
      shield: [{ id: "shield-one" }],
      shot: [{ id: "shot-one" }]
    } },
    profileFrameData: { frames: [{ id: "frame-one" }] },
    isVersion12ProfileFrame: (frameId) => frameId === "sol_e_terra",
    isVersion12BannerAvailable: () => false,
    badgeData: { badges: [{ id: "badge-one" }, { id: "badge-two" }] },
    NAME_COLORS: { gray: {}, gold: {} },
    persistAccount(nextAccount) {
      persisted = nextAccount;
      context.account = nextAccount;
    },
    showToast(message) {
      context.lastToast = message;
    },
    t: (key) => key
  };
  runInNewContext(`${unlockSource}\nglobalThis.unlockAdmCollection = unlockAdmCollection;`, context);
  context.unlockAdmCollection();
  assert.equal(persisted, undefined);
  assert.equal(context.lastToast, "admUnlockCollectionRequiresAdm");

  context.account.admEnabled = true;
  context.unlockAdmCollection();
  assert.deepEqual([...persisted.ownedSkins].sort(), ["shield-one", "ship-one", "shot-one"]);
  assert.deepEqual([...persisted.ownedProfileFrames], ["frame-one"]);
  assert.deepEqual(Object.keys(persisted.badges).sort(), ["badge-one", "badge-two"]);
  assert.ok(persisted.ownedNameColors.includes("gold"));
  const originalBadgeDates = { ...persisted.badges };
  context.unlockAdmCollection();
  assert.deepEqual({ ...persisted.badges }, originalBadgeDates);
  assert.deepEqual([...persisted.ownedSkins].sort(), ["shield-one", "ship-one", "shot-one"]);
  assert.deepEqual([...persisted.ownedProfileFrames], ["frame-one"]);
});

test("Login NEON button is home-only and pinned near the upper-left corner", () => {
  const showScreenStart = app.indexOf("function showScreen(");
  const showScreenSource = app.slice(showScreenStart, app.indexOf("\nfunction ", showScreenStart + 1));
  assert.match(showScreenSource, /login-event-side-button"\)\.hidden = name !== "home" \|\| !account/);
  assert.match(style, /\.login-event-side-button\s*\{[^}]*top:\s*calc\(env\(safe-area-inset-top\)\s*\+\s*68px\)/);
  assert.match(html, /id="login-event-side-button"[^>]+data-screen="login-event"/);
});

test("first play offers a guided tutorial and settings omit the duplicate evolution shortcut", () => {
  const settingsStart = html.indexOf('<section class="screen" id="screen-settings"');
  const settingsEnd = html.indexOf("</section>", settingsStart);
  const settingsMarkup = html.slice(settingsStart, settingsEnd);
  assert.doesNotMatch(settingsMarkup, /data-screen="evolution"/);
  assert.match(html, /<button[^>]+data-screen="evolution"[^>]+data-i18n="evolution">Evolução<\/button>/);
  assert.match(html, /id="tutorial-dialog"/);
  assert.match(html, /id="tutorial-skip"/);
  assert.match(html, /id="tutorial-next"/);
  assert.match(html, /data-action="tutorial"[^>]+data-i18n="tutorialReplay"/);

  const start = app.indexOf("function openStartingSkills(");
  const end = app.indexOf("\nfunction renderStartingSkills(", start);
  const source = app.slice(start, end);
  const calls = [];
  let tutorialSeen = false;
  let continueTutorial;
  const context = {
    account: { id: "tutorial-test" },
    eventData: { events: [] },
    hasSeenTutorial: () => tutorialSeen,
    openTutorial(callback) {
      calls.push("tutorial");
      tutorialSeen = true;
      continueTutorial = callback;
    },
    hasAnyStartingAbilityCharges: () => false,
    startGame: (eventId) => calls.push(["start", eventId]),
    isPlayableEvent: () => true,
    requireAuthentication() {},
    showToast() {},
    t: (key) => key
  };
  runInNewContext(`${source}\nglobalThis.openStartingSkills = openStartingSkills;`, context);
  context.openStartingSkills();
  assert.deepEqual(calls, ["tutorial"]);
  continueTutorial();
  assert.deepEqual(calls, ["tutorial", ["start", null]]);

  tutorialSeen = true;
  context.openStartingSkills();
  assert.deepEqual(calls, ["tutorial", ["start", null], ["start", null]]);
});

test("animated skins expose controls only when selected and accounts can switch locally", () => {
  assert.match(app, /skin\.id === "ship-christmas-tree"/);
  assert.match(app, /return `<article class="skin-card-group skin-card-favorite-group">\$\{card\}\$\{favoriteButton\}\$\{skillControl\}\$\{stageControls\}<\/article>`;/);
  assert.match(app, /const stageControls = selected && owned\s+\?/);
  assert.match(app, /skin\.id === "shield-christmas-lights"\s+\? renderLightsModeCardControls\(\)/);
  assert.match(app, /selectedShield === "shield-golden-star"/);
  assert.match(app, /selectedTreeLevel \|\| account\.battlePass\.treeLevel/);
  assert.match(app, /data-tree-selected-level/);
  assert.match(app, /mode === "fast" \? 12 : mode === "slow" \? 2\.2 : 0/);
  assert.match(html, /id="screen-accounts"/);
  assert.match(html, /data-i18n="neonAccounts"/);
  assert.match(html, /id="add-neon-account"/);
  assert.match(app, /async function switchNeonAccount/);
  assert.match(app, /cloudRefreshToken/);
  assert.match(style, /@media \(min-width: 651px\)[\s\S]*\.quick-nav\s*\{[^}]*position:\s*fixed/);
});

test("cached cloud accounts can sign in by player name", () => {
  const helperStart = app.indexOf("function findCachedCloudAccountByUsername(");
  const helperEnd = app.indexOf("\nasync function submitAuthForm(", helperStart);
  const context = {};
  runInNewContext(
    `${app.slice(helperStart, helperEnd)}\nglobalThis.findCachedCloudAccountByUsername = findCachedCloudAccountByUsername;`,
    context
  );
  const cloudAccount = {
    cloudUid: "cloud-user-1",
    normalizedName: "jogador",
    email: "player@example.test"
  };
  assert.equal(context.findCachedCloudAccountByUsername([cloudAccount], "JOGADOR").email, cloudAccount.email);
  assert.equal(context.findCachedCloudAccountByUsername([
    { normalizedName: "jogador", email: "legacy@example.test" }
  ], "jogador"), null);
  assert.equal(context.findCachedCloudAccountByUsername([
    { cloudUid: "cloud-user-2", normalizedName: "jogador", email: "" }
  ], "jogador"), null);
  assert.match(app, /cloudAccount = findCachedCloudAccountByUsername\(accounts, normalizedName\)/);
});

test("credential forms cannot fall back to browser GET submission before JavaScript is ready", () => {
  for (const formId of ["login-form", "register-form", "backup-import-form"]) {
    const form = html.match(new RegExp(`<form\\b[^>]*id="${formId}"[^>]*>`))?.[0];
    assert.ok(form, `Expected form ${formId}`);
    assert.match(form, /\bmethod="post"/);
    const start = html.indexOf(form);
    const end = html.indexOf("</form>", start);
    assert.match(html.slice(start, end), /<button\b[^>]*type="submit"[^>]*disabled/);
    assert.ok(app.includes(`$("#${formId}").querySelector('button[type="submit"]').disabled = false;`));
  }
  assert.match(app, /body: \{ email: cloudAccount\.email, password \}/);
});

test("play and ranked actions stay in the retractable desktop and mobile menu", () => {
  assert.match(html, /id="quick-play-button"[^>]*data-action="play"[^>]*disabled/);
  assert.match(html, /id="quick-play-mode-toggle"[^>]*data-action="ranked-mode"[^>]*hidden/);
  assert.match(style, /@media \(min-width: 651px\)[\s\S]*\.quick-nav-toggle\s*\{[^}]*display:\s*grid/);
  assert.match(style, /@media \(min-width: 651px\)[\s\S]*\.quick-nav\.is-open\s*\{\s*display:\s*flex/);
  assert.match(style, /@media \(max-width: 650px\)[\s\S]*\.quick-nav\.is-open\s*\{\s*display:\s*flex/);
  assert.doesNotMatch(style, /\.quick-nav-(?:play|ranked)-button\s*\{\s*display:\s*none/);
  assert.match(app, /const setPlayButtonsDisabled = \(disabled\) => \{\s*\$\$\('\[data-action="play"\]'\)/);
});

test("the profile shortcut stays in the button drawer without a separate round button", () => {
  assert.doesNotMatch(html, /class="profile-side-button"/);
  assert.match(html, /class="quick-nav-button profile-quick-button"[^>]+data-screen="profile"/);
  assert.match(style, /\.profile-quick-button\s*\{\s*display:\s*grid/);
});

test("mobile Neon Pass displays free and paid rewards in side-by-side columns by level", () => {
  const rendererStart = app.indexOf("function renderBattlePass()");
  const rendererEnd = app.indexOf("\nfunction updateBattlePassVisibility(", rendererStart);
  const renderer = app.slice(rendererStart, rendererEnd);
  assert.match(html, /class="battle-pass-track-headings"/);
  assert.match(html, /id="battle-pass-level-list"/);
  assert.match(renderer, /pass-track-column-free">\$\{rewards\("free"\)\}/);
  assert.match(renderer, /pass-track-column-premium">\$\{rewards\("premium"\)\}/);
  assert.match(style, /@media \(max-width: 650px\)[\s\S]*\.battle-pass-level-card\s*\{[^}]*grid-template-areas:\s*"free heading premium"/);
  assert.match(style, /@media \(max-width: 650px\)[\s\S]*\.pass-level-rewards\s*\{\s*display:\s*contents/);
});

test("special skins show only owned categories with per-ship eliminations", () => {
  const rendererStart = app.indexOf("function renderSpecialSkins()");
  const rendererEnd = app.indexOf("\nfunction sortSkinsByRarity(", rendererStart);
  const renderer = app.slice(rendererStart, rendererEnd);
  const categories = { innerHTML: "" };
  const list = { innerHTML: "", setAttribute(name, value) { this[name] = value; } };
  const specialSkins = {
    "ship-popstar-white": {
      id: "ship-popstar-white",
      name: { "pt-BR": "Pop-Star Branco" },
      color: "#fff",
      description: { "pt-BR": "Evento" }
    },
    "ship-special-ice": {
      id: "ship-special-ice",
      name: { "pt-BR": "Gelo" },
      color: "#a7edff",
      description: { "pt-BR": "Congela inimigos." }
    },
    "ship-popstar-pink": {
      id: "ship-popstar-pink",
      name: { "pt-BR": "Pop-Star Rosa" },
      color: "#ff1e8a",
      description: { "pt-BR": "Parceria" }
    }
  };
  const context = {
    skinData: {},
    account: { specialSkinEliminations: { "ship-special-ice": 9000 } },
    ownedSkins: new Set(["ship-special-ice"]),
    SPECIAL_SKIN_GROUPS: [
      { id: "events", titleKey: "specialSkinsEvents", skinIds: ["ship-popstar-white"] },
      { id: "special", titleKey: "specialSkinsSpecial", skinIds: ["ship-special-ice"] },
      { id: "partnerships", titleKey: "specialSkinsPartnerships", skinIds: ["ship-popstar-pink"] }
    ],
    SPECIAL_SKIN_KILL_MILESTONES: [200, 600, 800, 2000, 4000, 9000],
    activeSpecialSkinCategory: "",
    language: "pt-BR",
    findSkin: (id) => specialSkins[id],
    localizedText: (value) => typeof value === "string" ? value : value?.["pt-BR"] || "",
    skinVisualClass: () => "skin-visual",
    escapeHtml: (value) => String(value),
    t: (key) => ({
      specialSkinsEvents: "Eventos",
      specialSkinsSpecial: "Especiais",
      specialSkinsPartnerships: "Parcerias",
      specialSkinEliminations: "Eliminações: {amount}",
      specialSkinMaxColor: "Cor máxima alcançada"
    }[key] || key),
    specialSkinKillTier: (count) =>
      [200, 600, 800, 2000, 4000, 9000].filter((milestone) => count >= milestone).length,
    $(selector) {
      return selector === "#special-skin-categories" ? categories : list;
    }
  };
  runInNewContext(`${renderer}\nglobalThis.renderSpecialSkins = renderSpecialSkins;`, context);
  context.renderSpecialSkins();
  assert.match(categories.innerHTML, /data-special-skin-category="special"/);
  assert.match(categories.innerHTML, /data-special-skin-category="events"/);
  assert.match(categories.innerHTML, /data-special-skin-category="partnerships"/);
  assert.match(list.innerHTML, /Gelo/);
  assert.match(list.innerHTML, /Eliminações: 9\.000/);
  assert.match(list.innerHTML, /kill-tier-6/);
  assert.doesNotMatch(list.innerHTML, /Pop-Star/);
  assert.equal(context.activeSpecialSkinCategory, "special");
  assert.match(html, /data-screen="special-skins"/);
  assert.match(html, /id="screen-special-skins"/);
  assert.match(html, /id="special-skin-categories"/);
  assert.match(html, /id="special-skin-list"/);
  assert.match(app, /target\.dataset\.specialSkinCategory[\s\S]*renderSpecialSkins\(\)/);
  assert.match(style, /\.special-skins-quick-button[\s\S]*background:\s*#fff/);
  assert.match(style, /\.special-skin-card\.kill-tier-6/);
});

test("ranked mode stays release-gated in the responsive quick menu", () => {
  assert.match(html, /id="quick-play-mode-toggle"[^>]*data-action="ranked-mode"[^>]*hidden/);
  assert.match(app, /const enabled = rankedFeaturesEnabled\(\) && rankedLeagueData && account;/);
  assert.match(app, /\$\$\('\[data-action="ranked-mode"\]'\)\.forEach\(\(button\) => \{ button\.hidden = !enabled; \}\)/);
  assert.match(app, /target\.dataset\.action === "ranked-mode" && !rankedModeActive\) \{\s*playEventAudio\(eventAudio\.ranked\)/);
  assert.match(style, /@media \(min-width: 651px\)[\s\S]*\.quick-nav\.is-open\s*\{\s*display:\s*flex/);
});

test("mobile mission and music controls are constrained to the screen width", () => {
  assert.match(style, /\.missions-panel,\s*\.mission-list,\s*\.mission-card\s*\{\s*min-width:\s*0;/);
  assert.match(style, /@media \(max-width: 650px\)[\s\S]*\.music-setting-controls\s*\{\s*width:\s*100%;\s*min-width:\s*0;\s*max-width:\s*100%;/);
  assert.match(style, /@media \(max-width: 650px\)[\s\S]*\.music-track-control select\s*\{\s*width:\s*100%;\s*max-width:\s*100%;/);
  assert.match(html, /id="pause-daily-score-challenge"/);
  assert.match(app, /function renderPauseMissions\(\) \{\s*if \(!missionData\) return;\s*renderDailyScoreChallenge\(\);/);
});

test("DEV entry is distinguished from the separate ADM account screen", () => {
  assert.match(html, /id="adm-open-admin-panel"[^>]*hidden/);
  assert.match(html, /data-i18n="admDevHint"/);
  assert.match(app, /const canAccessDev = hasDevelopmentAccess\(\);/);
  assert.match(app, /if \(target\.id === "adm-open-admin-panel"\) \{\s*showScreen\("admin"\);/);
  assert.match(app, /adminMode: "Painel ADM"/);
  assert.match(app, /admMode: "Conta ADM"/);
  const accessSource = app.slice(
    app.indexOf("function hasAdminPanelAccess()"),
    app.indexOf("function versionIsAtLeast(")
  );
  const context = { account: { admEnabled: true }, adminSessionToken: null };
  runInNewContext(
    `${accessSource}\nglobalThis.access = { hasAdminPanelAccess, hasPermanentAdminPanelAccess, hasDevelopmentAccess };`,
    context
  );
  assert.equal(context.access.hasAdminPanelAccess(), false);
  context.adminSessionToken = "active-admin-session";
  assert.equal(context.access.hasAdminPanelAccess(), true);
  assert.equal(context.access.hasPermanentAdminPanelAccess(), true);
  assert.equal(context.access.hasDevelopmentAccess(), true);
  assert.match(app, /if \(activeAccount\.adminMode \|\| \(activeAccount\.admEnabled && activeAccount\.cloudUid\)\)/);
  assert.match(app, /const activatedAccount = normalizeCloudAccount\([\s\S]*await startAdminSession\(activatedAccount\.cloudUid\)/);
});

test("high-quality particles are capped and updated without replacing the array each frame", () => {
  const particleSource = app.slice(
    app.indexOf("function updateGameParticles("),
    app.indexOf("\nfunction updateGame(", app.indexOf("function updateGameParticles("))
  );
  const context = {
    settings: { quality: "high" },
    game: { particles: Array.from({ length: 200 }, (_, x) => ({
      x, y: 0, vx: 0, vy: 0, life: 1, maxLife: 1
    })) }
  };
  const originalParticles = context.game.particles;
  runInNewContext(`${particleSource}\nglobalThis.updateGameParticles = updateGameParticles;`, context);
  context.updateGameParticles(0);
  assert.equal(context.game.particles, originalParticles);
  assert.equal(context.game.particles.length, 140);
  assert.equal(context.game.particles[0].x, 60);
  context.settings.quality = "medium";
  context.game.particles = Array.from({ length: 200 }, (_, x) => ({
    x, y: 0, vx: 0, vy: 0, life: 1, maxLife: 1
  }));
  context.updateGameParticles(0);
  assert.equal(context.game.particles.length, 45);
  context.settings.quality = "minimum";
  context.updateGameParticles(0);
  assert.equal(context.game.particles.length, 0);
});

test("firework shot bursts scale with graphics quality and the mobile menu scrolls horizontally", () => {
  const burstSource = app.slice(app.indexOf("function fireworkBurst("), app.indexOf("function clamp("));
  const particleCounts = [];
  for (const quality of ["high", "medium", "minimum"]) {
    const context = { settings: { quality }, game: { particles: [] }, Math };
    runInNewContext(`${burstSource}\nglobalThis.fireworkBurst = fireworkBurst;`, context);
    context.fireworkBurst(0, 0);
    particleCounts.push(context.game.particles.length);
  }
  assert.deepEqual(particleCounts, [28, 14, 0]);
  assert.match(app, /fireworkShot \? \[-5, 5\] : \[0\]/);
  assert.match(app, /game\.overlayMode = null;\s*game\.finalized = true/);
  assert.match(style, /@media \(max-width: 650px\)[\s\S]*\.main-menu\s*\{[\s\S]*overflow-x: auto/);
  assert.match(style, /scroll-snap-type: x mandatory/);
});
