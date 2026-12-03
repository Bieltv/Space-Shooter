(() => {
  const DAY_MS = 24 * 60 * 60 * 1000;
  const NATIONAL_RUN_MULTIPLIERS = [0.2, 0.45, 0.8, 1.5, 5];
  const GLOBAL_RUN_MULTIPLIERS = [0.4, 0.7, 1.2, 2, 6];
  const RUN_CURVES = [1.6, 1.35, 1.15, 0.95, 0.8];

  function boundedInteger(value, maximum) {
    return Number.isSafeInteger(value) && value >= 0 ? Math.min(value, maximum) : 0;
  }

  function normalizeHistory(value, maxTrophies) {
    if (!Array.isArray(value)) return [];
    return value.filter((entry) => entry && typeof entry.seasonId === "string" &&
      /^[a-z0-9-]{1,100}$/i.test(entry.seasonId) &&
      Number.isSafeInteger(entry.endedAt) && entry.endedAt > 0 &&
      Number.isSafeInteger(entry.nationalPlace) && entry.nationalPlace > 0 &&
      Number.isSafeInteger(entry.globalPlace) && entry.globalPlace > 0)
      .map((entry) => ({
        seasonId: entry.seasonId,
        endedAt: entry.endedAt,
        trophies: boundedInteger(entry.trophies, maxTrophies),
        nationalPlace: Math.min(entry.nationalPlace, 1000),
        globalPlace: Math.min(entry.globalPlace, 1000)
      })).slice(-12);
  }

  function normalizeProgress(value, maxTrophies) {
    const saved = value && typeof value === "object" && !Array.isArray(value) ? value : {};
    return {
      seasonId: typeof saved.seasonId === "string" ? saved.seasonId : "",
      startedAt: Number.isSafeInteger(saved.startedAt) && saved.startedAt > 0 ? saved.startedAt : 0,
      trophies: boundedInteger(saved.trophies, maxTrophies),
      bestTrophies: boundedInteger(saved.bestTrophies, maxTrophies),
      bestRunScore: boundedInteger(saved.bestRunScore, 10_000_000_000),
      lastRunScore: boundedInteger(saved.lastRunScore, 10_000_000_000),
      played: saved.played === true || boundedInteger(saved.bestRunScore, 10_000_000_000) > 0 ||
        boundedInteger(saved.lastRunScore, 10_000_000_000) > 0 ||
        boundedInteger(saved.trophies, maxTrophies) > 0,
      lastTrophyChange: Number.isSafeInteger(saved.lastTrophyChange)
        ? Math.max(-100, Math.min(100, saved.lastTrophyChange))
        : 0,
      history: normalizeHistory(saved.history, maxTrophies),
      rewardedIds: Array.isArray(saved.rewardedIds)
        ? [...new Set(saved.rewardedIds.filter((id) => typeof id === "string" && /^[a-z0-9_-]{1,80}$/i.test(id)))].slice(0, 100)
        : []
    };
  }

  function archiveSeason(progress, now, season, maxTrophies, aiPlayers) {
    if (!progress.seasonId || !progress.startedAt ||
      progress.startedAt + season.durationDays * DAY_MS > now ||
      !progress.played) return progress.history;
    const config = { season, maxTrophies, aiPlayers };
    const endAt = progress.startedAt + season.durationDays * DAY_MS;
    const place = (scope) => 1 + aiTrophies(scope, config, progress, endAt)
      .filter((player) => player.trophies >= progress.trophies).length;
    const historyEntry = {
      seasonId: progress.seasonId,
      endedAt: endAt,
      trophies: progress.trophies,
      nationalPlace: place("national"),
      globalPlace: place("global")
    };
    return [...progress.history.filter((entry) => entry.seasonId !== progress.seasonId), historyEntry].slice(-12);
  }

  function advanceSeason(value, now, season, maxTrophies, aiPlayers = null) {
    const progress = normalizeProgress(value, maxTrophies);
    const durationMs = season.durationDays * DAY_MS;
    const configuredStart = typeof season.startsAt === "string"
      ? Date.parse(season.startsAt)
      : season.startsAt;
    if (Number.isSafeInteger(durationMs) && durationMs > 0 &&
      Number.isSafeInteger(configuredStart) && configuredStart > 0) {
      const elapsedSeasons = Math.max(0, Math.floor((now - configuredStart) / durationMs));
      const startedAt = configuredStart + elapsedSeasons * durationMs;
      const seasonId = `${season.id}-${startedAt}`;
      if (progress.seasonId === seasonId && progress.startedAt === startedAt) return progress;
      const history = aiPlayers
        ? archiveSeason(progress, startedAt, season, maxTrophies, aiPlayers)
        : progress.history;
      return {
        ...progress,
        history,
        seasonId,
        startedAt,
        trophies: 0,
        bestTrophies: 0,
        bestRunScore: 0,
        lastRunScore: 0,
        played: false,
        lastTrophyChange: 0,
        rewardedIds: []
      };
    }
    if (!progress.startedAt || !Number.isSafeInteger(durationMs) || durationMs <= 0) {
      return {
        ...progress,
        seasonId: season.id,
        startedAt: now,
        trophies: 0,
        bestTrophies: 0,
        bestRunScore: 0,
        lastRunScore: 0,
        played: false,
        lastTrophyChange: 0,
        rewardedIds: []
      };
    }
    if (now < progress.startedAt + durationMs) {
      return { ...progress, seasonId: season.id };
    }
    const elapsedSeasons = Math.floor((now - progress.startedAt) / durationMs);
    const history = aiPlayers
      ? archiveSeason(progress, now, season, maxTrophies, aiPlayers)
      : progress.history;
    return {
      ...progress,
      history,
      seasonId: season.id,
      startedAt: progress.startedAt + elapsedSeasons * durationMs,
      trophies: 0,
      bestTrophies: 0,
      bestRunScore: 0,
      lastRunScore: 0,
      played: false,
      lastTrophyChange: 0,
      rewardedIds: []
    };
  }

  function currentDivision(divisions, trophies) {
    return [...divisions]
      .sort((left, right) => left.minTrophies - right.minTrophies)
      .filter((division) => division.minTrophies <= trophies)
      .at(-1) || divisions[0];
  }

  function seasonProgress(progress, season, now) {
    if (!progress.startedAt) return 0;
    return Math.max(0, Math.min(1, (now - progress.startedAt) / (season.durationDays * DAY_MS)));
  }

  function aiTrophies(scope, config, progress, now) {
    const players = config.aiPlayers[scope];
    const elapsed = seasonProgress(progress, config.season, now);
    return players.map((player) => ({
      id: player.id,
      username: player.name,
      trophies: Math.min(config.maxTrophies, Math.floor(
        config.maxTrophies * player.ratio * Math.pow(elapsed, player.curve)
      )),
      isAi: true
    }));
  }

  function runScoreTargets(bestRunScore, progress, scope) {
    const multipliers = scope === "global" ? GLOBAL_RUN_MULTIPLIERS : NATIONAL_RUN_MULTIPLIERS;
    const referenceScore = Math.max(10_000, boundedInteger(bestRunScore, 10_000_000_000));
    const elapsed = 0.15 + 0.85 * Math.max(0, Math.min(1, progress));
    return multipliers.map((multiplier, index) =>
      Math.floor(referenceScore * multiplier * Math.pow(elapsed, RUN_CURVES[index]))
    );
  }

  function recordRun(value, runScore, now, config) {
    const progress = advanceSeason(value, now, config.season, config.maxTrophies, config.aiPlayers);
    if (!Number.isSafeInteger(runScore) || runScore < 0) {
      return { progress, trophyChange: 0, placement: null, seasonAdvanced: progress.startedAt !== value?.startedAt };
    }
    const elapsed = seasonProgress(progress, config.season, now);
    const targets = runScoreTargets(progress.bestRunScore, elapsed, "national");
    const placement = 1 + targets.filter((target) => target > runScore).length;
    const trophies = Math.min(config.maxTrophies, progress.trophies + Math.floor(runScore / 700) * 5);
    return {
      progress: {
        ...progress,
        trophies,
        bestTrophies: Math.max(progress.bestTrophies, trophies),
        bestRunScore: Math.max(progress.bestRunScore, runScore),
        lastRunScore: runScore,
        played: true,
        lastTrophyChange: trophies - progress.trophies
      },
      trophyChange: trophies - progress.trophies,
      placement,
      seasonAdvanced: progress.startedAt !== value?.startedAt
    };
  }

  globalThis.NeonLeague = Object.freeze({
    advanceSeason,
    aiTrophies,
    currentDivision,
    normalizeProgress,
    recordRun,
    runScoreTargets,
    seasonProgress
  });
})();
