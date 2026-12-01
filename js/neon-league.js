(() => {
  const DAY_MS = 24 * 60 * 60 * 1000;
  const NATIONAL_RUN_MULTIPLIERS = [0.2, 0.45, 0.8, 1.5, 5];
  const GLOBAL_RUN_MULTIPLIERS = [0.4, 0.7, 1.2, 2, 6];
  const RUN_CURVES = [1.6, 1.35, 1.15, 0.95, 0.8];
  const POINTS_BY_PLACE = [40, 30, 20, 10, 5, -15];

  function boundedInteger(value, maximum) {
    return Number.isSafeInteger(value) && value >= 0 ? Math.min(value, maximum) : 0;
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
      lastTrophyChange: Number.isSafeInteger(saved.lastTrophyChange)
        ? Math.max(-100, Math.min(100, saved.lastTrophyChange))
        : 0,
      rewardedIds: Array.isArray(saved.rewardedIds)
        ? [...new Set(saved.rewardedIds.filter((id) => typeof id === "string" && /^[a-z0-9_-]{1,80}$/i.test(id)))]
        : []
    };
  }

  function advanceSeason(value, now, season, maxTrophies) {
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
      return {
        ...progress,
        seasonId,
        startedAt,
        trophies: 0,
        bestTrophies: 0,
        bestRunScore: 0,
        lastRunScore: 0,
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
        lastTrophyChange: 0,
        rewardedIds: []
      };
    }
    if (now < progress.startedAt + durationMs) {
      return { ...progress, seasonId: season.id };
    }
    const elapsedSeasons = Math.floor((now - progress.startedAt) / durationMs);
    return {
      ...progress,
      seasonId: season.id,
      startedAt: progress.startedAt + elapsedSeasons * durationMs,
      trophies: 0,
      bestTrophies: 0,
      bestRunScore: 0,
      lastRunScore: 0,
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
    const progress = advanceSeason(value, now, config.season, config.maxTrophies);
    if (!Number.isSafeInteger(runScore) || runScore < 0) {
      return { progress, trophyChange: 0, placement: null, seasonAdvanced: progress.startedAt !== value?.startedAt };
    }
    const elapsed = seasonProgress(progress, config.season, now);
    const targets = runScoreTargets(progress.bestRunScore, elapsed, "national");
    const placement = 1 + targets.filter((target) => target > runScore).length;
    const trophyChange = POINTS_BY_PLACE[placement - 1];
    const trophies = Math.max(0, Math.min(config.maxTrophies, progress.trophies + trophyChange));
    return {
      progress: {
        ...progress,
        trophies,
        bestTrophies: Math.max(progress.bestTrophies, trophies),
        bestRunScore: Math.max(progress.bestRunScore, runScore),
        lastRunScore: runScore,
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
