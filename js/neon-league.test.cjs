const assert = require("node:assert/strict");
const { test } = require("node:test");
require("./neon-league.js");

const config = require("../data/ranked-leagues.json");
const rankedSkins = require("../data/ranked-skins.json");
const skins = require("../data/skins.json");
const DAY = 24 * 60 * 60 * 1000;

test("ranked accounts use the same configured season boundary", () => {
  const firstLogin = Date.parse("2027-01-02T10:00:00-03:00");
  const secondLogin = Date.parse("2027-01-05T10:00:00-03:00");
  const first = NeonLeague.advanceSeason(null, firstLogin, config.season, config.maxTrophies);
  const second = NeonLeague.advanceSeason(null, secondLogin, config.season, config.maxTrophies);

  assert.equal(first.startedAt, Date.parse(config.season.startsAt));
  assert.equal(second.startedAt, first.startedAt);
  assert.equal(second.seasonId, first.seasonId);
});

test("ranked progress resets at the global 14-day boundary", () => {
  const start = Date.parse(config.season.startsAt);
  const progress = {
    ...NeonLeague.advanceSeason(null, start, config.season, config.maxTrophies),
    trophies: 680,
    rewardedIds: ["prata_1"]
  };
  const nextSeason = NeonLeague.advanceSeason(
    progress,
    start + config.season.durationDays * DAY,
    config.season,
    config.maxTrophies
  );

  assert.equal(nextSeason.trophies, 0);
  assert.deepEqual(nextSeason.rewardedIds, []);
  assert.notEqual(nextSeason.seasonId, progress.seasonId);
});

test("ranked run results stay within the configured trophy range", () => {
  const start = Date.parse(config.season.startsAt);
  const initial = NeonLeague.advanceSeason(null, start, config.season, config.maxTrophies);
  const result = NeonLeague.recordRun(
    { ...initial, trophies: config.maxTrophies - 5, bestRunScore: 1000 },
    100000,
    start + DAY,
    config
  );

  assert.equal(result.placement, 1);
  assert.equal(result.progress.trophies, config.maxTrophies);
});

test("every ranked skin reward exists in the combined skin catalogs", () => {
  const knownSkinIds = new Set([
    ...Object.values(skins.categories).flat().map((skin) => skin.id),
    ...Object.values(rankedSkins.categories).flat().map((skin) => skin.id)
  ]);
  const rewardSkinIds = config.divisions.flatMap((division) =>
    division.rewards.filter((reward) => reward.type === "skin").map((reward) => reward.skinId));

  assert.ok(rewardSkinIds.length > 0);
  assert.ok(rewardSkinIds.every((skinId) => knownSkinIds.has(skinId)));
});
