import assert from "node:assert/strict";
import test from "node:test";

await import("./neon-league.js");

const league = globalThis.NeonLeague;
const startsAt = Date.parse("2027-01-01T10:00:00-03:00");
const config = {
  season: { id: "test-season", durationDays: 14, startsAt },
  maxTrophies: 3400,
  aiPlayers: {
    national: [{ id: "national-rival", name: "Rival", ratio: 0.5, curve: 1 }],
    global: [{ id: "global-rival", name: "Rival", ratio: 0.25, curve: 1 }]
  }
};

test("ranked trophies award five for each complete 700-point block", () => {
  const initial = league.advanceSeason({}, startsAt, config.season, config.maxTrophies, config.aiPlayers);
  assert.equal(league.recordRun(initial, 699, startsAt + 1, config).trophyChange, 0);
  assert.equal(league.recordRun(initial, 1399, startsAt + 1, config).trophyChange, 5);
  assert.equal(league.recordRun({ ...initial, trophies: 3398 }, 2800, startsAt + 1, config).progress.trophies, 3400);
});

test("scheduled seasons begin at their configured start and roll over after 14 days", () => {
  const beforeStart = league.advanceSeason({}, startsAt - 1, config.season, config.maxTrophies, config.aiPlayers);
  assert.equal(beforeStart.startedAt, startsAt);

  const atStart = league.advanceSeason(beforeStart, startsAt, config.season, config.maxTrophies, config.aiPlayers);
  assert.equal(atStart.startedAt, startsAt);

  const nextStart = startsAt + 14 * 24 * 60 * 60 * 1000;
  const nextSeason = league.advanceSeason(
    { ...atStart, played: true, trophies: 5 },
    nextStart,
    config.season,
    config.maxTrophies,
    config.aiPlayers
  );
  assert.equal(nextSeason.startedAt, nextStart);
  assert.equal(nextSeason.trophies, 0);
});

test("season rollover records national and global finishing places", () => {
  const previous = {
    ...league.advanceSeason({}, startsAt, config.season, config.maxTrophies, config.aiPlayers),
    trophies: 700,
    bestTrophies: 700,
    bestRunScore: 20000,
    lastRunScore: 20000
  };
  const next = league.advanceSeason(
    previous,
    startsAt + 14 * 24 * 60 * 60 * 1000 + 1,
    config.season,
    config.maxTrophies,
    config.aiPlayers
  );
  assert.equal(next.trophies, 0);
  assert.equal(next.history.length, 1);
  assert.equal(next.history[0].seasonId, `test-season-${startsAt}`);
  assert.equal(next.history[0].trophies, 700);
  assert.equal(next.history[0].nationalPlace, 2);
  assert.equal(next.history[0].globalPlace, 2);

  const initial = league.advanceSeason({}, startsAt, config.season, config.maxTrophies, config.aiPlayers);
  const zeroTrophyRun = league.recordRun(initial, 0, startsAt + 1, config).progress;
  const zeroTrophyNext = league.advanceSeason(
    zeroTrophyRun,
    startsAt + 14 * 24 * 60 * 60 * 1000 + 1,
    config.season,
    config.maxTrophies,
    config.aiPlayers
  );
  assert.equal(zeroTrophyNext.history[0].trophies, 0);
});
