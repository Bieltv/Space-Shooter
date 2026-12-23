const JSON_HEADERS = { "content-type": "application/json; charset=utf-8" };
const FIREBASE_AUTH_URL = "https://identitytoolkit.googleapis.com/v1";
const FIREBASE_TOKEN_URL = "https://securetoken.googleapis.com/v1";
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GOOGLE_SCOPE = "https://www.googleapis.com/auth/datastore";
const MAX_ACCOUNT_BYTES = 600_000;
const ADMIN_SESSION_TTL_MS = 15 * 60 * 1000;
const MAX_CURRENCY_BALANCE = 10_000_000_000;
const MAX_GAME_SCORE = 10_000_000_000;
const SPECIAL_SKIN_ELIMINATION_IDS = new Set([
  "ship-popstar-white",
  "ship-special-flame",
  "ship-special-ice",
  "ship-special-void",
  "ship-special-explosive",
  "ship-popstar-pink",
  "ship-popstar-blue",
  "ship-popstar-green",
  "ship-year-end-2027"
]);
const CLAN_PAGE_SIZE = 50;
const CLAN_AI_BATCH_SIZE = 40;
const CLAN_AI_TOTAL_LIMIT = 100_000_000;
const CLAN_INACTIVITY_WARNING_MS = 5 * 24 * 60 * 60 * 1000;
const CLAN_INACTIVITY_KICK_MS = 7 * 24 * 60 * 60 * 1000;
const CLAN_PUBLIC_RELEASE_AT = Date.parse("2027-01-01T00:00:00-03:00");
const MONEY_VOID_SCHEMA = 2;
const MONEY_VOID_SCALE = 100;
const MAX_MONEY_VOID_CENTS = MAX_CURRENCY_BALANCE * MONEY_VOID_SCALE;
const NEON_STORE_DIAMOND_PACKAGES = {
  "diamonds-100": { diamonds: 100, priceMoneyVoidCents: 799 },
  "diamonds-500": { diamonds: 500, priceMoneyVoidCents: 2199 },
  "diamonds-1000": { diamonds: 1000, priceMoneyVoidCents: 4899 },
  "diamonds-2500": { diamonds: 2500, priceMoneyVoidCents: 9599 },
  "diamonds-4500": { diamonds: 4500, priceMoneyVoidCents: 25099 },
  "diamonds-7800": { diamonds: 7800, priceMoneyVoidCents: 54099 }
};
const NEON_STORE_DIAMOND_BONUS_PERCENT = 15;
const NEON_STORE_MONTHLY_DIAMOND_TARGET = 80_000;
const NEON_STORE_PASS_PRICE_CENTS = 6200;
const NEON_PASS_START_AT = Date.parse("2027-01-01T00:00:00-03:00");
const NEON_PASS_SEASON_ID = "solar-system-2027";
const BANK_MONTHLY_SALARY_CENTS = 85_000;
const BANK_MONTHLY_WORK_DAYS = 25;
const BANK_DAILY_ATTEMPT_LIMIT = 10;
const BANK_ERROR_PENALTY_CENTS = 500;
const BANK_ACCURACY_REWARD_CENTS = 10_000;
const BANK_ACCURACY_COOLDOWN_MS = 6 * 60 * 60 * 1000;
const ADM_BALANCE = MAX_CURRENCY_BALANCE;
const CREATOR_BADGE_ID = "creator-official";
const CREATOR_DIAMOND_BONUS = 5_000;
const CREATOR_PREVIEW_LEAD_MS = 15 * 24 * 60 * 60 * 1000;
const CREATOR_DIAMOND_SKIN_IDS = ["ship-neon-pink", "shield-gray-dark", "shot-led"];
const CREATOR_SKIN_CAMPAIGNS = [
  {
    id: "year-end-pack-2027",
    startsAt: "2026-12-01T00:00:00-03:00",
    endsAt: "2027-01-01T00:00:00-03:00",
    skinIds: ["ship-year-end-2027", "shield-new-era", "shot-fireworks"]
  },
  {
    id: "special-box-2026",
    startsAt: "2026-12-08T00:00:00-03:00",
    endsAt: "2026-12-25T00:00:00-03:00",
    skinIds: ["ship-special-flame", "ship-special-ice", "ship-special-void", "ship-special-explosive"]
  },
  {
    id: "stars-drop-2027",
    startsAt: "2027-01-01T00:00:00-03:00",
    endsAt: "2027-01-15T00:00:00-03:00",
    skinIds: [
      "ship-saturn", "shield-saturn-rings", "shot-saturn-ice",
      "ship-uranus", "shield-uranus-ring", "shot-uranus-rock",
      "ship-neptune", "shield-neptune-rings", "shot-neptune-diamond",
      "ship-venus", "shield-venus-glow", "shot-venus-asteroids"
    ]
  }
];
const PUBLIC_NAME_COLORS = new Set(["black", "white", "gray", "purple", "green", "yellow", "blue", "gold"]);

function jsonResponse(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), { status, headers: { ...JSON_HEADERS, ...headers } });
}

function boundedInteger(value, maximum) {
  return Number.isSafeInteger(value) && value >= 0 ? Math.min(value, maximum) : 0;
}

function encodeBase64Url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

function encodeTextBase64Url(value) {
  return encodeBase64Url(new TextEncoder().encode(value));
}

function decodeBase64(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(normalized);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function pemToBytes(value) {
  const body = value.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g, "");
  return decodeBase64(body);
}

function firestoreValue(value) {
  if (value === null) return { nullValue: null };
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error("Non-finite account value.");
    return Number.isSafeInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value };
  }
  if (Array.isArray(value)) return { arrayValue: { values: value.map(firestoreValue) } };
  if (typeof value === "object") {
    return { mapValue: { fields: Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, firestoreValue(child)])
    ) } };
  }
  throw new Error("Unsupported account value.");
}

function fromFirestoreValue(value) {
  if ("nullValue" in value) return null;
  if ("stringValue" in value) return value.stringValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("timestampValue" in value) return Date.parse(value.timestampValue);
  if ("arrayValue" in value) return (value.arrayValue.values || []).map(fromFirestoreValue);
  if ("mapValue" in value) return fromFirestoreFields(value.mapValue.fields || {});
  return null;
}

function fromFirestoreFields(fields = {}) {
  return Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, fromFirestoreValue(value)]));
}

async function digestHex(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function projectRoot(env) {
  return `projects/${env.FIREBASE_PROJECT_ID}/databases/(default)/documents`;
}

function firestoreUrl(env, path = "") {
  return `https://firestore.googleapis.com/v1/${projectRoot(env)}${path}`;
}

async function googleAccessToken(env) {
  if (!env.FIREBASE_SERVICE_ACCOUNT_EMAIL || !env.FIREBASE_PRIVATE_KEY) {
    throw new Error("Worker Firebase service-account secrets are not configured.");
  }
  const now = Math.floor(Date.now() / 1000);
  const unsignedToken = `${encodeTextBase64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }))}.${encodeTextBase64Url(JSON.stringify({
    iss: env.FIREBASE_SERVICE_ACCOUNT_EMAIL,
    scope: GOOGLE_SCOPE,
    aud: GOOGLE_TOKEN_URL,
    iat: now,
    exp: now + 3600
  }))}`;
  const privateKey = await crypto.subtle.importKey(
    "pkcs8",
    pemToBytes(env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    privateKey,
    new TextEncoder().encode(unsignedToken)
  );
  const assertion = `${unsignedToken}.${encodeBase64Url(new Uint8Array(signature))}`;
  const response = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion
    })
  });
  const payload = await response.json();
  if (!response.ok || typeof payload.access_token !== "string") {
    throw new Error("Could not obtain Firebase access token.");
  }
  return payload.access_token;
}

async function firebaseAuth(env, method, payload) {
  if (!env.FIREBASE_API_KEY) throw new Error("Firebase Web API key is not configured in the Worker.");
  const response = await fetch(`${FIREBASE_AUTH_URL}/accounts:${method}?key=${encodeURIComponent(env.FIREBASE_API_KEY)}`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify(payload)
  });
  const result = await response.json();
  if (!response.ok) {
    const error = new Error(result.error?.message || "Firebase Authentication request failed.");
    error.status = response.status;
    throw error;
  }
  return result;
}

async function firebaseRequest(env, token, path, init = {}) {
  const response = await fetch(firestoreUrl(env, path), {
    ...init,
    headers: {
      authorization: `Bearer ${token}`,
      ...(init.body ? JSON_HEADERS : {}),
      ...init.headers
    }
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.error?.message || "Firestore request failed.");
    error.status = response.status;
    throw error;
  }
  return result;
}

async function getProfileDocument(env, uid, accessToken) {
  try {
    const document = await firebaseRequest(env, accessToken, `/users/${encodeURIComponent(uid)}`);
    return {
      profile: fromFirestoreFields(document.fields),
      updateTime: document.updateTime
    };
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

async function getProfile(env, uid, accessToken) {
  const document = await getProfileDocument(env, uid, accessToken);
  return document?.profile || null;
}

function validateUsername(value) {
  if (typeof value !== "string") return null;
  const username = value.trim();
  return /^[\p{L}\p{N}_-]{3,20}$/u.test(username) ? username : null;
}

function sanitizeFavoriteSkins(value) {
  const favorites = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  return Object.fromEntries(["ship", "shield", "shot"].map((category) => [
    category,
    Array.isArray(favorites[category])
      ? [...new Set(favorites[category].filter((id) =>
        typeof id === "string" && /^[a-z0-9_-]{1,80}$/i.test(id)))].slice(0, 12)
      : []
  ]));
}

function sanitizeSpecialSkinEliminations(value) {
  const saved = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  return Object.fromEntries([...SPECIAL_SKIN_ELIMINATION_IDS].map((skinId) => [
    skinId,
    boundedInteger(saved[skinId], MAX_GAME_SCORE)
  ]));
}

function sanitizeGameState(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const state = structuredClone(value);
  delete state.password;
  delete state.passwordHash;
  delete state.passwordSalt;
  delete state.refreshToken;
  delete state.idToken;
  delete state.cloudAuth;
  delete state.email;
  delete state.admEnabled;
  delete state.admPassGiftCount;
  delete state.creatorOfficial;
  state.rankedModeUnlocked = state.rankedModeUnlocked === true;
  state.favoriteSkins = sanitizeFavoriteSkins(state.favoriteSkins);
  state.specialSkinEliminations = sanitizeSpecialSkinEliminations(state.specialSkinEliminations);
  state.coins = boundedInteger(state.coins, MAX_CURRENCY_BALANCE);
  state.skillCards = boundedInteger(state.skillCards, MAX_CURRENCY_BALANCE);
  state.lastBreathLevel = Number.isSafeInteger(state.lastBreathLevel)
    ? Math.max(1, Math.min(13, state.lastBreathLevel))
    : 1;
  state.lastBreathCardGranted = state.lastBreathCardGranted === true;
  state.diamonds = boundedInteger(state.diamonds, MAX_CURRENCY_BALANCE);
  const savedMoneyVoid = boundedInteger(state.moneyVoid, MAX_MONEY_VOID_CENTS);
  state.moneyVoid = state.moneyVoidSchema === MONEY_VOID_SCHEMA
    ? savedMoneyVoid
    : boundedInteger(savedMoneyVoid * MONEY_VOID_SCALE, MAX_MONEY_VOID_CENTS);
  state.moneyVoidSchema = MONEY_VOID_SCHEMA;
  state.premiumPassVouchers = boundedInteger(state.premiumPassVouchers, MAX_CURRENCY_BALANCE);
  state.neonStoreDiamondCredits = boundedInteger(state.neonStoreDiamondCredits, MAX_CURRENCY_BALANCE);
  state.giantRouletteTickets = boundedInteger(state.giantRouletteTickets, Number.MAX_SAFE_INTEGER);
  state.clanCoinsSpent = boundedInteger(state.clanCoinsSpent, MAX_CURRENCY_BALANCE);
  state.bestScore = boundedInteger(state.bestScore, MAX_GAME_SCORE);
  const ranked = state.rankedLeague && typeof state.rankedLeague === "object" &&
    !Array.isArray(state.rankedLeague) ? state.rankedLeague : {};
  state.rankedLeague = {
    seasonId: typeof ranked.seasonId === "string" && /^[a-z0-9-]{1,80}$/i.test(ranked.seasonId) ? ranked.seasonId : "",
    startedAt: Number.isSafeInteger(ranked.startedAt) && ranked.startedAt > 0 ? ranked.startedAt : 0,
    trophies: boundedInteger(ranked.trophies, 3400),
    bestTrophies: boundedInteger(ranked.bestTrophies, 3400),
    bestRunScore: boundedInteger(ranked.bestRunScore, MAX_GAME_SCORE),
    lastRunScore: boundedInteger(ranked.lastRunScore, MAX_GAME_SCORE),
    played: ranked.played === true || boundedInteger(ranked.bestRunScore, MAX_GAME_SCORE) > 0 ||
      boundedInteger(ranked.lastRunScore, MAX_GAME_SCORE) > 0 ||
      boundedInteger(ranked.trophies, 3400) > 0,
    lastTrophyChange: Number.isSafeInteger(ranked.lastTrophyChange) ? Math.max(-100, Math.min(100, ranked.lastTrophyChange)) : 0,
    history: Array.isArray(ranked.history)
      ? ranked.history.filter((entry) => entry && typeof entry.seasonId === "string" &&
        /^[a-z0-9-]{1,100}$/i.test(entry.seasonId) &&
        Number.isSafeInteger(entry.endedAt) && entry.endedAt > 0 &&
        Number.isSafeInteger(entry.trophies) && entry.trophies >= 0 &&
        Number.isSafeInteger(entry.nationalPlace) && entry.nationalPlace > 0 &&
        Number.isSafeInteger(entry.globalPlace) && entry.globalPlace > 0)
        .map((entry) => ({
          seasonId: entry.seasonId,
          endedAt: entry.endedAt,
          trophies: boundedInteger(entry.trophies, 3400),
          nationalPlace: Math.min(entry.nationalPlace, 1000),
          globalPlace: Math.min(entry.globalPlace, 1000)
        })).slice(-12)
      : [],
    rewardedIds: Array.isArray(ranked.rewardedIds) ? [...new Set(ranked.rewardedIds.filter((id) => typeof id === "string" && /^[a-z0-9_-]{1,80}$/i.test(id)))].slice(0, 100) : []
  };
  state.rankedProfileVisible = state.rankedProfileVisible === true;
  state.battlePassCollectionVisible = state.battlePassCollectionVisible !== false;
  state.passPresalePurchases = Array.isArray(state.passPresalePurchases)
    ? [...new Set(state.passPresalePurchases.filter((seasonId) =>
      typeof seasonId === "string" && /^[a-z0-9-]{1,80}$/i.test(seasonId)))].slice(-20)
    : [];
  if (state.battlePass && typeof state.battlePass === "object" && !Array.isArray(state.battlePass)) {
    const pass = state.battlePass;
    state.battlePass = {
      ...pass,
      extraTokens: boundedInteger(pass.extraTokens, 14),
      ...(pass.seasonProgress && typeof pass.seasonProgress === "object" &&
        !Array.isArray(pass.seasonProgress)
        ? {
          seasonProgress: Object.fromEntries(Object.entries(pass.seasonProgress)
            .filter(([, progress]) => progress && typeof progress === "object" && !Array.isArray(progress))
            .map(([seasonId, progress]) => [seasonId, {
              ...progress,
              extraTokens: boundedInteger(progress.extraTokens, 14)
            }]))
        }
        : {})
    };
  }
  const rankedWeeklyMissions = state.rankedWeeklyMissions && typeof state.rankedWeeklyMissions === "object" &&
    !Array.isArray(state.rankedWeeklyMissions) ? state.rankedWeeklyMissions : {};
  const rankedMissionIds = new Set(["play-one", "play-five", "score-3500", "score-15000"]);
  state.rankedWeeklyMissions = {
    weekId: typeof rankedWeeklyMissions.weekId === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rankedWeeklyMissions.weekId)
      ? rankedWeeklyMissions.weekId : "",
    matches: boundedInteger(rankedWeeklyMissions.matches, 1000),
    score: boundedInteger(rankedWeeklyMissions.score, MAX_GAME_SCORE),
    rewardedIds: Array.isArray(rankedWeeklyMissions.rewardedIds)
      ? [...new Set(rankedWeeklyMissions.rewardedIds.filter((id) => rankedMissionIds.has(id)))].slice(0, 4)
      : []
  };
  state.ownedProfileFrames = [...new Set([
    "default_cyan",
    "cyber_matrix",
    "solar_earth_banner",
    ...(Array.isArray(state.ownedProfileFrames)
      ? state.ownedProfileFrames.filter((id) =>
        ["default_cyan", "cyber_matrix", "aurora_boreal", "sol_e_terra", "solar_earth_banner", "popstar_pack_rgb", "newyear-fireworks", "feliz-navidad-2026"].includes(id))
      : [])
  ])];
  state.equippedProfileFrame = state.ownedProfileFrames.includes(state.equippedProfileFrame)
    ? state.equippedProfileFrame : "default_cyan";
  state.eventProgress = state.eventProgress && typeof state.eventProgress === "object" &&
    !Array.isArray(state.eventProgress)
    ? Object.fromEntries(Object.entries(state.eventProgress)
      .filter(([eventId, score]) => typeof eventId === "string" && Number.isSafeInteger(score) && score >= 0)
      .map(([eventId, score]) => [eventId, boundedInteger(score, MAX_GAME_SCORE)]))
    : {};
  state.eventPhaseProgress = state.eventPhaseProgress &&
    typeof state.eventPhaseProgress === "object" && !Array.isArray(state.eventPhaseProgress)
    ? Object.fromEntries(Object.entries(state.eventPhaseProgress)
      .filter(([eventId, phase]) => /^[a-z0-9_-]{1,80}$/i.test(eventId) &&
        Number.isSafeInteger(phase) && phase >= 0)
      .map(([eventId, phase]) => [eventId, Math.min(phase, 11)]))
    : {};
  const shipSkills = state.shipSkills && typeof state.shipSkills === "object" &&
    !Array.isArray(state.shipSkills) ? state.shipSkills : {};
  state.shipSkills = Object.fromEntries(Object.entries(shipSkills)
    .filter(([skinId, skillId]) => /^[a-z0-9_-]{1,80}$/i.test(skinId) &&
      skillId === "last-breath"));
  const normalizeLoginEventProgress = (progress, maxRewards) => {
    const claimedDays = new Set(Array.isArray(progress?.claimedDays)
      ? progress.claimedDays.filter((day) => Number.isSafeInteger(day) && day >= 1 && day <= maxRewards)
      : []);
    const contiguousDays = [];
    for (let day = 1; day <= maxRewards && claimedDays.has(day); day += 1) contiguousDays.push(day);
    return {
      claimedDays: contiguousDays,
      lastClaimDate: typeof progress?.lastClaimDate === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(progress.lastClaimDate) ? progress.lastClaimDate : ""
    };
  };
  state.neonLoginEventProgress = normalizeLoginEventProgress(state.neonLoginEventProgress, 15);
  state.neonSolarLoginEventProgress = normalizeLoginEventProgress(state.neonSolarLoginEventProgress, 20);
  state.closeCallRetryAt = Number.isSafeInteger(state.closeCallRetryAt) &&
    state.closeCallRetryAt > 0 ? state.closeCallRetryAt : 0;
  if (state.weeklyCompetition && typeof state.weeklyCompetition === "object" &&
      !Array.isArray(state.weeklyCompetition)) {
    state.weeklyCompetition = {
      ...state.weeklyCompetition,
      score: boundedInteger(state.weeklyCompetition.score, MAX_GAME_SCORE),
      aiScores: Array.isArray(state.weeklyCompetition.aiScores)
        ? state.weeklyCompetition.aiScores
          .filter((score) => Number.isSafeInteger(score) && score >= 0)
          .slice(0, 5)
          .map((score) => boundedInteger(score, MAX_GAME_SCORE))
        : []
    };
  }
  state.weeklyHistory = Array.isArray(state.weeklyHistory)
    ? state.weeklyHistory.filter((week) => week && /^\d{4}-\d{2}-\d{2}$/.test(week.weekId) &&
      Number.isSafeInteger(week.score) && week.score >= 0 && Array.isArray(week.aiScores) &&
      week.aiScores.every((score) => Number.isSafeInteger(score) && score >= 0))
      .map((week) => ({
        ...week,
        score: boundedInteger(week.score, MAX_GAME_SCORE),
        aiScores: week.aiScores.map((score) => boundedInteger(score, MAX_GAME_SCORE))
      })).slice(-8)
    : [];
  if (!Array.isArray(state.ownedSkins)) state.ownedSkins = [];
  state.equippedBadges = Array.isArray(state.equippedBadges)
    ? [...new Set(state.equippedBadges.filter((id) => typeof id === "string" && /^[a-z0-9-]{1,60}$/i.test(id)))].slice(0, 3)
    : [];
  if (!state.badges || typeof state.badges !== "object" || Array.isArray(state.badges)) state.badges = {};
  state.badges = Object.fromEntries(Object.entries(state.badges)
    .filter(([id, earnedAt]) => /^[a-z0-9-]{1,60}$/i.test(id) &&
      Number.isSafeInteger(earnedAt) && earnedAt > 0));
  const serialized = JSON.stringify(state);
  if (new TextEncoder().encode(serialized).length > MAX_ACCOUNT_BYTES) {
    throw new Error("Account data exceeds the allowed size.");
  }
  return state;
}

function publicNameColor(profile) {
  const color = PUBLIC_NAME_COLORS.has(profile.nameColor) ? profile.nameColor : "gray";
  if (["black", "white", "gray"].includes(color)) return color;
  const state = profile.state && typeof profile.state === "object" ? profile.state : {};
  const owned = Array.isArray(state.ownedNameColors) ? state.ownedNameColors : [];
  if (color === "gold") {
    const adminGifted = Array.isArray(state.inbox?.rewards) && state.inbox.rewards.some((reward) =>
      reward?.source === "admin" && reward.type === "name-color" &&
      reward.color === "gold" && reward.claimed === true);
    const earnedInPass = state.battlePass?.premium === true &&
      Array.isArray(state.battlePass.premiumClaimed) &&
      state.battlePass.premiumClaimed.includes(25);
    return earnedInPass || profile.admEnabled === true ||
      ["provisional", "permanent"].includes(profile.adminRole) || adminGifted
      ? "gold"
      : "gray";
  }
  return owned.includes(color) ? color : "gray";
}

function ownedBattlePassSeasonIds(state, profileBadges = {}) {
  const battlePass = state.battlePass && typeof state.battlePass === "object" ? state.battlePass : {};
  const seasonProgress = battlePass.seasonProgress && typeof battlePass.seasonProgress === "object"
    ? battlePass.seasonProgress
    : {};
  const normalizeSeasonId = (seasonId) => seasonId === "neon-2026" ? "neon-pass-2026" : seasonId;
  const ownedSeasons = new Set(
    Object.entries(seasonProgress)
      .filter(([, progress]) => progress?.premium === true)
      .map(([seasonId]) => normalizeSeasonId(seasonId))
  );
  const currentSeasonId = typeof battlePass.seasonId === "string" && battlePass.seasonId
    ? battlePass.seasonId
    : "neon-pass-2026";
  if (battlePass.premium === true) ownedSeasons.add(normalizeSeasonId(currentSeasonId));
  for (const seasonId of Array.isArray(state.passPresalePurchases) ? state.passPresalePurchases : []) {
    if (typeof seasonId === "string") ownedSeasons.add(normalizeSeasonId(seasonId));
  }
  if (state.passPresalePurchased === true || profileBadges["pre-pass-2026"] || state.badges?.["pre-pass-2026"]) {
    ownedSeasons.add("neon-pass-2026");
  }
  return [...ownedSeasons];
}

function publicProfile(profile) {
  const state = profile.state && typeof profile.state === "object" ? profile.state : {};
  const battlePassCollectionVisible = state.battlePassCollectionVisible !== false;
  return {
    uid: profile.uid,
    playerId: profile.playerId || (profile.uid ? `NV-${profile.uid.slice(0, 8).toUpperCase()}` : ""),
    username: profile.username,
    nameColor: publicNameColor(profile),
    adminRole: ["provisional", "permanent"].includes(profile.adminRole) ? profile.adminRole : null,
    adminApprovedAt: Number.isSafeInteger(profile.adminApprovedAt) ? profile.adminApprovedAt : null,
    admEnabled: profile.admEnabled === true,
    creatorOfficial: profile.creatorOfficial === true,
    usernameChangedAt: Number.isSafeInteger(profile.usernameChangedAt) ? profile.usernameChangedAt : 0,
    bestScore: boundedInteger(profile.bestScore, MAX_GAME_SCORE),
    badges: profile.badges && typeof profile.badges === "object" ? profile.badges : {},
    equippedBadges: Array.isArray(profile.equippedBadges) ? profile.equippedBadges : [],
    rankedLeague: state.rankedProfileVisible === true && state.rankedLeague
      ? {
        seasonId: typeof state.rankedLeague.seasonId === "string" &&
          /^[a-z0-9-]{1,80}$/i.test(state.rankedLeague.seasonId) ? state.rankedLeague.seasonId : "",
        startedAt: Number.isSafeInteger(state.rankedLeague.startedAt) && state.rankedLeague.startedAt > 0
          ? state.rankedLeague.startedAt : 0,
        trophies: boundedInteger(state.rankedLeague.trophies, 3400),
        played: state.rankedLeague.played === true ||
          Number.isSafeInteger(state.rankedLeague.bestRunScore) && state.rankedLeague.bestRunScore > 0 ||
          Number.isSafeInteger(state.rankedLeague.lastRunScore) && state.rankedLeague.lastRunScore > 0 ||
          Number.isSafeInteger(state.rankedLeague.trophies) && state.rankedLeague.trophies > 0,
        history: Array.isArray(state.rankedLeague.history)
          ? state.rankedLeague.history.filter((entry) => entry && typeof entry.seasonId === "string" &&
            /^[a-z0-9-]{1,100}$/i.test(entry.seasonId) &&
            Number.isSafeInteger(entry.endedAt) && entry.endedAt > 0 &&
            Number.isSafeInteger(entry.nationalPlace) && entry.nationalPlace > 0 &&
            Number.isSafeInteger(entry.globalPlace) && entry.globalPlace > 0)
            .map((entry) => ({
              seasonId: entry.seasonId,
              endedAt: entry.endedAt,
              trophies: boundedInteger(entry.trophies, 3400),
              nationalPlace: Math.min(entry.nationalPlace, 1000),
              globalPlace: Math.min(entry.globalPlace, 1000)
            })).slice(-12)
          : []
      }
      : null,
    equippedProfileFrame: state.ownedProfileFrames?.includes(state.equippedProfileFrame)
      ? state.equippedProfileFrame : "default_cyan",
    battlePassCollectionVisible,
    ownedBattlePassSeasons: battlePassCollectionVisible
      ? ownedBattlePassSeasonIds(state, profile.badges)
      : [],
    region: typeof profile.region === "string" ? profile.region : "",
    createdAt: profile.createdAt
  };
}

function adminRoleForProfile(profile) {
  if (!profile || profile.banned === true) return null;
  if (profile?.admEnabled === true) return "permanent";
  return ["provisional", "permanent"].includes(profile?.adminRole) ? profile.adminRole : null;
}

async function activateAdm(request, env, uid) {
  if (typeof env.ADM_ACTIVATION_CODE !== "string" || env.ADM_ACTIVATION_CODE.length < 24) {
    return jsonResponse({ error: "Ativação ADM indisponível." }, 503);
  }
  const body = await request.json();
  if (typeof body.code !== "string" ||
      body.code.trim().toUpperCase() !== env.ADM_ACTIVATION_CODE.toUpperCase()) {
    return jsonResponse({ error: "Código ADM inválido." }, 401);
  }
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const document = await getProfileDocument(env, uid, accessToken);
    if (!document || document.profile.banned === true) {
      return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    }
    if (document.profile.admEnabled === true) {
      return jsonResponse({
        profile: publicProfile(document.profile),
        state: document.profile.state || {},
        alreadyActive: true
      });
    }
    const now = Date.now();
    const profile = {
      ...document.profile,
      admEnabled: true,
      admActivatedAt: now,
      badges: { ...(document.profile.badges || {}), "admin-account": now },
      updatedAt: now
    };
    const state = {
      ...(profile.state && typeof profile.state === "object" ? profile.state : {}),
      coins: ADM_BALANCE,
      diamonds: ADM_BALANCE,
      admPassGiftCount: Number.isSafeInteger(profile.state?.friendPassGiftCount) &&
        profile.state.friendPassGiftCount >= 0
        ? profile.state.friendPassGiftCount
        : 0,
      badges: { ...(profile.state?.badges || {}), "admin-account": now }
    };
    profile.state = state;
    try {
      await writeProfile(env, profile, accessToken, false, { updateTime: document.updateTime });
      return jsonResponse({ profile: publicProfile(profile), state });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not activate ADM after concurrent changes.");
}

async function changeUsername(request, env, uid) {
  const body = await request.json();
  const username = validateUsername(body.username);
  if (!username) return jsonResponse({ error: "Informe um nome válido entre 3 e 20 caracteres." }, 400);
  const accessToken = await googleAccessToken(env);
  const normalizedName = username.toLocaleLowerCase("pt-BR");
  const cooldown = 30 * 24 * 60 * 60 * 1000;
  const newUsernameDocumentId = await digestHex(normalizedName);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const document = await getProfileDocument(env, uid, accessToken);
    if (!document || document.profile.banned === true) {
      return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    }
    const profile = document.profile;
    if ((profile.normalizedName || profile.username.toLocaleLowerCase("pt-BR")) === normalizedName) {
      return jsonResponse({ error: "Escolha um nome diferente do atual." }, 400);
    }
    const now = Date.now();
    if (Number.isSafeInteger(profile.usernameChangedAt) && profile.usernameChangedAt > 0 &&
        now - profile.usernameChangedAt < cooldown) {
      return jsonResponse({
        error: "Você só pode mudar o nome uma vez a cada 30 dias.",
        nextUsernameChangeAt: profile.usernameChangedAt + cooldown
      }, 409);
    }
    const oldName = profile.normalizedName || profile.username.toLocaleLowerCase("pt-BR");
    const oldUsernameDocumentId = await digestHex(oldName);
    const updatedProfile = {
      ...profile,
      username,
      normalizedName,
      usernameChangedAt: now,
      updatedAt: now
    };
    try {
      await firebaseRequest(env, accessToken, ":commit", {
        method: "POST",
        body: JSON.stringify({
          writes: [
            {
              update: {
                name: `${projectRoot(env)}/usernames/${newUsernameDocumentId}`,
                fields: { uid: firestoreValue(uid), username: firestoreValue(username) }
              },
              currentDocument: { exists: false }
            },
            { delete: `${projectRoot(env)}/usernames/${oldUsernameDocumentId}` },
            {
              update: {
                name: `${projectRoot(env)}/users/${encodeURIComponent(uid)}`,
                fields: Object.fromEntries(Object.entries(updatedProfile)
                  .map(([key, value]) => [key, firestoreValue(value)]))
              },
              currentDocument: { updateTime: document.updateTime }
            }
          ]
        })
      });
      return jsonResponse({ profile: publicProfile(updatedProfile) });
    } catch (error) {
      if (error.status === 409 && attempt < 2) continue;
      if (error.status === 409 || error.status === 400) {
        return jsonResponse({ error: "Esse nome de jogador já está em uso." }, 409);
      }
      throw error;
    }
  }
  throw new Error("Could not change player name after concurrent updates.");
}

async function writeProfile(env, profile, accessToken, create = false, options = {}) {
  const name = `${projectRoot(env)}/users/${encodeURIComponent(profile.uid)}`;
  await firebaseRequest(env, accessToken, ":commit", {
    method: "POST",
    body: JSON.stringify({
      writes: [{
        update: {
          name,
          fields: Object.fromEntries(Object.entries(profile).map(([key, value]) => [key, firestoreValue(value)]))
        },
        ...(create ? { currentDocument: { exists: false } } :
          options.updateTime ? { currentDocument: { updateTime: options.updateTime } } : {}),
        ...(Array.isArray(options.updateMask) ? { updateMask: { fieldPaths: options.updateMask } } : {})
      }]
    })
  });
}

async function reserveUsername(env, username, uid, accessToken, state, createdAt) {
  const normalizedName = username.toLocaleLowerCase("pt-BR");
  const usernameDocumentId = await digestHex(normalizedName);
  const usernamePath = `${projectRoot(env)}/usernames/${usernameDocumentId}`;
  const userPath = `${projectRoot(env)}/users/${uid}`;
  const profile = {
    uid,
    playerId: `NV-${uid.slice(0, 8).toUpperCase()}`,
    username,
    normalizedName,
    bestScore: state.bestScore,
    badges: state.badges,
    equippedBadges: state.equippedBadges,
    leaderboardOptIn: state.leaderboardOptIn === true,
    nameColor: publicNameColor({ nameColor: state.nameColor, state }),
    region: typeof state.region === "string" ? state.region : "",
    state,
    createdAt,
    updatedAt: Date.now()
  };
  const response = await fetch(firestoreUrl(env, ":commit"), {
    method: "POST",
    headers: { authorization: `Bearer ${accessToken}`, ...JSON_HEADERS },
    body: JSON.stringify({
      writes: [
        {
          update: {
            name: usernamePath,
            fields: { uid: firestoreValue(uid), username: firestoreValue(username) }
          },
          currentDocument: { exists: false }
        },
        {
          update: {
            name: userPath,
            fields: Object.fromEntries(Object.entries(profile)
              .map(([key, value]) => [key, firestoreValue(value)]))
          },
          currentDocument: { exists: false }
        }
      ]
    })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.error?.message || "Could not reserve player name.");
    error.status = response.status === 409 || response.status === 400 ? 409 : response.status;
    throw error;
  }
  return profile;
}

async function register(request, env) {
  const body = await request.json();
  const username = validateUsername(body.username);
  if (!username || typeof body.email !== "string" || typeof body.password !== "string" ||
      body.password.length < 10 || body.password.length > 128) {
    return jsonResponse({ error: "Informe nome, e-mail e senha válidos (senha: 10 a 128 caracteres)." }, 400);
  }
  const auth = await firebaseAuth(env, "signUp", {
    email: body.email.trim(),
    password: body.password,
    returnSecureToken: true
  });
  let profile;
  try {
    const accessToken = await googleAccessToken(env);
    profile = await reserveUsername(
      env,
      username,
      auth.localId,
      accessToken,
      sanitizeGameState(body.state),
      Date.now()
    );
  } catch (error) {
    try {
      await firebaseAuth(env, "delete", { idToken: auth.idToken });
    } catch (rollbackError) {
      console.error("Firebase account rollback failed after profile creation error.");
    }
    if (error.status === 409) return jsonResponse({ error: "Esse nome de jogador já está em uso." }, 409);
    throw error;
  }
  return jsonResponse({
    idToken: auth.idToken,
    refreshToken: auth.refreshToken,
    expiresIn: auth.expiresIn,
    profile: publicProfile(profile),
    state: profile.state
  }, 201);
}

async function login(request, env) {
  const body = await request.json();
  if (typeof body.email !== "string" || typeof body.password !== "string") {
    return jsonResponse({ error: "Informe e-mail e senha." }, 400);
  }
  const auth = await firebaseAuth(env, "signInWithPassword", {
    email: body.email.trim(),
    password: body.password,
    returnSecureToken: true
  });
  const accessToken = await googleAccessToken(env);
  const profile = await getProfile(env, auth.localId, accessToken);
  if (!profile) return jsonResponse({ error: "Perfil de jogo não encontrado; solicite a migração da conta." }, 404);
  if (profile.banned === true) return jsonResponse({ error: "Esta conta foi banida." }, 403);
  return jsonResponse({
    idToken: auth.idToken,
    refreshToken: auth.refreshToken,
    expiresIn: auth.expiresIn,
    profile: publicProfile(profile),
    state: profile.state || {}
  });
}

async function refreshSession(request, env) {
  const body = await request.json();
  if (typeof body.refreshToken !== "string") return jsonResponse({ error: "Refresh token ausente." }, 400);
  const response = await fetch(`${FIREBASE_TOKEN_URL}/token?key=${encodeURIComponent(env.FIREBASE_API_KEY)}`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: body.refreshToken
    })
  });
  const auth = await response.json();
  if (!response.ok) return jsonResponse({ error: "Sessão expirada; entre novamente." }, 401);
  const accessToken = await googleAccessToken(env);
  const profile = await getProfile(env, auth.user_id, accessToken);
  if (!profile) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
  if (profile.banned === true) return jsonResponse({ error: "Esta conta foi banida." }, 403);
  return jsonResponse({
    idToken: auth.id_token,
    refreshToken: auth.refresh_token,
    expiresIn: auth.expires_in,
    profile: publicProfile(profile),
    state: profile.state || {}
  });
}

async function authenticate(request, env) {
  const idToken = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!idToken) return null;
  const result = await firebaseAuth(env, "lookup", { idToken });
  const user = result.users?.[0];
  if (!user?.localId || user.disabled) return null;
  const accessToken = await googleAccessToken(env);
  const profile = await getProfile(env, user.localId, accessToken);
  if (!profile || profile.banned === true) return null;
  return user.localId;
}

function adminSessionPath(env, sessionId) {
  return `${projectRoot(env)}/adminSessions/${sessionId}`;
}

async function getAdminSession(env, accessToken, sessionId) {
  try {
    const document = await firebaseRequest(env, accessToken, `/adminSessions/${sessionId}`);
    return { ...fromFirestoreFields(document.fields), updateTime: document.updateTime };
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

async function writeAdminSession(env, accessToken, sessionId, session, updateTime = null) {
  await firebaseRequest(env, accessToken, ":commit", {
    method: "POST",
    body: JSON.stringify({
      writes: [{
        update: {
          name: adminSessionPath(env, sessionId),
          fields: Object.fromEntries(
            Object.entries(session).filter(([key]) => key !== "updateTime")
              .map(([key, value]) => [key, firestoreValue(value)])
          )
        },
        currentDocument: updateTime ? { updateTime } : { exists: false }
      }]
    })
  });
}

async function createAdminSession(env, role, uid = null) {
  const accessToken = await googleAccessToken(env);
  const token = encodeBase64Url(crypto.getRandomValues(new Uint8Array(32)));
  const tokenHash = await digestHex(token);
  const expiresAt = Date.now() + ADMIN_SESSION_TTL_MS;
  try {
    await writeAdminSession(env, accessToken, tokenHash, {
      tokenHash,
      role,
      ...(uid ? { uid } : {}),
      expiresAt
    });
  } catch (error) {
    if (error.status === 409 || error.status === 400) {
      throw new Error("Could not create a unique admin session.");
    }
    throw error;
  }
  return jsonResponse({ token, expiresAt, role });
}

async function verifyMasterCode(request, env) {
  if (typeof env.ACCOUNT_SPECIAL_CODE !== "string" || !env.ACCOUNT_SPECIAL_CODE ||
      typeof env.MASTER_PASSWORD !== "string" || !env.MASTER_PASSWORD) {
    return jsonResponse({ error: "Painel mestre não configurado no Worker." }, 503);
  }
  const body = await request.json();
  const code = typeof body.code === "string" ? body.code.trim() : "";
  const [submitted, expected] = await Promise.all([
    digestHex(code.toUpperCase()),
    digestHex(env.ACCOUNT_SPECIAL_CODE.toUpperCase())
  ]);
  if (submitted !== expected) return jsonResponse({ valid: false }, 401);
  return jsonResponse({ valid: true });
}

async function masterLogin(request, env) {
  if (typeof env.ACCOUNT_SPECIAL_CODE !== "string" || !env.ACCOUNT_SPECIAL_CODE ||
      typeof env.MASTER_PASSWORD !== "string" || !env.MASTER_PASSWORD) {
    return jsonResponse({ error: "Painel mestre não configurado no Worker." }, 503);
  }
  const body = await request.json();
  const code = typeof body.code === "string" ? body.code.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const [submittedCode, expectedCode, submittedPassword, expectedPassword] = await Promise.all([
    digestHex(code.toUpperCase()),
    digestHex(env.ACCOUNT_SPECIAL_CODE.toUpperCase()),
    digestHex(password),
    digestHex(env.MASTER_PASSWORD)
  ]);
  if (submittedCode !== expectedCode || submittedPassword !== expectedPassword) {
    return jsonResponse({ error: "Credenciais inválidas." }, 401);
  }
  return createAdminSession(env, "master");
}

async function adminLogin(request, env) {
  const uid = await authenticate(request, env);
  if (!uid) return jsonResponse({ error: "Autenticação necessária." }, 401);
  const accessToken = await googleAccessToken(env);
  const document = await getProfileDocument(env, uid, accessToken);
  const profile = document?.profile;
  let role = adminRoleForProfile(profile);
  if (!role) {
    return jsonResponse({ error: "Esta conta não possui acesso ADM." }, 403);
  }
  if (role === "provisional" && Number.isSafeInteger(profile.adminApprovedAt) &&
      profile.adminApprovedAt + 7 * 24 * 60 * 60 * 1000 <= Date.now()) {
    role = "permanent";
    await writeProfile(env, { ...profile, adminRole: role, updatedAt: Date.now() }, accessToken, false, {
      updateTime: document.updateTime,
      updateMask: ["adminRole", "updatedAt"]
    });
  }
  return createAdminSession(env, role, uid);
}

async function verifyAdminSession(request, env) {
  const token = request.headers.get("x-admin-session");
  if (!token) return null;
  const accessToken = await googleAccessToken(env);
  const tokenHash = await digestHex(token);
  const session = await getAdminSession(env, accessToken, tokenHash);
  if (!session || session.expiresAt <= Date.now() || session.tokenHash !== tokenHash) return null;
  if (session.role === "master") {
    return { accessToken, session: { ...session, sessionId: tokenHash } };
  }
  if (!session.uid || !["provisional", "permanent"].includes(session.role)) return null;
  const document = await getProfileDocument(env, session.uid, accessToken);
  const profile = document?.profile;
  if (!profile || profile.banned === true) return null;
  let role = adminRoleForProfile(profile);
  if (!role) return null;
  if (role === "provisional" && Number.isSafeInteger(profile.adminApprovedAt) &&
      profile.adminApprovedAt + 7 * 24 * 60 * 60 * 1000 <= Date.now()) {
    role = "permanent";
    await writeProfile(env, { ...profile, adminRole: role, updatedAt: Date.now() }, accessToken, false, {
      updateTime: document.updateTime,
      updateMask: ["adminRole", "updatedAt"]
    });
  }
  return { accessToken, session: { ...session, role, sessionId: tokenHash } };
}

async function renewAdminSession(request, env) {
  const current = await verifyAdminSession(request, env);
  if (!current) return jsonResponse({ error: "Sessão ADM expirada. Entre novamente." }, 401);
  const expiresAt = Date.now() + ADMIN_SESSION_TTL_MS;
  const { sessionId, updateTime, ...sessionFields } = current.session;
  try {
    await writeAdminSession(env, current.accessToken, sessionId, {
      ...sessionFields,
      expiresAt
    }, updateTime);
  } catch (error) {
    if (error.status === 409 || error.status === 400) {
      return jsonResponse({ error: "A sessão ADM foi encerrada." }, 401);
    }
    throw error;
  }
  return jsonResponse({ expiresAt, role: current.session.role });
}

async function logoutAdmin(request, env) {
  const current = await verifyAdminSession(request, env);
  if (!current) return jsonResponse({ loggedOut: true });
  await firebaseRequest(env, current.accessToken, ":commit", {
    method: "POST",
    body: JSON.stringify({
      writes: [{
        delete: adminSessionPath(env, current.session.sessionId),
        currentDocument: { updateTime: current.session.updateTime }
      }]
    })
  });
  return jsonResponse({ loggedOut: true });
}

async function submitAdminRequest(request, env) {
  const uid = await authenticate(request, env);
  if (!uid) return jsonResponse({ error: "Autenticação necessária." }, 401);
  const body = await request.json();
  const reason = typeof body.reason === "string" ? body.reason.trim() : "";
  if (reason.length < 20 || reason.length > 500) {
    return jsonResponse({ error: "Explique sua solicitação em 20 a 500 caracteres." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  const profile = await getProfile(env, uid, accessToken);
  if (!profile || profile.adminRole) {
    return jsonResponse({ error: "Esta conta já possui ou não pode solicitar acesso ADM." }, 409);
  }
  const path = `/admRequests/${encodeURIComponent(uid)}`;
  let existing = null;
  try {
    const document = await firebaseRequest(env, accessToken, path);
    existing = fromFirestoreFields(document.fields);
  } catch (error) {
    if (error.status !== 404) throw error;
  }
  if (existing?.status === "pending") {
    return jsonResponse({ error: "Já existe uma solicitação aguardando análise." }, 409);
  }
  const createdAt = Date.now();
  await firebaseRequest(env, accessToken, ":commit", {
    method: "POST",
    body: JSON.stringify({
      writes: [{
        update: {
          name: `${projectRoot(env)}/admRequests/${encodeURIComponent(uid)}`,
          fields: {
            uid: firestoreValue(uid),
            username: firestoreValue(profile.username),
            reason: firestoreValue(reason),
            status: firestoreValue("pending"),
            createdAt: firestoreValue(createdAt)
          }
        },
        ...(existing ? {} : { currentDocument: { exists: false } })
      }]
    })
  });
  return jsonResponse({ status: "pending", createdAt }, 201);
}

async function listAdminRequests(env, accessToken) {
  const result = await firebaseRequest(env, accessToken, ":runQuery", {
    method: "POST",
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: "admRequests" }],
        where: {
          fieldFilter: {
            field: { fieldPath: "status" },
            op: "EQUAL",
            value: { stringValue: "pending" }
          }
        },
        limit: 100
      }
    })
  });
  return jsonResponse({
    requests: result.filter((entry) => entry.document?.fields)
      .map((entry) => fromFirestoreFields(entry.document.fields))
      .filter((entry) => typeof entry.uid === "string" && typeof entry.username === "string")
  });
}

async function reviewAdminRequest(request, env, uid) {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid)) return jsonResponse({ error: "Solicitação inválida." }, 400);
  const body = await request.json();
  if (!["approve", "deny"].includes(body.action)) {
    return jsonResponse({ error: "Ação de análise inválida." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  const requestPath = `/admRequests/${encodeURIComponent(uid)}`;
  const [requestDocument, profileDocument] = await Promise.all([
    firebaseRequest(env, accessToken, requestPath),
    getProfileDocument(env, uid, accessToken)
  ]);
  const admRequest = fromFirestoreFields(requestDocument.fields);
  if (admRequest.status !== "pending" || !profileDocument) {
    return jsonResponse({ error: "A solicitação não está mais pendente." }, 409);
  }
  const reviewedAt = Date.now();
  const approved = body.action === "approve";
  const fields = {
    status: firestoreValue(approved ? "approved" : "denied"),
    reviewedAt: firestoreValue(reviewedAt)
  };
  const writes = [{
    update: { name: `${projectRoot(env)}/admRequests/${encodeURIComponent(uid)}`, fields },
    currentDocument: { updateTime: requestDocument.updateTime },
    updateMask: { fieldPaths: ["status", "reviewedAt"] }
  }];
  if (approved) {
    const profile = {
      ...profileDocument.profile,
      adminRole: "provisional",
      adminApprovedAt: reviewedAt,
      adminGiftHistory: [],
      updatedAt: reviewedAt
    };
    writes.push({
      update: {
        name: `${projectRoot(env)}/users/${encodeURIComponent(uid)}`,
        fields: Object.fromEntries(
          Object.entries(profile).map(([key, value]) => [key, firestoreValue(value)])
        )
      },
      currentDocument: { updateTime: profileDocument.updateTime }
    });
  }
  await firebaseRequest(env, accessToken, ":commit", {
    method: "POST",
    body: JSON.stringify({ writes })
  });
  return jsonResponse({ status: approved ? "approved" : "denied" });
}

async function adminTarget(env, accessToken, uid) {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid)) return { error: jsonResponse({ error: "Jogador inválido." }, 400) };
  const document = await getProfileDocument(env, uid, accessToken);
  if (!document) return { error: jsonResponse({ error: "Jogador não encontrado." }, 404) };
  return document;
}

async function updateAdminTarget(env, accessToken, uid, updateMask, mutate) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const target = await adminTarget(env, accessToken, uid);
    if (target.error) return target;
    const profile = mutate(target.profile);
    if (profile instanceof Response) return { error: profile };
    if (JSON.stringify(profile) === JSON.stringify(target.profile)) return { profile };
    try {
      await writeProfile(env, profile, accessToken, false, {
        updateTime: target.updateTime,
        updateMask
      });
      return { profile };
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not update player after concurrent changes.");
}

function creatorCampaignEligible(profile, campaign, now) {
  const startsAt = Date.parse(campaign.startsAt);
  const endsAt = Date.parse(campaign.endsAt);
  const previewAt = startsAt - CREATOR_PREVIEW_LEAD_MS;
  if (!Number.isFinite(startsAt) || !Number.isFinite(endsAt) || now < previewAt) return false;
  const periods = Array.isArray(profile.creatorPeriods) ? profile.creatorPeriods : [];
  return periods.some((period) => Number.isSafeInteger(period?.grantedAt) &&
    period.grantedAt < endsAt &&
    (!Number.isSafeInteger(period.revokedAt) || period.revokedAt >= previewAt));
}

async function refreshCreatorPerks(env, accessToken, uid, now = Date.now()) {
  return updateAdminTarget(env, accessToken, uid,
    ["creatorGrantedSkins", "creatorRewardedCampaigns", "state.ownedSkins", "updatedAt"],
    (current) => {
      if (current.creatorOfficial !== true) return current;
      const state = current.state && typeof current.state === "object" ? current.state : {};
      const ownedSkins = new Set(Array.isArray(state.ownedSkins) ? state.ownedSkins : []);
      const grantedSkins = new Set(Array.isArray(current.creatorGrantedSkins)
        ? current.creatorGrantedSkins
        : []);
      const rewardedCampaigns = new Set(Array.isArray(current.creatorRewardedCampaigns)
        ? current.creatorRewardedCampaigns
        : []);
      for (const skinId of CREATOR_DIAMOND_SKIN_IDS) {
        ownedSkins.add(skinId);
        grantedSkins.add(skinId);
      }
      for (const campaign of CREATOR_SKIN_CAMPAIGNS) {
        if (rewardedCampaigns.has(campaign.id) || !creatorCampaignEligible(current, campaign, now)) continue;
        campaign.skinIds.forEach((skinId) => {
          ownedSkins.add(skinId);
          grantedSkins.add(skinId);
        });
        rewardedCampaigns.add(campaign.id);
      }
      const nextState = { ...state, ownedSkins: [...ownedSkins] };
      const nextGrantedSkins = [...grantedSkins];
      const nextRewardedCampaigns = [...rewardedCampaigns];
      if (JSON.stringify(nextState.ownedSkins) === JSON.stringify(state.ownedSkins) &&
          JSON.stringify(nextGrantedSkins) === JSON.stringify(current.creatorGrantedSkins) &&
          JSON.stringify(nextRewardedCampaigns) === JSON.stringify(current.creatorRewardedCampaigns)) {
        return current;
      }
      return {
        ...current,
        creatorGrantedSkins: nextGrantedSkins,
        creatorRewardedCampaigns: nextRewardedCampaigns,
        state: nextState,
        updatedAt: now
      };
    });
}

async function setPlayerCreator(env, accessToken, uid, enabled) {
  if (typeof enabled !== "boolean") {
    return jsonResponse({ error: "Informe um estado válido para o selo de criador." }, 400);
  }
  const now = Date.now();
  const result = await updateAdminTarget(env, accessToken, uid,
    [
      "creatorOfficial", "creatorPeriods", "creatorDiamondGrantAt",
      "creatorGrantedSkins", "creatorRewardedCampaigns", "badges",
      "equippedBadges", "state", "updatedAt"
    ],
    (current) => {
      if (current.banned === true) {
        return jsonResponse({ error: "Jogador não encontrado." }, 404);
      }
      const state = current.state && typeof current.state === "object" ? current.state : {};
      const badges = current.badges && typeof current.badges === "object" ? { ...current.badges } : {};
      const stateBadges = state.badges && typeof state.badges === "object" ? { ...state.badges } : {};
      const equippedBadges = Array.isArray(current.equippedBadges) ? current.equippedBadges : [];
      const periods = Array.isArray(current.creatorPeriods)
        ? current.creatorPeriods.filter((period) =>
          Number.isSafeInteger(period?.grantedAt) &&
          (!period.revokedAt || Number.isSafeInteger(period.revokedAt)))
          .map((period) => ({ grantedAt: period.grantedAt, revokedAt: period.revokedAt || null }))
        : [];
      if (enabled) {
        if (current.creatorOfficial !== true) periods.push({ grantedAt: now, revokedAt: null });
        const creatorDiamondGrantAt = Number.isSafeInteger(current.creatorDiamondGrantAt)
          ? current.creatorDiamondGrantAt
          : null;
        if (creatorDiamondGrantAt === null) {
          const diamonds = boundedInteger(state.diamonds, MAX_CURRENCY_BALANCE);
          if (current.admEnabled !== true && diamonds > MAX_CURRENCY_BALANCE - CREATOR_DIAMOND_BONUS) {
            return jsonResponse({
              error: "O saldo está no limite máximo. Não foi possível conceder os 5.000 diamantes."
            }, 409);
          }
          state.diamonds = current.admEnabled === true ? ADM_BALANCE : diamonds + CREATOR_DIAMOND_BONUS;
        }
        const awardedAt = Number.isSafeInteger(badges[CREATOR_BADGE_ID])
          ? badges[CREATOR_BADGE_ID]
          : now;
        badges[CREATOR_BADGE_ID] = awardedAt;
        stateBadges[CREATOR_BADGE_ID] = awardedAt;
        return {
          ...current,
          creatorOfficial: true,
          creatorPeriods: periods,
          creatorDiamondGrantAt: creatorDiamondGrantAt || now,
          badges,
          equippedBadges,
          state: { ...state, badges: stateBadges, equippedBadges },
          updatedAt: now
        };
      }
      const nextPeriods = periods.map((period) =>
        period.revokedAt === null ? { ...period, revokedAt: now } : period);
      delete badges[CREATOR_BADGE_ID];
      delete stateBadges[CREATOR_BADGE_ID];
      const nextEquippedBadges = equippedBadges.filter((badgeId) => badgeId !== CREATOR_BADGE_ID);
      return {
        ...current,
        creatorOfficial: false,
        creatorPeriods: nextPeriods,
        badges,
        equippedBadges: nextEquippedBadges,
        state: { ...state, badges: stateBadges, equippedBadges: nextEquippedBadges },
        updatedAt: now
      };
    });
  if (result.error) return result.error;
  let profile = result.profile;
  if (enabled) {
    const refreshed = await refreshCreatorPerks(env, accessToken, uid);
    if (refreshed.error) return refreshed.error;
    profile = refreshed.profile;
  }
  return jsonResponse({ profile: adminPublicTarget(profile) });
}

function adminPublicTarget(profile) {
  const state = profile.state && typeof profile.state === "object" ? profile.state : {};
  const battlePassCollectionVisible = state.battlePassCollectionVisible !== false;
  return {
    uid: profile.uid,
    playerId: profile.playerId || (profile.uid ? `NV-${profile.uid.slice(0, 8).toUpperCase()}` : ""),
    username: profile.username,
    bestScore: boundedInteger(profile.bestScore, MAX_GAME_SCORE),
    banned: profile.banned === true,
    leaderboardOptIn: profile.leaderboardOptIn === true,
    adminRole: ["provisional", "permanent"].includes(profile.adminRole) ? profile.adminRole : null,
    creatorOfficial: profile.creatorOfficial === true,
    badges: profile.badges && typeof profile.badges === "object" ? profile.badges : {},
    equippedBadges: Array.isArray(profile.equippedBadges) ? profile.equippedBadges : [],
    equippedProfileFrame: state.ownedProfileFrames?.includes(state.equippedProfileFrame)
      ? state.equippedProfileFrame : "default_cyan",
    battlePassCollectionVisible,
    ownedBattlePassSeasons: battlePassCollectionVisible
      ? ownedBattlePassSeasonIds(state, profile.badges)
      : [],
    region: typeof profile.region === "string" ? profile.region : ""
  };
}

async function lookupAdminPlayer(request, env, admin) {
  const url = new URL(request.url);
  const identifierType = url.searchParams.get("identifierType");
  const identifier = (url.searchParams.get("identifier") || "").trim();
  if (!["username", "id"].includes(identifierType) || !identifier || identifier.length > 128) {
    return jsonResponse({ error: "Informe um nome ou ID válido." }, 400);
  }
  if (identifierType === "username" && !validateUsername(identifier)) {
    return jsonResponse({ error: "Informe um nome de jogador válido." }, 400);
  }
  const target = identifierType === "username"
    ? await findProfileByUsername(env, admin.accessToken, identifier)
    : await findProfileByPlayerId(env, admin.accessToken, identifier);
  if (!target || target.profile.banned === true) {
    return jsonResponse({ error: "Jogador não encontrado." }, 404);
  }
  return jsonResponse({ profile: adminPublicTarget(target.profile) });
}

async function listBannedPlayers(env, accessToken) {
  const result = await firebaseRequest(env, accessToken, ":runQuery", {
    method: "POST",
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: "users" }],
        where: {
          fieldFilter: {
            field: { fieldPath: "banned" },
            op: "EQUAL",
            value: { booleanValue: true }
          }
        },
        limit: 100
      }
    })
  });
  return jsonResponse({
    players: result.filter((entry) => entry.document?.fields)
      .map((entry) => fromFirestoreFields(entry.document.fields))
      .map(adminPublicTarget)
  });
}

async function recordAdminGiftRecipient(env, accessToken, adminUid, recipientUid) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const adminDocument = await getProfileDocument(env, adminUid, accessToken);
    const profile = adminDocument?.profile;
    if (!profile || profile.adminRole !== "provisional") {
      return jsonResponse({ error: "A permissão ADM provisória foi revogada." }, 403);
    }
    const now = Date.now();
    const history = (Array.isArray(profile.adminGiftHistory) ? profile.adminGiftHistory : [])
      .filter((entry) => entry && typeof entry.uid === "string" &&
        Number.isSafeInteger(entry.createdAt) && entry.createdAt > now - 24 * 60 * 60 * 1000);
    const recipients = new Set(history.map((entry) => entry.uid));
    if (!recipients.has(recipientUid)) {
      recipients.add(recipientUid);
      history.push({ uid: recipientUid, createdAt: now });
    }
    const exceeded = recipients.size > 5;
    const updated = {
      ...profile,
      adminRole: exceeded ? null : "provisional",
      adminGiftHistory: history,
      updatedAt: now
    };
    try {
      await writeProfile(env, updated, accessToken, false, {
        updateTime: adminDocument.updateTime,
        updateMask: ["adminRole", "adminGiftHistory", "updatedAt"]
      });
      return exceeded
        ? jsonResponse({ error: "A permissão ADM provisória foi removida por exceder 5 destinatários em 24 horas." }, 401)
        : null;
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not update provisional administrator gift history.");
}

async function giftPlayer(request, env, admin, uid) {
  const body = await request.json();
  const type = body.type;
  const amount = body.amount;
  const skinId = body.skinId;
  const frameId = body.frameId;
  const badgeId = body.badgeId;
  const color = body.color;
  const validFrameIds = new Set([
    "default_cyan", "cyber_matrix", "aurora_boreal", "sol_e_terra", "solar_earth_banner", "newyear-fireworks", "feliz-navidad-2026"
  ]);
  const validSkinGift = type === "skin" &&
    typeof skinId === "string" && /^[a-z0-9-]{1,60}$/i.test(skinId);
  const validFrameGift = type === "profile-frame" &&
    typeof frameId === "string" && validFrameIds.has(frameId);
  const validBadgeGift = type === "badge" &&
    typeof badgeId === "string" && /^[a-z0-9-]{1,60}$/i.test(badgeId);
  const validNameColorGift = type === "name-color" && PUBLIC_NAME_COLORS.has(color);
  const validCurrencyGift = ["coins", "diamonds"].includes(type) &&
    Number.isSafeInteger(amount) && amount >= 1 && amount <= 1_000_000;
  if (!validSkinGift && !validFrameGift && !validBadgeGift && !validNameColorGift && !validCurrencyGift) {
    return jsonResponse({ error: "Informe um item catalogado ou um presente válido entre 1 e 1.000.000." }, 400);
  }
  const reward = {
    id: encodeBase64Url(crypto.getRandomValues(new Uint8Array(12))),
    type,
    ...(type === "skin" ? { skinId, fallbackCoins: 100 } :
      type === "profile-frame" ? { frameId } :
        type === "badge" ? { badgeId } :
          type === "name-color" ? { color } : { amount }),
    source: "admin",
    createdAt: Date.now(),
    claimed: false
  };
  const existingTarget = await adminTarget(env, admin.accessToken, uid);
  if (existingTarget.error) return existingTarget.error;
  if (admin.session.role === "provisional") {
    const quotaError = await recordAdminGiftRecipient(
      env, admin.accessToken, admin.session.uid, uid
    );
    if (quotaError) return quotaError;
  }
  const result = await updateAdminTarget(env, admin.accessToken, uid, ["state.inbox.rewards", "updatedAt"], (current) => {
    const state = current.state && typeof current.state === "object" ? current.state : {};
    const inbox = state.inbox && typeof state.inbox === "object" ? state.inbox : {};
    const rewards = Array.isArray(inbox.rewards) ? inbox.rewards : [];
    return {
      ...current,
      state: { ...state, inbox: { ...inbox, rewards: [...rewards, reward].slice(-100) } },
      updatedAt: Date.now()
    };
  });
  if (result.error) return result.error;
  return jsonResponse({ profile: adminPublicTarget(result.profile), reward });
}

async function removePlayerFromLeaderboard(env, accessToken, uid) {
  const result = await updateAdminTarget(env, accessToken, uid,
    ["leaderboardOptIn", "state.leaderboardOptIn", "updatedAt"], (current) => {
      const state = current.state && typeof current.state === "object" ? current.state : {};
      return {
        ...current,
        leaderboardOptIn: false,
        state: { ...state, leaderboardOptIn: false },
        updatedAt: Date.now()
      };
    });
  if (result.error) return result.error;
  return jsonResponse({ profile: adminPublicTarget(result.profile) });
}

async function setPlayerBan(env, accessToken, uid, banned) {
  const result = await updateAdminTarget(env, accessToken, uid, ["banned", "updatedAt"], (current) => ({
    ...current,
    banned,
    updatedAt: Date.now()
  }));
  if (result.error) return result.error;
  return jsonResponse({ profile: adminPublicTarget(result.profile) });
}

async function currentUser(request, env, uid) {
  const accessToken = await googleAccessToken(env);
  const document = await getProfileDocument(env, uid, accessToken);
  if (!document || document.profile.banned === true) return null;
  return { accessToken, ...document };
}

function moneyVoidBalanceCents(state = {}) {
  const balance = boundedInteger(state.moneyVoid, MAX_MONEY_VOID_CENTS);
  return state.moneyVoidSchema === MONEY_VOID_SCHEMA
    ? balance
    : boundedInteger(balance * MONEY_VOID_SCALE, MAX_MONEY_VOID_CENTS);
}

function saoPauloDateParts(timestamp = Date.now()) {
  return Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date(timestamp)).filter((part) => part.type !== "literal")
    .map(({ type, value }) => [type, value]));
}

function currentNeonMonth(timestamp = Date.now()) {
  const { year, month } = saoPauloDateParts(timestamp);
  return `${year}-${month}`;
}

function currentNeonDay(timestamp = Date.now()) {
  const { year, month, day } = saoPauloDateParts(timestamp);
  return `${year}-${month}-${day}`;
}

async function getNeonDocument(env, accessToken, collection, id) {
  try {
    const document = await firebaseRequest(env, accessToken,
      `/${collection}/${encodeURIComponent(id)}`);
    return { data: fromFirestoreFields(document.fields), updateTime: document.updateTime };
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

function firestoreUpdate(path, value, precondition) {
  return {
    update: {
      name: `${path}`,
      fields: Object.fromEntries(Object.entries(value).map(([key, child]) => [key, firestoreValue(child)]))
    },
    ...(precondition ? { currentDocument: precondition } : {})
  };
}

async function commitNeonWrites(env, accessToken, writes) {
  await firebaseRequest(env, accessToken, ":commit", {
    method: "POST",
    body: JSON.stringify({ writes })
  });
}

function normalizeBankData(data, now = Date.now()) {
  const monthId = currentNeonMonth(now);
  const dayId = currentNeonDay(now);
  let bank = data && typeof data === "object" ? structuredClone(data) : {};
  let salary = 0;
  if (bank.monthId !== monthId) {
    const accuracyReadyAt = Number.isSafeInteger(bank.accuracyReadyAt) ? bank.accuracyReadyAt : 0;
    const accuracyRewardAvailable = bank.accuracyRewardAvailable === true;
    const previousDays = Array.isArray(bank.workedDays) ? [...new Set(bank.workedDays)] : [];
    const previousErrors = boundedInteger(bank.errors, 100000);
    if (bank.monthId && previousDays.length >= BANK_MONTHLY_WORK_DAYS &&
        bank.lastPayoutMonth !== bank.monthId) {
      salary = Math.max(0, BANK_MONTHLY_SALARY_CENTS - previousErrors * BANK_ERROR_PENALTY_CENTS);
    }
    bank = {
      monthId,
      workedDays: [],
      attempts: {},
      errors: 0,
      pendingChallenges: {},
      accuracyReadyAt,
      accuracyRewardAvailable,
      lastPayoutMonth: salary ? bank.monthId : bank.lastPayoutMonth || "",
      lastPayoutCents: salary
    };
  }
  const attempts = bank.attempts && typeof bank.attempts === "object" ? bank.attempts : {};
  bank.attempts = attempts[dayId] && typeof attempts[dayId] === "object"
    ? { [dayId]: attempts[dayId] }
    : { [dayId]: { dots: 0, numbers: 0 } };
  for (const task of ["dots", "numbers"]) {
    bank.attempts[dayId][task] = boundedInteger(bank.attempts[dayId][task], BANK_DAILY_ATTEMPT_LIMIT);
  }
  bank.workedDays = Array.isArray(bank.workedDays)
    ? [...new Set(bank.workedDays.filter((day) => typeof day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day)))]
    : [];
  bank.errors = boundedInteger(bank.errors, 100000);
  bank.pendingChallenges = bank.pendingChallenges && typeof bank.pendingChallenges === "object"
    ? bank.pendingChallenges
    : {};
  bank.accuracyReadyAt = Number.isSafeInteger(bank.accuracyReadyAt) ? bank.accuracyReadyAt : 0;
  return { bank, salary, dayId };
}

function monthlyStoreProgress(data, monthId) {
  return data?.monthId === monthId
    ? boundedInteger(data.progress, NEON_STORE_MONTHLY_DIAMOND_TARGET - 1)
    : 0;
}

function inboxReward(type, values = {}) {
  return {
    id: crypto.randomUUID(),
    type,
    source: "neon-store",
    claimed: false,
    createdAt: Date.now(),
    ...values
  };
}

function addInboxRewards(state, rewards) {
  const inbox = state.inbox && typeof state.inbox === "object" ? state.inbox : {};
  const existing = Array.isArray(inbox.rewards) ? inbox.rewards : [];
  return { ...state, inbox: { ...inbox, rewards: [...existing, ...rewards].slice(-100) } };
}

async function saveNeonBankMutation(env, accessToken, uid, profileDocument, bankDocument,
  nextState, bank, monthDocument = null) {
  const profile = {
    ...profileDocument.profile,
    state: { ...nextState, moneyVoidSchema: MONEY_VOID_SCHEMA },
    updatedAt: Date.now()
  };
  const userPath = `${projectRoot(env)}/users/${encodeURIComponent(uid)}`;
  const bankPath = `${projectRoot(env)}/neonBank/${encodeURIComponent(uid)}`;
  const writes = [
    firestoreUpdate(userPath, profile, { updateTime: profileDocument.updateTime }),
    firestoreUpdate(bankPath, bankDocument ? bank : { uid, ...bank }, bankDocument
      ? { updateTime: bankDocument.updateTime }
      : { exists: false })
  ];
  if (monthDocument) {
    writes.push(firestoreUpdate(
      `${projectRoot(env)}/neonStoreMonthly/${encodeURIComponent(monthDocument.id)}`,
      monthDocument.data,
      monthDocument.updateTime ? { updateTime: monthDocument.updateTime } : { exists: false }
    ));
  }
  await commitNeonWrites(env, accessToken, writes);
  return { profile, state: profile.state };
}

async function getNeonBankState(request, env, uid) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const current = await currentUser(request, env, uid);
    if (!current) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    const bankDocument = await getNeonDocument(env, current.accessToken, "neonBank", uid);
    const { bank, salary, dayId } = normalizeBankData(bankDocument?.data);
    const state = {
      ...current.profile.state,
      moneyVoid: Math.min(MAX_MONEY_VOID_CENTS,
        moneyVoidBalanceCents(current.profile.state) + salary),
      moneyVoidSchema: MONEY_VOID_SCHEMA
    };
    const monthId = currentNeonMonth();
    const monthlyDocument = await getNeonDocument(env, current.accessToken, "neonStoreMonthly", monthId);
    if (!bankDocument || salary || bankDocument.data.monthId !== bank.monthId ||
        current.profile.state?.moneyVoidSchema !== MONEY_VOID_SCHEMA) {
      try {
        const saved = await saveNeonBankMutation(env, current.accessToken, uid, current,
          bankDocument, state, bank);
        return jsonResponse({
          state: saved.state,
          bank: bankSummary(bank, state.moneyVoid, dayId),
          monthlyDiamonds: monthlyStoreProgress(monthlyDocument?.data, monthId),
          monthlyDiamondTarget: NEON_STORE_MONTHLY_DIAMOND_TARGET
        });
      } catch (error) {
        if (error.status !== 409 || attempt === 2) throw error;
        continue;
      }
    }
    return jsonResponse({
      state,
      bank: bankSummary(bank, state.moneyVoid, dayId),
      monthlyDiamonds: monthlyStoreProgress(monthlyDocument?.data, monthId),
      monthlyDiamondTarget: NEON_STORE_MONTHLY_DIAMOND_TARGET
    });
  }
  return jsonResponse({ error: "Não foi possível carregar o Banco Neon." }, 409);
}

function bankSummary(bank, balanceCents, dayId = currentNeonDay()) {
  const attempts = bank.attempts?.[dayId] || {};
  const workedDays = bank.workedDays.length;
  return {
    balanceCents,
    monthId: bank.monthId,
    workedDays,
    requiredWorkDays: BANK_MONTHLY_WORK_DAYS,
    errors: bank.errors,
    salaryCents: Math.max(0, BANK_MONTHLY_SALARY_CENTS - bank.errors * BANK_ERROR_PENALTY_CENTS),
    salaryPaidCents: bank.lastPayoutCents || 0,
    attempts: {
      dots: attempts.dots || 0,
      numbers: attempts.numbers || 0,
      dailyLimit: BANK_DAILY_ATTEMPT_LIMIT
    }
  };
}

function randomInteger(minimum, maximum) {
  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  return minimum + (values[0] % (maximum - minimum + 1));
}

function createWorkChallenge(task) {
  const id = crypto.randomUUID();
  if (task === "dots") {
    const points = Array.from({ length: 5 }, (_, index) => ({
      order: index + 1,
      x: randomInteger(12, 88),
      y: randomInteger(12, 88)
    }));
    return { id, task, points, answer: "1,2,3,4,5", expiresAt: Date.now() + 60000 };
  }
  const digits = Array.from({ length: 5 }, () => String(randomInteger(0, 9))).join("");
  return { id, task, digits, answer: digits, expiresAt: Date.now() + 60000 };
}

async function createBankChallenge(request, env, uid) {
  const body = await request.json();
  const task = body.task;
  if (!["dots", "numbers"].includes(task)) return jsonResponse({ error: "Escolha uma tarefa válida." }, 400);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const current = await currentUser(request, env, uid);
    if (!current) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    const bankDocument = await getNeonDocument(env, current.accessToken, "neonBank", uid);
    const prepared = normalizeBankData(bankDocument?.data);
    const { bank, salary, dayId } = prepared;
    const state = {
      ...current.profile.state,
      moneyVoid: Math.min(MAX_MONEY_VOID_CENTS, moneyVoidBalanceCents(current.profile.state) + salary),
      moneyVoidSchema: MONEY_VOID_SCHEMA
    };
    const existing = bank.pendingChallenges[task];
    if (existing && existing.expiresAt > Date.now()) {
      const challenge = { ...existing };
      delete challenge.answer;
      return jsonResponse({ challenge, bank: bankSummary(bank, state.moneyVoid, dayId) });
    }
    const attemptsToday = bank.attempts[dayId][task];
    if (attemptsToday >= BANK_DAILY_ATTEMPT_LIMIT) {
      return jsonResponse({ error: "O limite diário dessa tarefa foi atingido." }, 429);
    }
    const challenge = createWorkChallenge(task);
    delete challenge.answer;
    bank.pendingChallenges[task] = {
      ...challenge,
      answer: task === "dots" ? "1,2,3,4,5" : challenge.digits
    };
    bank.attempts[dayId][task] = attemptsToday + 1;
    try {
      const saved = await saveNeonBankMutation(env, current.accessToken, uid, current,
        bankDocument, state, bank);
      return jsonResponse({ challenge, bank: bankSummary(bank, saved.state.moneyVoid, dayId) });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  return jsonResponse({ error: "Não foi possível iniciar a tarefa." }, 409);
}

async function submitBankChallenge(request, env, uid) {
  const body = await request.json();
  if (typeof body.challengeId !== "string" || typeof body.answer !== "string") {
    return jsonResponse({ error: "Resposta de tarefa inválida." }, 400);
  }
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const current = await currentUser(request, env, uid);
    if (!current) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    const bankDocument = await getNeonDocument(env, current.accessToken, "neonBank", uid);
    const { bank, salary, dayId } = normalizeBankData(bankDocument?.data);
    const task = ["dots", "numbers"].find((name) =>
      bank.pendingChallenges[name]?.id === body.challengeId);
    if (!task) return jsonResponse({ error: "Essa tarefa expirou ou já foi respondida." }, 409);
    const challenge = bank.pendingChallenges[task];
    const correct = challenge.expiresAt > Date.now() &&
      body.answer.trim() === challenge.answer;
    delete bank.pendingChallenges[task];
    if (correct) {
      if (!bank.workedDays.includes(dayId)) bank.workedDays.push(dayId);
    } else {
      bank.errors = Math.min(100000, bank.errors + 1);
    }
    const state = {
      ...current.profile.state,
      moneyVoid: Math.min(MAX_MONEY_VOID_CENTS, moneyVoidBalanceCents(current.profile.state) + salary),
      moneyVoidSchema: MONEY_VOID_SCHEMA
    };
    try {
      const saved = await saveNeonBankMutation(env, current.accessToken, uid, current,
        bankDocument, state, bank);
      return jsonResponse({ correct, bank: bankSummary(bank, saved.state.moneyVoid, dayId) });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  return jsonResponse({ error: "Não foi possível registrar a resposta." }, 409);
}

async function redeemBankAccuracyReward(request, env, uid) {
  const body = await request.json();
  if (typeof body.hit !== "boolean") return jsonResponse({ error: "Resultado da tentativa inválido." }, 400);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const current = await currentUser(request, env, uid);
    if (!current) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    const bankDocument = await getNeonDocument(env, current.accessToken, "neonBank", uid);
    const { bank, salary, dayId } = normalizeBankData(bankDocument?.data);
    const now = Date.now();
    if (bank.accuracyReadyAt <= 0 || bank.accuracyRewardAvailable !== true) {
      return jsonResponse({ error: "Não há uma tentativa de precisão ativa." }, 409);
    }
    bank.accuracyRewardAvailable = false;
    const state = {
      ...current.profile.state,
      moneyVoid: Math.min(MAX_MONEY_VOID_CENTS,
        moneyVoidBalanceCents(current.profile.state) + salary +
          (body.hit ? BANK_ACCURACY_REWARD_CENTS : 0)),
      moneyVoidSchema: MONEY_VOID_SCHEMA,
      accuracyGame: { nextAvailableAt: bank.accuracyReadyAt }
    };
    try {
      const saved = await saveNeonBankMutation(env, current.accessToken, uid, current,
        bankDocument, state, bank);
      return jsonResponse({ state: saved.state, bank: bankSummary(bank, state.moneyVoid, dayId) });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  return jsonResponse({ error: "Não foi possível creditar a recompensa." }, 409);
}

async function startBankAccuracyAttempt(request, env, uid) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const current = await currentUser(request, env, uid);
    if (!current) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    const bankDocument = await getNeonDocument(env, current.accessToken, "neonBank", uid);
    const { bank, salary } = normalizeBankData(bankDocument?.data);
    const now = Date.now();
    if (bank.accuracyReadyAt > now) {
      return jsonResponse({ error: "A tentativa de precisão ainda está em espera." }, 429);
    }
    bank.accuracyReadyAt = now + BANK_ACCURACY_COOLDOWN_MS;
    bank.accuracyRewardAvailable = true;
    const state = {
      ...current.profile.state,
      moneyVoid: Math.min(MAX_MONEY_VOID_CENTS, moneyVoidBalanceCents(current.profile.state) + salary),
      moneyVoidSchema: MONEY_VOID_SCHEMA,
      accuracyGame: { nextAvailableAt: bank.accuracyReadyAt }
    };
    try {
      const saved = await saveNeonBankMutation(env, current.accessToken, uid, current,
        bankDocument, state, bank);
      return jsonResponse({ state: saved.state });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  return jsonResponse({ error: "Não foi possível iniciar a tentativa." }, 409);
}

async function confirmNeonStorePassword(env, uid, email, password) {
  if (typeof email !== "string" || !email.includes("@") ||
      typeof password !== "string" || password.length < 1 || password.length > 256) {
    return false;
  }
  try {
    const result = await firebaseAuth(env, "signInWithPassword", {
      email,
      password,
      returnSecureToken: true
    });
    return result.localId === uid;
  } catch (error) {
    if (error.status === 400 || error.status === 401) return false;
    throw error;
  }
}

async function checkoutNeonStore(request, env, uid) {
  const body = await request.json();
  if (!await confirmNeonStorePassword(env, uid, body.email, body.password)) {
    return jsonResponse({ error: "Senha incorreta ou conta diferente da sessão do jogo." }, 401);
  }
  const packageDetails = NEON_STORE_DIAMOND_PACKAGES[body.productId];
  const isPass = body.productId === "premium-pass";
  if (!packageDetails && !isPass) return jsonResponse({ error: "Produto não encontrado." }, 404);
  if (isPass && Date.now() < NEON_PASS_START_AT - 24 * 60 * 60 * 1000) {
    return jsonResponse({ error: "A pré-venda do Passe ainda não começou." }, 409);
  }
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const current = await currentUser(request, env, uid);
    if (!current) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    const monthId = currentNeonMonth();
    const bankDocument = await getNeonDocument(env, current.accessToken, "neonBank", uid);
    const monthlyDocument = await getNeonDocument(env, current.accessToken, "neonStoreMonthly", monthId);
    const { bank, salary } = normalizeBankData(bankDocument?.data);
    const balance = Math.min(MAX_MONEY_VOID_CENTS,
      moneyVoidBalanceCents(current.profile.state) + salary);
    const price = isPass ? NEON_STORE_PASS_PRICE_CENTS : packageDetails.priceMoneyVoidCents;
    if (balance < price) return jsonResponse({ error: "Saldo insuficiente no Banco Neon." }, 409);
    const nextState = {
      ...current.profile.state,
      moneyVoid: balance - price,
      moneyVoidSchema: MONEY_VOID_SCHEMA
    };
    const rewards = [];
    let progress = monthlyStoreProgress(monthlyDocument?.data, monthId);
    let milestoneReached = false;
    if (isPass) {
      rewards.push(inboxReward("premium-pass-voucher"));
    } else {
      const bonus = Math.floor(packageDetails.diamonds * NEON_STORE_DIAMOND_BONUS_PERCENT / 100);
      rewards.push(inboxReward("diamonds", {
        amount: packageDetails.diamonds + bonus,
        baseAmount: packageDetails.diamonds,
        bonusAmount: bonus
      }));
      progress += packageDetails.diamonds;
      if (progress >= NEON_STORE_MONTHLY_DIAMOND_TARGET) {
        progress = 0;
        milestoneReached = true;
        rewards.push(inboxReward("premium-pass-voucher", { milestone: true }));
      }
    }
    const state = addInboxRewards(nextState, rewards);
    const monthData = {
      id: monthId,
      data: {
        monthId,
        progress,
        updatedAt: Date.now(),
        ...(monthlyDocument?.data?.awards ? { awards: monthlyDocument.data.awards } : {})
      },
      updateTime: monthlyDocument?.updateTime
    };
    try {
      const saved = await saveNeonBankMutation(env, current.accessToken, uid, current,
        bankDocument, state, bank, monthData);
      return jsonResponse({
        state: saved.state,
        balanceCents: saved.state.moneyVoid,
        monthlyDiamonds: progress,
        monthlyDiamondTarget: NEON_STORE_MONTHLY_DIAMOND_TARGET,
        milestoneReached
      });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  return jsonResponse({ error: "A compra não foi concluída. Tente novamente." }, 409);
}

async function purchaseDiamondsInGame(request, env, uid) {
  const body = await request.json();
  const packageDetails = NEON_STORE_DIAMOND_PACKAGES[body.productId];
  if (!packageDetails) return jsonResponse({ error: "Pacote de diamantes não encontrado." }, 404);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const current = await currentUser(request, env, uid);
    if (!current) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    const bankDocument = await getNeonDocument(env, current.accessToken, "neonBank", uid);
    const { bank, salary } = normalizeBankData(bankDocument?.data);
    const balance = Math.min(MAX_MONEY_VOID_CENTS,
      moneyVoidBalanceCents(current.profile.state) + salary);
    if (balance < packageDetails.priceMoneyVoidCents) {
      return jsonResponse({ error: "Saldo insuficiente no Banco Neon." }, 409);
    }
    const state = {
      ...current.profile.state,
      moneyVoid: balance - packageDetails.priceMoneyVoidCents,
      moneyVoidSchema: MONEY_VOID_SCHEMA,
      diamonds: boundedInteger(current.profile.state?.diamonds, MAX_CURRENCY_BALANCE) +
        packageDetails.diamonds
    };
    if (state.diamonds > MAX_CURRENCY_BALANCE) {
      return jsonResponse({ error: "Saldo de diamantes excederia o limite da conta." }, 409);
    }
    try {
      const saved = await saveNeonBankMutation(env, current.accessToken, uid, current,
        bankDocument, state, bank);
      return jsonResponse({ state: saved.state });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  return jsonResponse({ error: "A compra não foi concluída. Tente novamente." }, 409);
}

async function claimNeonStoreReward(request, env, uid) {
  const body = await request.json();
  if (typeof body.rewardId !== "string") return jsonResponse({ error: "Recompensa inválida." }, 400);
  const current = await currentUser(request, env, uid);
  if (!current) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
  const state = sanitizeGameState(current.profile.state);
  const rewards = Array.isArray(state.inbox?.rewards) ? state.inbox.rewards : [];
  const reward = rewards.find((entry) => entry.id === body.rewardId &&
    entry.source === "neon-store" && entry.claimed !== true);
  if (!reward) return jsonResponse({ error: "Recompensa indisponível." }, 404);
  if (reward.type === "diamonds") {
    const updatedDiamonds = state.diamonds + boundedInteger(reward.amount, MAX_CURRENCY_BALANCE);
    if (updatedDiamonds > MAX_CURRENCY_BALANCE) {
      return jsonResponse({ error: "Saldo de diamantes excederia o limite da conta." }, 409);
    }
    state.diamonds = updatedDiamonds;
    state.neonStoreDiamondCredits += boundedInteger(reward.amount, MAX_CURRENCY_BALANCE);
  } else if (reward.type === "premium-pass-voucher") {
    if ((state.battlePass?.seasonId === NEON_PASS_SEASON_ID &&
        state.battlePass?.premium === true) || Date.now() < NEON_PASS_START_AT) {
      state.premiumPassVouchers += 1;
    } else {
      const savedProgress = state.battlePass?.seasonProgress?.[NEON_PASS_SEASON_ID] || {};
      state.battlePass = {
        ...(state.battlePass || {}),
        ...savedProgress,
        seasonId: NEON_PASS_SEASON_ID,
        premium: true
      };
    }
  } else {
    return jsonResponse({ error: "Tipo de recompensa não suportado." }, 400);
  }
  state.inbox.rewards = rewards.map((entry) => entry.id === reward.id
    ? { ...entry, claimed: true, claimedAt: Date.now() }
    : entry);
  try {
    await writeProfile(env, { ...current.profile, state, updatedAt: Date.now() },
      current.accessToken, false, { updateTime: current.updateTime });
  } catch (error) {
    if (error.status === 409) return jsonResponse({ error: "A recompensa mudou. Atualize e tente novamente." }, 409);
    throw error;
  }
  return jsonResponse({ state });
}

async function activatePassVoucher(request, env, uid) {
  if (Date.now() < NEON_PASS_START_AT) {
    return jsonResponse({ error: "O Passe ainda não está disponível para ativação." }, 409);
  }
  const body = await request.json();
  if (body.seasonId !== NEON_PASS_SEASON_ID) {
    return jsonResponse({ error: "Temporada de Passe inválida." }, 400);
  }
  const current = await currentUser(request, env, uid);
  if (!current) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
  const state = sanitizeGameState(current.profile.state);
  if (state.premiumPassVouchers < 1 ||
      (state.battlePass?.seasonId === NEON_PASS_SEASON_ID && state.battlePass?.premium === true)) {
    return jsonResponse({ error: "Não há um vale de Passe disponível para ativar." }, 409);
  }
  state.premiumPassVouchers -= 1;
  const savedProgress = state.battlePass?.seasonProgress?.[NEON_PASS_SEASON_ID] || {};
  state.battlePass = {
    ...(state.battlePass || {}),
    ...savedProgress,
    seasonId: NEON_PASS_SEASON_ID,
    premium: true
  };
  try {
    await writeProfile(env, { ...current.profile, state, updatedAt: Date.now() },
      current.accessToken, false, { updateTime: current.updateTime });
  } catch (error) {
    if (error.status === 409) return jsonResponse({ error: "O Passe mudou. Atualize e tente novamente." }, 409);
    throw error;
  }
  return jsonResponse({ state });
}

function mergeAdminGiftRewards(currentState, nextState) {
  const currentInbox = currentState?.inbox && typeof currentState.inbox === "object"
    ? currentState.inbox
    : {};
  const nextInbox = nextState.inbox && typeof nextState.inbox === "object"
    ? nextState.inbox
    : {};
  const isProtectedGift = (reward) => ["admin", "friend-gift", "neon-store"].includes(reward?.source);
  const currentGifts = Array.isArray(currentInbox.rewards)
    ? currentInbox.rewards.filter(isProtectedGift)
    : [];
  const incomingRewards = Array.isArray(nextInbox.rewards) ? nextInbox.rewards : [];
  const incomingById = new Map(incomingRewards
    .filter((reward) => reward && typeof reward.id === "string")
    .map((reward) => [reward.id, reward]));
  const preservedGifts = currentGifts.map((reward) => {
    const incoming = incomingById.get(reward.id);
    return incoming?.claimed === true
      ? {
        ...reward,
        claimed: true,
        claimedAt: Number.isSafeInteger(incoming.claimedAt) ? incoming.claimedAt : Date.now()
      }
      : reward;
  });
  return {
    ...nextState,
    inbox: {
      ...nextInbox,
      rewards: [...incomingRewards.filter((reward) => !isProtectedGift(reward)), ...preservedGifts].slice(-100)
    }
  };
}

function mergeFriendGiftState(currentState, nextState) {
  const state = { ...nextState };
  const giftCount = Number.isSafeInteger(currentState?.friendPassGiftCount) &&
    currentState.friendPassGiftCount >= 0
    ? currentState.friendPassGiftCount
    : 0;
  const acknowledgedGiftCount = Number.isSafeInteger(nextState.friendPassGiftCount) &&
    nextState.friendPassGiftCount >= 0
    ? nextState.friendPassGiftCount
    : 0;
  const pendingGiftCount = Math.max(0, giftCount - acknowledgedGiftCount);
  if (pendingGiftCount) {
    const diamonds = Number.isSafeInteger(state.diamonds) && state.diamonds >= 0 ? state.diamonds : 0;
    state.diamonds = Math.max(0, diamonds - pendingGiftCount * 600);
  }
  state.friendPassGiftCount = giftCount;

  for (const [currency, counter] of [
    ["coins", "friendGiftCoinsSpent"],
    ["diamonds", "friendGiftDiamondsSpent"]
  ]) {
    const spent = Number.isSafeInteger(currentState?.[counter]) && currentState[counter] >= 0
      ? currentState[counter]
      : 0;
    const acknowledgedSpent = Number.isSafeInteger(nextState[counter]) && nextState[counter] >= 0
      ? nextState[counter]
      : 0;
    const pendingSpend = Math.max(0, spent - acknowledgedSpent);
    if (pendingSpend) {
      const balance = Number.isSafeInteger(state[currency]) && state[currency] >= 0 ? state[currency] : 0;
      state[currency] = Math.max(0, balance - pendingSpend);
    }
    state[counter] = spent;
  }
  const clanCoinsSpent = Number.isSafeInteger(currentState?.clanCoinsSpent) && currentState.clanCoinsSpent >= 0
    ? currentState.clanCoinsSpent
    : 0;
  const acknowledgedClanCoinsSpent = Number.isSafeInteger(nextState.clanCoinsSpent) && nextState.clanCoinsSpent >= 0
    ? nextState.clanCoinsSpent
    : 0;
  const pendingClanCoinSpend = Math.max(0, clanCoinsSpent - acknowledgedClanCoinsSpent);
  if (pendingClanCoinSpend) {
    const balance = Number.isSafeInteger(state.coins) && state.coins >= 0 ? state.coins : 0;
    state.coins = Math.max(0, balance - pendingClanCoinSpend);
  }
  state.clanCoinsSpent = clanCoinsSpent;
  state.friendResourceGiftCount = Number.isSafeInteger(currentState?.friendResourceGiftCount) &&
    currentState.friendResourceGiftCount >= 0
    ? currentState.friendResourceGiftCount
    : 0;

  const currentPass = currentState?.battlePass && typeof currentState.battlePass === "object"
    ? currentState.battlePass
    : {};
  const nextPass = nextState.battlePass && typeof nextState.battlePass === "object"
    ? nextState.battlePass
    : {};
  if (currentPass.premium === true) {
    state.battlePass = { ...nextPass, premium: true };
  }

  const currentMessages = Array.isArray(currentState?.inbox?.messages)
    ? currentState.inbox.messages.filter((message) => message?.source === "friend-pass-gift")
    : [];
  if (currentMessages.length) {
    const incomingMessages = Array.isArray(nextState.inbox?.messages) ? nextState.inbox.messages : [];
    const incomingById = new Map(incomingMessages
      .filter((message) => message && typeof message.id === "string")
      .map((message) => [message.id, message]));
    const preservedMessages = currentMessages
      .filter((message) => incomingById.has(message.id))
      .map((message) => ({
        ...message,
        read: incomingById.get(message.id)?.read === true
      }));
    const preservedIds = new Set(preservedMessages.map((message) => message.id));
    state.inbox = {
      ...(nextState.inbox && typeof nextState.inbox === "object" ? nextState.inbox : {}),
      messages: [...incomingMessages.filter((message) => !preservedIds.has(message?.id)), ...preservedMessages].slice(-100)
    };
  }
  return state;
}

async function saveCurrentUser(request, env, uid) {
  const body = await request.json();
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const document = await getProfileDocument(env, uid, accessToken);
    if (!document || document.profile.banned === true) {
      return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    }
    const current = document.profile;
    const state = mergeFriendGiftState(
      current.state,
      mergeAdminGiftRewards(current.state, sanitizeGameState(body.state))
    );
    state.moneyVoid = boundedInteger(
      current.state?.moneyVoidSchema === MONEY_VOID_SCHEMA
        ? current.state.moneyVoid
        : boundedInteger(current.state?.moneyVoid, MAX_CURRENCY_BALANCE) * MONEY_VOID_SCALE,
      MAX_MONEY_VOID_CENTS
    );
    state.moneyVoidSchema = MONEY_VOID_SCHEMA;
    state.premiumPassVouchers = boundedInteger(current.state?.premiumPassVouchers, MAX_CURRENCY_BALANCE);
    state.neonStoreDiamondCredits = boundedInteger(current.state?.neonStoreDiamondCredits, MAX_CURRENCY_BALANCE);
    const currentAdmPassGiftCount = Number.isSafeInteger(current.state?.admPassGiftCount) &&
      current.state.admPassGiftCount >= 0
      ? current.state.admPassGiftCount
      : 0;
    state.admPassGiftCount = currentAdmPassGiftCount;
    if (current.admEnabled === true) {
      state.coins = ADM_BALANCE;
      state.diamonds = ADM_BALANCE;
      state.badges = {
        ...(state.badges || {}),
        "admin-account": current.badges?.["admin-account"] || Date.now()
      };
    }
    const equippedBadges = Array.isArray(current.equippedBadges) ? current.equippedBadges : [];
    state.equippedBadges = equippedBadges;
    const profile = {
      ...current,
      bestScore: Math.min(MAX_GAME_SCORE, Math.max(current.bestScore || 0, state.bestScore)),
      badges: { ...(current.badges || {}), ...state.badges },
      equippedBadges,
      nameColor: publicNameColor({ nameColor: state.nameColor, state }),
      leaderboardOptIn: state.leaderboardOptIn === true,
      region: typeof state.region === "string" ? state.region : "",
      state,
      updatedAt: Date.now()
    };
    const protectedCreatorSkins = Array.isArray(current.creatorGrantedSkins)
      ? current.creatorGrantedSkins
      : [];
    if (protectedCreatorSkins.length) {
      state.ownedSkins = [...new Set([
        ...(Array.isArray(state.ownedSkins) ? state.ownedSkins : []),
        ...protectedCreatorSkins
      ])];
    }
    if (!current.creatorOfficial) {
      delete state.badges[CREATOR_BADGE_ID];
      delete profile.badges[CREATOR_BADGE_ID];
    } else if (Number.isSafeInteger(current.badges?.[CREATOR_BADGE_ID])) {
      state.badges[CREATOR_BADGE_ID] = current.badges[CREATOR_BADGE_ID];
    }
    try {
      await writeProfile(env, profile, accessToken, false, { updateTime: document.updateTime });
      return jsonResponse({ profile: publicProfile(profile), state });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not save player data after concurrent changes.");
}

async function saveEquippedBadges(request, env, uid) {
  const { accessToken, profile: current, updateTime } = await currentUser(request, env, uid);
  if (!current) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
  const body = await request.json();
  if (!Array.isArray(body.equippedBadges) || body.equippedBadges.length > 3 ||
      body.equippedBadges.some((id) => typeof id !== "string" || !/^[a-z0-9-]{1,60}$/i.test(id)) ||
      new Set(body.equippedBadges).size !== body.equippedBadges.length) {
    return jsonResponse({ error: "Selecione até três emblemas válidos." }, 400);
  }
  const earnedBadges = current.badges && typeof current.badges === "object" ? current.badges : {};
  if (body.equippedBadges.some((id) =>
    !Number.isSafeInteger(earnedBadges[id]) || earnedBadges[id] <= 0)) {
    return jsonResponse({ error: "Só é possível equipar emblemas registrados na conta." }, 403);
  }
  const equippedBadges = body.equippedBadges;
  const state = {
    ...(current.state && typeof current.state === "object" ? current.state : {}),
    equippedBadges
  };
  const profile = { ...current, equippedBadges, state, updatedAt: Date.now() };
  await writeProfile(env, profile, accessToken, false, {
    updateTime,
    updateMask: ["equippedBadges", "state.equippedBadges", "updatedAt"]
  });
  return jsonResponse({ profile: publicProfile(profile), state });
}

async function deleteCurrentUser(request, env, uid) {
  const body = await request.json();
  if (typeof body.email !== "string" || typeof body.password !== "string") {
    return jsonResponse({ error: "Informe e-mail e senha para confirmar a exclusão." }, 400);
  }
  const auth = await firebaseAuth(env, "signInWithPassword", {
    email: body.email.trim(),
    password: body.password,
    returnSecureToken: true
  });
  if (auth.localId !== uid) return jsonResponse({ error: "A conta confirmada não corresponde à sessão atual." }, 403);
  const accessToken = await googleAccessToken(env);
  const profile = await getProfile(env, uid, accessToken);
  if (!profile) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
  const username = profile.normalizedName || profile.username.toLocaleLowerCase("pt-BR");
  const usernameDocumentId = await digestHex(username);
  await firebaseRequest(env, accessToken, ":commit", {
    method: "POST",
    body: JSON.stringify({
      writes: [
        { delete: `${projectRoot(env)}/usernames/${usernameDocumentId}` },
        { delete: `${projectRoot(env)}/users/${encodeURIComponent(uid)}` }
      ]
    })
  });
  await firebaseAuth(env, "delete", { idToken: auth.idToken });
  return jsonResponse({ deleted: true });
}

async function listLeaderboard(request, env) {
  const url = new URL(request.url);
  const isWeekly = url.searchParams.get("mode") === "weekly";
  const weekId = url.searchParams.get("week") || "";
  if (isWeekly && !/^\d{4}-\d{2}-\d{2}$/.test(weekId)) {
    return jsonResponse({ players: [] });
  }
  const isStateScope = url.searchParams.get("scope") === "state";
  const region = (url.searchParams.get("region") || "").trim();
  if (isStateScope && (!region || region.length > 80)) {
    return jsonResponse({ players: [] });
  }
  const filters = [
    {
      fieldFilter: {
        field: { fieldPath: "leaderboardOptIn" },
        op: "EQUAL",
        value: { booleanValue: true }
      }
    }
  ];
  if (!isWeekly) filters.push({
      fieldFilter: {
        field: { fieldPath: "bestScore" },
        op: "GREATER_THAN",
        value: { integerValue: "0" }
      }
  });
  if (isStateScope) {
    filters.push({
      fieldFilter: {
        field: { fieldPath: "region" },
        op: "EQUAL",
        value: { stringValue: region }
      }
    });
  }
  const accessToken = await googleAccessToken(env);
  const result = await firebaseRequest(env, accessToken, ":runQuery", {
    method: "POST",
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: "users" }],
        where: {
          compositeFilter: {
            op: "AND",
            filters
          }
        },
        ...(isWeekly ? {} : {
          orderBy: [{ field: { fieldPath: "bestScore" }, direction: "DESCENDING" }]
        }),
        limit: isWeekly ? 500 : 100
      }
    })
  });
  let players = result
    .filter((entry) => entry.document?.fields)
    .map((entry) => fromFirestoreFields(entry.document.fields));
  if (isWeekly) {
    players = players.flatMap((profile) => {
      const state = profile.state && typeof profile.state === "object" ? profile.state : {};
      const current = state.weeklyCompetition?.weekId === weekId ? state.weeklyCompetition : null;
      const historical = Array.isArray(state.weeklyHistory)
        ? state.weeklyHistory.find((week) => week?.weekId === weekId)
        : null;
      const score = Number(current?.score ?? historical?.score);
      return Number.isSafeInteger(score) && score > 0
        ? [{ ...profile, bestScore: boundedInteger(score, MAX_GAME_SCORE) }]
        : [];
    }).sort((left, right) =>
      right.bestScore - left.bestScore || left.username.localeCompare(right.username)
    ).slice(0, 100);
  }
  return jsonResponse({
    players: players.filter((profile) => profile.banned !== true).map((profile) => ({
      ...publicProfile(profile),
      uid: profile.uid || profile.name?.split("/").at(-1)
    }))
  });
}

async function getPublicProfile(env, uid) {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid)) return jsonResponse({ error: "Perfil inválido." }, 400);
  const accessToken = await googleAccessToken(env);
  const profile = await getProfile(env, uid, accessToken);
  if (!profile || profile.banned === true || profile.leaderboardOptIn !== true) return jsonResponse({ error: "Jogador não encontrado." }, 404);
  return jsonResponse({ profile: publicProfile(profile) });
}

function profileArray(profile, key) {
  return Array.isArray(profile[key]) ? profile[key] : [];
}

async function findProfileByUsername(env, accessToken, username) {
  const normalizedName = username.toLocaleLowerCase("pt-BR");
  const result = await firebaseRequest(env, accessToken, ":runQuery", {
    method: "POST",
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: "users" }],
        where: {
          fieldFilter: {
            field: { fieldPath: "normalizedName" },
            op: "EQUAL",
            value: firestoreValue(normalizedName)
          }
        },
        limit: 1
      }
    })
  });
  const document = result.find((entry) => entry.document?.fields)?.document;
  return document ? {
    profile: fromFirestoreFields(document.fields),
    updateTime: document.updateTime
  } : null;
}

async function findProfileByPlayerId(env, accessToken, playerId) {
  const rawId = playerId.trim();
  if (!rawId.toUpperCase().startsWith("NV-") && /^[A-Za-z0-9_-]{9,128}$/.test(rawId)) {
    const direct = await getProfileDocument(env, rawId, accessToken);
    if (direct) return direct;
  }
  const normalizedId = playerId.trim().toUpperCase();
  const uidPart = normalizedId.startsWith("NV-") ? normalizedId.slice(3) : normalizedId;
  if (!/^[A-Z0-9_-]{8,128}$/.test(uidPart)) return null;
  if (uidPart.length > 8) {
    const direct = await getProfileDocument(env, uidPart, accessToken);
    if (direct) return direct;
  }
  const result = await firebaseRequest(env, accessToken, ":runQuery", {
    method: "POST",
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: "users" }],
        where: {
          fieldFilter: {
            field: { fieldPath: "playerId" },
            op: "EQUAL",
            value: firestoreValue(`NV-${uidPart.slice(0, 8)}`)
          }
        },
        limit: 1
      }
    })
  });
  const document = result.find((entry) => entry.document?.fields)?.document;
  if (document) {
    return { profile: fromFirestoreFields(document.fields), updateTime: document.updateTime };
  }

  const legacyProfiles = await firebaseRequest(env, accessToken, ":runQuery", {
    method: "POST",
    body: JSON.stringify({
      structuredQuery: { from: [{ collectionId: "users" }], limit: 1000 }
    })
  });
  const legacyDocument = legacyProfiles.find((entry) => {
    if (!entry.document?.fields) return false;
    const profile = fromFirestoreFields(entry.document.fields);
    return profile.uid?.slice(0, 8).toUpperCase() === uidPart.slice(0, 8);
  })?.document;
  return legacyDocument
    ? { profile: fromFirestoreFields(legacyDocument.fields), updateTime: legacyDocument.updateTime }
    : null;
}

async function writeSocialProfiles(env, accessToken, documents) {
  await firebaseRequest(env, accessToken, ":commit", {
    method: "POST",
    body: JSON.stringify({
      writes: documents.map(({ profile, updateTime }) => ({
        update: {
          name: `${projectRoot(env)}/users/${encodeURIComponent(profile.uid)}`,
          fields: Object.fromEntries(
            Object.entries(profile).map(([key, value]) => [key, firestoreValue(value)])
          )
        },
        currentDocument: { updateTime }
      }))
    })
  });
}

async function mutateFriendProfiles(env, accessToken, firstUid, secondUid, mutate) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const [first, second] = await Promise.all([
      getProfileDocument(env, firstUid, accessToken),
      getProfileDocument(env, secondUid, accessToken)
    ]);
    if (!first || !second || first.profile.banned === true || second.profile.banned === true) {
      return jsonResponse({ error: "Jogador não encontrado." }, 404);
    }
    const updated = mutate(first.profile, second.profile);
    if (updated instanceof Response) return updated;
    try {
      await writeSocialProfiles(env, accessToken, [
        { profile: { ...first.profile, ...updated.first }, updateTime: first.updateTime },
        { profile: { ...second.profile, ...updated.second }, updateTime: second.updateTime }
      ]);
      return null;
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not update friends after concurrent changes.");
}

async function listFriends(env, uid) {
  const accessToken = await googleAccessToken(env);
  const current = await getProfileDocument(env, uid, accessToken);
  if (!current) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
  const friendUids = profileArray(current.profile, "friends");
  const friends = (await Promise.all(friendUids.map((friendUid) => getProfile(env, friendUid, accessToken))))
    .filter((profile) => profile && profile.banned !== true)
    .map((profile) => ({
      uid: profile.uid,
      playerId: profile.playerId || `NV-${profile.uid?.slice(0, 8).toUpperCase() || ""}`,
      username: profile.username,
      nameColor: publicNameColor(profile),
      admEnabled: profile.admEnabled === true,
      creatorOfficial: profile.creatorOfficial === true,
      bestScore: profile.bestScore || 0
    }));
  return jsonResponse({
    friends,
    incoming: profileArray(current.profile, "friendRequestsReceived"),
    outgoing: profileArray(current.profile, "friendRequestsSent")
  });
}

async function sendFriendRequest(request, env, uid) {
  const body = await request.json();
  if (!["id", "username"].includes(body.identifierType) || typeof body.identifier !== "string") {
    return jsonResponse({ error: "Informe um ID ou nome de conta válido." }, 400);
  }
  const identifier = body.identifier.trim();
  if (!identifier || identifier.length > 128 ||
      (body.identifierType === "username" && !validateUsername(identifier))) {
    return jsonResponse({ error: "Informe um ID ou nome de conta válido." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  const target = body.identifierType === "id"
    ? await getProfileDocument(env, identifier, accessToken)
    : await findProfileByUsername(env, accessToken, identifier);
  if (!target || target.profile.banned === true) {
    return jsonResponse({ error: "Jogador não encontrado." }, 404);
  }
  const targetUid = target.profile.uid;
  if (!targetUid || targetUid === uid) return jsonResponse({ error: "Não é possível adicionar a própria conta." }, 400);
  const requestId = encodeBase64Url(crypto.getRandomValues(new Uint8Array(16)));
  const createdAt = Date.now();
  const incoming = { id: requestId, uid, username: "", createdAt };
  const outgoing = { id: requestId, uid: targetUid, username: target.profile.username, createdAt };
  const result = await mutateFriendProfiles(env, accessToken, uid, targetUid, (sender, recipient) => {
    if (profileArray(sender, "friends").includes(targetUid)) {
      return jsonResponse({ error: "Essa conta já está na sua lista de amigos." }, 409);
    }
    const sentRequests = profileArray(sender, "friendRequestsSent");
    const receivedRequests = profileArray(recipient, "friendRequestsReceived");
    if (sentRequests.some((entry) => entry.uid === targetUid) ||
        receivedRequests.some((entry) => entry.uid === uid) ||
        profileArray(recipient, "friendRequestsSent").some((entry) => entry.uid === uid)) {
      return jsonResponse({ error: "Já existe uma solicitação de amizade entre essas contas." }, 409);
    }
    incoming.username = sender.username;
    return {
      first: { friendRequestsSent: [...sentRequests, outgoing] },
      second: { friendRequestsReceived: [...receivedRequests, incoming] }
    };
  });
  if (result) return result;
  return jsonResponse({ request: outgoing }, 201);
}

async function answerFriendRequest(env, uid, requestId, accept) {
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(requestId)) {
    return jsonResponse({ error: "Solicitação inválida." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  const current = await getProfileDocument(env, uid, accessToken);
  const incoming = profileArray(current?.profile || {}, "friendRequestsReceived")
    .find((entry) => entry.id === requestId);
  if (!current || !incoming?.uid) return jsonResponse({ error: "Solicitação não encontrada." }, 404);
  const senderUid = incoming.uid;
  const result = await mutateFriendProfiles(env, accessToken, uid, senderUid, (recipient, sender) => {
    const pending = profileArray(recipient, "friendRequestsReceived")
      .find((entry) => entry.id === requestId && entry.uid === senderUid);
    const sent = profileArray(sender, "friendRequestsSent")
      .find((entry) => entry.id === requestId && entry.uid === uid);
    if (!pending || !sent) return jsonResponse({ error: "A solicitação não está mais disponível." }, 409);
    const recipientFields = {
      friendRequestsReceived: profileArray(recipient, "friendRequestsReceived")
        .filter((entry) => entry.id !== requestId)
    };
    const senderFields = {
      friendRequestsSent: profileArray(sender, "friendRequestsSent")
        .filter((entry) => entry.id !== requestId)
    };
    if (accept) {
      recipientFields.friends = [...new Set([...profileArray(recipient, "friends"), senderUid])];
      senderFields.friends = [...new Set([...profileArray(sender, "friends"), uid])];
    }
    return { first: recipientFields, second: senderFields };
  });
  if (result) return result;
  return jsonResponse({ accepted: accept });
}

async function removeFriend(env, uid, friendUid) {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(friendUid) || friendUid === uid) {
    return jsonResponse({ error: "Amigo inválido." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  const result = await mutateFriendProfiles(env, accessToken, uid, friendUid, (current, friend) => {
    if (!profileArray(current, "friends").includes(friendUid)) {
      return jsonResponse({ error: "Essa conta não está na sua lista de amigos." }, 404);
    }
    return {
      first: { friends: profileArray(current, "friends").filter((entry) => entry !== friendUid) },
      second: { friends: profileArray(friend, "friends").filter((entry) => entry !== uid) }
    };
  });
  if (result) return result;
  return jsonResponse({ removed: true });
}

async function friendProfile(env, uid, friendUid) {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(friendUid)) return jsonResponse({ error: "Perfil inválido." }, 400);
  const accessToken = await googleAccessToken(env);
  const current = await getProfile(env, uid, accessToken);
  if (!profileArray(current || {}, "friends").includes(friendUid)) {
    return jsonResponse({ error: "Esse perfil está disponível apenas para amigos." }, 403);
  }
  const friend = await getProfile(env, friendUid, accessToken);
  if (!friend || friend.banned === true) return jsonResponse({ error: "Jogador não encontrado." }, 404);
  const state = friend.state && typeof friend.state === "object" ? friend.state : {};
  const battlePass = state.battlePass && typeof state.battlePass === "object" ? state.battlePass : {};
  return jsonResponse({
    profile: {
      ...publicProfile(friend),
      ownedSkins: Array.isArray(state.ownedSkins) ? state.ownedSkins : [],
      equippedSkins: state.equippedSkins && typeof state.equippedSkins === "object" ? state.equippedSkins : {},
      battlePass: {
        level: Number.isSafeInteger(battlePass.level) ? battlePass.level : 1,
        premium: battlePass.premium === true
      }
    }
  });
}

async function giftBattlePass(request, env, uid, friendUid) {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(friendUid) || friendUid === uid) {
    return jsonResponse({ error: "Amigo inválido." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  let giftReceipt;
  const result = await mutateFriendProfiles(env, accessToken, uid, friendUid, (sender, recipient) => {
    if (!profileArray(sender, "friends").includes(friendUid) ||
        !profileArray(recipient, "friends").includes(uid)) {
      return jsonResponse({ error: "Só é possível enviar presentes a um amigo." }, 403);
    }
    const senderState = sender.state && typeof sender.state === "object" ? sender.state : {};
    const senderDiamonds = Number.isSafeInteger(senderState.diamonds) ? senderState.diamonds : 0;
    const admPassGiftCount = Number.isSafeInteger(senderState.admPassGiftCount) &&
      senderState.admPassGiftCount >= 0
      ? senderState.admPassGiftCount
      : 0;
    if (sender.admEnabled === true && admPassGiftCount >= 10) {
      return jsonResponse({ error: "O limite de 10 Passes do modo ADM foi atingido." }, 409);
    }
    if (sender.admEnabled !== true && senderDiamonds < 600) {
      return jsonResponse({ error: "Você precisa de 600 diamantes para presentear o Passe." }, 409);
    }
    const friendPassGiftCount = Number.isSafeInteger(senderState.friendPassGiftCount) &&
      senderState.friendPassGiftCount >= 0
      ? senderState.friendPassGiftCount + 1
      : 1;
    const recipientState = recipient.state && typeof recipient.state === "object" ? recipient.state : {};
    const recipientPass = recipientState.battlePass && typeof recipientState.battlePass === "object"
      ? recipientState.battlePass
      : {};
    if (recipientPass.premium === true) {
      return jsonResponse({ error: "Seu amigo já possui o Passe Neon Ouro." }, 409);
    }
    const senderInbox = senderState.inbox && typeof senderState.inbox === "object" ? senderState.inbox : {};
    const recipientInbox = recipientState.inbox && typeof recipientState.inbox === "object"
      ? recipientState.inbox
      : {};
    const now = Date.now();
    const giftMessage = {
      id: encodeBase64Url(crypto.getRandomValues(new Uint8Array(12))),
      title: { "pt-BR": "Passe Neon Ouro recebido!", en: "Neon Gold Pass received!" },
      body: {
        "pt-BR": `Você recebeu o Passe Neon Ouro de ${sender.username}.`,
        en: `You received the Neon Gold Pass from ${sender.username}.`
      },
      createdAt: now,
      read: false,
      source: "friend-pass-gift"
    };
    const nextDiamonds = sender.admEnabled === true ? ADM_BALANCE : senderDiamonds - 600;
    const nextAdmPassGiftCount = sender.admEnabled === true ? admPassGiftCount + 1 : admPassGiftCount;
    giftReceipt = {
      cost: sender.admEnabled === true ? 0 : 600,
      diamonds: nextDiamonds,
      friendPassGiftCount,
      admPassGiftCount: nextAdmPassGiftCount
    };
    return {
      first: {
        state: {
          ...senderState,
          diamonds: nextDiamonds,
          friendPassGiftCount,
          admPassGiftCount: nextAdmPassGiftCount,
          inbox: { ...senderInbox }
        },
        updatedAt: now
      },
      second: {
        state: {
          ...recipientState,
          battlePass: { ...recipientPass, premium: true },
          inbox: {
            ...recipientInbox,
            messages: [...(Array.isArray(recipientInbox.messages) ? recipientInbox.messages : []), giftMessage].slice(-100)
          }
        },
        updatedAt: now
      }
    };
  });
  if (result) return result;
  return jsonResponse({ gifted: true, cost: 600, ...giftReceipt });
}

async function giftFriendResource(request, env, uid, friendUid) {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(friendUid) || friendUid === uid) {
    return jsonResponse({ error: "Amigo inválido." }, 400);
  }
  const body = await request.json();
  if (!["coins", "diamonds"].includes(body.type) ||
      !Number.isSafeInteger(body.amount) || body.amount < 1 || body.amount > 1_000_000) {
    return jsonResponse({ error: "Informe uma quantidade válida entre 1 e 1.000.000." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  let giftReceipt;
  const result = await mutateFriendProfiles(env, accessToken, uid, friendUid, (sender, recipient) => {
    if (!profileArray(sender, "friends").includes(friendUid) ||
        !profileArray(recipient, "friends").includes(uid)) {
      return jsonResponse({ error: "Só é possível enviar presentes a um amigo." }, 403);
    }
    const senderState = sender.state && typeof sender.state === "object" ? sender.state : {};
    const balance = Number.isSafeInteger(senderState[body.type]) && senderState[body.type] >= 0
      ? senderState[body.type]
      : 0;
    const senderIsAdm = sender.admEnabled === true;
    const maximumAmount = senderIsAdm ? (body.type === "coins" ? 10_000 : 1_000) : 1_000_000;
    if (body.amount > maximumAmount) {
      return jsonResponse({
        error: `O limite ADM por presente é ${maximumAmount.toLocaleString("pt-BR")}.`
      }, 400);
    }
    if (!senderIsAdm && balance < body.amount) {
      return jsonResponse({ error: "Saldo insuficiente para enviar esse presente." }, 409);
    }
    const giftCount = Number.isSafeInteger(senderState.friendResourceGiftCount) &&
      senderState.friendResourceGiftCount >= 0
      ? senderState.friendResourceGiftCount
      : 0;
    const spentKey = body.type === "coins" ? "friendGiftCoinsSpent" : "friendGiftDiamondsSpent";
    const spent = Number.isSafeInteger(senderState[spentKey]) && senderState[spentKey] >= 0
      ? senderState[spentKey]
      : 0;
    const spentCoins = Number.isSafeInteger(senderState.friendGiftCoinsSpent) && senderState.friendGiftCoinsSpent >= 0
      ? senderState.friendGiftCoinsSpent
      : 0;
    const spentDiamonds = Number.isSafeInteger(senderState.friendGiftDiamondsSpent) && senderState.friendGiftDiamondsSpent >= 0
      ? senderState.friendGiftDiamondsSpent
      : 0;
    if (!Number.isSafeInteger(giftCount + 1) || !Number.isSafeInteger(spent + body.amount)) {
      return jsonResponse({ error: "O limite de presentes desta conta foi atingido." }, 409);
    }
    const recipientState = recipient.state && typeof recipient.state === "object" ? recipient.state : {};
    const recipientInbox = recipientState.inbox && typeof recipientState.inbox === "object"
      ? recipientState.inbox
      : {};
    const reward = {
      id: encodeBase64Url(crypto.getRandomValues(new Uint8Array(12))),
      type: body.type,
      amount: body.amount,
      source: "friend-gift",
      senderUsername: sender.username,
      createdAt: Date.now(),
      claimed: false
    };
    const now = reward.createdAt;
    const nextBalance = senderIsAdm ? ADM_BALANCE : balance - body.amount;
    const nextSpent = senderIsAdm ? spent : spent + body.amount;
    giftReceipt = {
      type: body.type,
      amount: body.amount,
      balance: nextBalance,
      friendResourceGiftCount: giftCount + 1,
      friendGiftCoinsSpent: body.type === "coins" ? nextSpent : spentCoins,
      friendGiftDiamondsSpent: body.type === "diamonds" ? nextSpent : spentDiamonds
    };
    return {
      first: {
        state: {
          ...senderState,
          [body.type]: nextBalance,
          friendResourceGiftCount: giftCount + 1,
          [spentKey]: nextSpent
        },
        updatedAt: now
      },
      second: {
        state: {
          ...recipientState,
          inbox: {
            ...recipientInbox,
            rewards: [...(Array.isArray(recipientInbox.rewards) ? recipientInbox.rewards : []), reward].slice(-100)
          }
        },
        updatedAt: now
      }
    };
  });
  if (result) return result;
  return jsonResponse({ gifted: true, ...giftReceipt });
}

function clanMembers(clan) {
  return Array.isArray(clan.members) ? clan.members : [];
}

function clanRequests(clan) {
  return Array.isArray(clan.joinRequests) ? clan.joinRequests : [];
}

const CLAN_UPGRADE_TYPES = ["attack", "defense", "health", "fireRate"];
const CLAN_AI_ARCHETYPES = [
  "Aurora", "Cometa", "Nebulosa", "Estelar", "Solar", "Eclipse",
  "Pioneiros", "Horizonte", "Vanguarda", "Órbita", "Constelação", "Nova"
];

function clanUpgrades(clan) {
  const upgrades = clan.upgrades && typeof clan.upgrades === "object" ? clan.upgrades : {};
  return Object.fromEntries(CLAN_UPGRADE_TYPES.map((type) => [
    type,
    Number.isSafeInteger(upgrades[type]) ? Math.max(1, Math.min(25, upgrades[type])) : 1
  ]));
}

function clanCards(clan) {
  const cards = clan.cards && typeof clan.cards === "object" ? clan.cards : {};
  return Object.fromEntries(CLAN_UPGRADE_TYPES.map((type) => [
    type, boundedInteger(cards[type], 1_000_000)
  ]));
}

function clanLocalDate(now = Date.now()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function clanBattleClock(now = Date.now()) {
  const [year, month, day] = clanLocalDate(now).split("-").map(Number);
  const startsAt = Date.UTC(year, month - 1, day, 21, 0, 0);
  return { startsAt, endsAt: startsAt + 5 * 60 * 1000, date: clanLocalDate(now) };
}

function clanClockForDate(date) {
  const [year, month, day] = date.split("-").map(Number);
  const startsAt = Date.UTC(year, month - 1, day, 21, 0, 0);
  return { startsAt, endsAt: startsAt + 5 * 60 * 1000, date };
}

function clanShiftDate(date, days) {
  const [year, month, day] = date.split("-").map(Number);
  const shifted = new Date(Date.UTC(year, month - 1, day + days));
  return shifted.toISOString().slice(0, 10);
}

function clanWeekKey(now = Date.now()) {
  const [year, month, day] = clanLocalDate(now).split("-").map(Number);
  const localDate = new Date(Date.UTC(year, month - 1, day));
  const daysSinceSunday = localDate.getUTCDay();
  localDate.setUTCDate(localDate.getUTCDate() - daysSinceSunday);
  if (daysSinceSunday === 0 && now < Date.UTC(year, month - 1, day, 21, 0, 0)) {
    localDate.setUTCDate(localDate.getUTCDate() - 7);
  }
  return localDate.toISOString().slice(0, 10);
}

function clanBattleResult(clan, date) {
  const upgrades = clanUpgrades(clan);
  const prepared = clan.preparedFor === date && clan.preparedUpgrades &&
    typeof clan.preparedUpgrades === "object" ? clan.preparedUpgrades : upgrades;
  const level = (type) => Number.isSafeInteger(prepared[type])
    ? Math.max(1, Math.min(upgrades[type], prepared[type]))
    : upgrades[type];
  const maxHealth = Math.round(4000 * (1 + (level("health") - 1) * 0.1));
  const hitDamage = Math.round(250 * (1 + (level("attack") - 1) * 0.1));
  const hitInterval = Math.max(500, 3000 - (level("fireRate") - 1) * 100);
  const enemyDamage = Math.max(25, Math.round(200 * (1 - (level("defense") - 1) * 0.03)));
  let shipHealth = maxHealth;
  let enemyHealth = 4000;
  let elapsed = 0;
  let nextShipAttack = hitInterval;
  let nextEnemyAttack = 2000;
  while (elapsed < 5 * 60 * 1000 && shipHealth > 0 && enemyHealth > 0) {
    elapsed = Math.min(nextShipAttack, nextEnemyAttack, 5 * 60 * 1000);
    if (elapsed === nextShipAttack) {
      enemyHealth -= hitDamage;
      nextShipAttack += hitInterval;
    }
    if (elapsed === nextEnemyAttack) {
      shipHealth -= enemyDamage;
      nextEnemyAttack += 2000;
    }
  }
  shipHealth = Math.max(0, shipHealth);
  enemyHealth = Math.max(0, enemyHealth);
  const defended = enemyHealth === 0;
  const healthRatio = shipHealth / maxHealth;
  const damageLevel = defended
    ? healthRatio > 0.5 ? "low" : "total"
    : enemyHealth <= 400 ? "low" : "total";
  const reward = defended ? 60 : damageLevel === "low" ? 50 : 20;
  return {
    date,
    defended,
    shipHealth,
    maxHealth,
    enemyHealth,
    enemyMaxHealth: 4000,
    elapsedMs: elapsed,
    rewardTrophies: reward,
    damageLevel
  };
}

function clanAiTrophies(clan, now = Date.now()) {
  const base = boundedInteger(clan.aiBaseTrophies, 3000);
  const createdAt = Number.isSafeInteger(clan.createdAt) ? clan.createdAt : now;
  const growth = boundedInteger(clan.aiGrowthPerWeek, 3000);
  const weeks = Math.max(0, Math.floor((now - createdAt) / (7 * 24 * 60 * 60 * 1000)));
  return Math.min(3000, Math.max(boundedInteger(clan.trophies, 3000), base + weeks * growth));
}

function clanAiWeeklyScore(clan, weekId, now) {
  const startsAt = Date.parse(`${weekId}T03:00:00Z`);
  const progress = Math.max(0, Math.min(1, (now - startsAt) / (7 * 24 * 60 * 60 * 1000)));
  return Math.floor(boundedInteger(clan.aiGrowthPerWeek, 3000) * progress);
}

function publicClan(clan, viewerUid, viewerIsMember = null) {
  const members = clanMembers(clan);
  const memberCount = Number.isSafeInteger(clan.memberCount) && clan.memberCount >= 0
    ? clan.memberCount + boundedInteger(clan.hiredAi, 15) + boundedInteger(clan.aiMembers, 200)
    : members.length + boundedInteger(clan.hiredAi, 15) + boundedInteger(clan.aiMembers, 200);
  const isMember = typeof viewerIsMember === "boolean"
    ? viewerIsMember
    : members.some((member) => member.uid === viewerUid);
  return {
    id: clan.id,
    name: clan.name,
    description: clan.description,
    crestId: clan.crestId,
    access: clan.access,
    trophies: clan.aiGenerated === true
      ? clanAiTrophies(clan)
      : boundedInteger(clan.trophies, 3000),
    memberCount,
    isAi: clan.aiGenerated === true,
    aiTier: clan.aiGenerated === true ? clan.aiTier : null,
    acquiredBy: clan.acquiredBy || null,
    likes: Array.isArray(clan.likes) ? clan.likes.filter((value) => typeof value === "string").length : 0,
    aiInterest: boundedInteger(clan.aiInterest, 1000),
    likedByViewer: Array.isArray(clan.likes) ? clan.likes.includes(viewerUid) : false,
    leaderUid: clan.leaderUid,
    isMember,
    isLeader: clan.leaderUid === viewerUid,
    ...(isMember ? {
      guildCoins: clan.admInfiniteGuildCoins && clan.leaderUid === viewerUid
        ? 1_000_000_000
        : boundedInteger(clan.guildCoins, 1_000_000_000),
      guildBalance: clan.admInfiniteGuildCoins && clan.leaderUid === viewerUid
        ? 1_000_000_000
        : boundedInteger(clan.guildWallets?.[viewerUid], 1_000_000_000),
      upgrades: clanUpgrades(clan),
      cards: clanCards(clan),
      ownedCrests: Array.isArray(clan.ownedCrests) ? clan.ownedCrests : [clan.crestId],
      guildSkins: clan.guildSkins === true,
      hiredAi: Number.isSafeInteger(clan.hiredAi) ? clan.hiredAi : 0,
      preparedUpgrades: clan.preparedFor === clanLocalDate()
        ? clan.preparedUpgrades
        : clanUpgrades(clan),
      battleDate: typeof clan.battleDate === "string" ? clan.battleDate : "",
      battleResult: clan.battleResult || null,
      weeklyTrophies: boundedInteger(clan.weeklyTrophies, 3000),
      weekId: typeof clan.weekId === "string" ? clan.weekId : "",
      weeklyMedal: clan.weeklyMedal || null,
      aiControlled: clan.aiControlled === true
    } : {})
  };
}

async function getFirestoreDocument(env, accessToken, path) {
  try {
    const document = await firebaseRequest(env, accessToken, `/${path}`);
    return { fields: fromFirestoreFields(document.fields), updateTime: document.updateTime };
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

async function getClanDocument(env, accessToken, clanId) {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(clanId)) return null;
  const document = await getFirestoreDocument(env, accessToken, `clans/${encodeURIComponent(clanId)}`);
  return document ? { clan: document.fields, updateTime: document.updateTime } : null;
}

async function commitClanWrites(env, accessToken, writes) {
  await firebaseRequest(env, accessToken, ":commit", {
    method: "POST",
    body: JSON.stringify({
      writes: writes.map(({ path, fields, updateTime, create, delete: shouldDelete }) => shouldDelete
        ? {
          delete: `${projectRoot(env)}/${path}`,
          ...(updateTime ? { currentDocument: { updateTime } } : {})
        }
        : {
          update: {
            name: `${projectRoot(env)}/${path}`,
            fields: Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, firestoreValue(value)]))
          },
          ...(create ? { currentDocument: { exists: false } } :
            updateTime ? { currentDocument: { updateTime } } : {})
        })
    })
  });
}

async function clanMemberActivityWrite(env, accessToken, uid, clanId, now, active = true) {
  const path = `clanMemberActivity/${encodeURIComponent(uid)}`;
  const document = await getFirestoreDocument(env, accessToken, path);
  return {
    path,
    fields: {
      uid,
      clanId,
      active,
      lastActivityAt: now,
      warningSentAt: 0,
      nextCheckAt: active ? now + CLAN_INACTIVITY_WARNING_MS : Number.MAX_SAFE_INTEGER,
      updatedAt: now
    },
    ...(document ? { updateTime: document.updateTime } : { create: true })
  };
}

async function queryClanDocuments(env, accessToken, { cursor = "", limit = 500, aiOnly = false } = {}) {
  const structuredQuery = {
    from: [{ collectionId: "clans" }],
    orderBy: [{ field: { fieldPath: "__name__" }, direction: "ASCENDING" }],
    limit,
    ...(aiOnly ? {
      where: {
        fieldFilter: {
          field: { fieldPath: "aiGenerated" },
          op: "EQUAL",
          value: { booleanValue: true }
        }
      }
    } : {}),
    ...(cursor ? {
      startAt: {
        values: [{ referenceValue: `${projectRoot(env)}/clans/${cursor}` }],
        before: false
      }
    } : {})
  };
  const result = await firebaseRequest(env, accessToken, ":runQuery", {
    method: "POST",
    body: JSON.stringify({ structuredQuery })
  });
  return result.filter((entry) => entry.document?.fields)
    .map((entry) => ({
      clan: fromFirestoreFields(entry.document.fields),
      updateTime: entry.document.updateTime,
      documentId: entry.document.name.split("/").pop()
    }));
}

async function listClans(env, uid, cursor = "") {
  if (cursor && !/^[A-Za-z0-9_-]{1,128}$/.test(cursor)) {
    return jsonResponse({ error: "Cursor de clãs inválido." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  const profile = await getProfile(env, uid, accessToken);
  if (!profile) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
  const documents = await queryClanDocuments(env, accessToken, {
    cursor, limit: CLAN_PAGE_SIZE + 1
  });
  const hasMore = documents.length > CLAN_PAGE_SIZE;
  const page = documents.slice(0, CLAN_PAGE_SIZE);
  const clans = page.filter(({ clan }) => !clan.acquiredBy)
    .map(({ clan }) => publicClan(clan, uid, profile.clanId === clan.id))
    .filter((clan) => typeof clan.id === "string" && typeof clan.name === "string")
    .sort((left, right) => right.trophies - left.trophies || left.name.localeCompare(right.name));
  const ownDocument = profile?.clanId ? await getClanDocument(env, accessToken, profile.clanId) : null;
  return jsonResponse({
    clans,
    nextCursor: hasMore ? page.at(-1)?.documentId || null : null,
    ownClan: ownDocument ? publicClan(ownDocument.clan, uid) : null
  });
}

async function createClan(request, env, uid) {
  const body = await request.json();
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const description = typeof body.description === "string" ? body.description.trim() : "";
  const crestId = Number(body.crestId);
  if (!/^[\p{L}\p{N}][\p{L}\p{N} _.-]{2,23}$/u.test(name) ||
      description.length > 200 || !["public", "approval", "closed"].includes(body.access) ||
      !Number.isInteger(crestId) || crestId < 1 || crestId > 30) {
    return jsonResponse({ error: "Confira o nome, a descrição, o brasão e o tipo de acesso." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  const profileDocument = await getProfileDocument(env, uid, accessToken);
  if (!profileDocument) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
  if (profileDocument.profile.clanId) return jsonResponse({ error: "Você já faz parte de um clã." }, 409);

  const state = profileDocument.profile.state && typeof profileDocument.profile.state === "object"
    ? profileDocument.profile.state
    : {};
  const isAdm = profileDocument.profile.admEnabled === true;
  const balance = Number.isSafeInteger(state.coins) && state.coins >= 0 ? state.coins : 0;
  if (!isAdm && balance < 1500) return jsonResponse({ error: "Você precisa de 1.500 Neon-moedas para criar um clã." }, 409);
  const normalizedName = name.normalize("NFKC").toLocaleLowerCase("pt-BR");
  const nameId = await digestHex(normalizedName);
  const clanId = crypto.randomUUID();
  const now = Date.now();
  const clan = {
    id: clanId, name, normalizedName, description, crestId, access: body.access,
    leaderUid: uid, members: [{
      uid, username: profileDocument.profile.username || "Jogador", role: "leader",
      joinedAt: now, lastActivityAt: now, inactivityWarningAt: 0
    }],
    joinRequests: [], memberCount: 1, trophies: 0, guildCoins: 4000,
    likes: [], aiInterest: 0,
    ownedCrests: Array.from({ length: 30 }, (_, index) => index + 1),
    upgrades: Object.fromEntries(CLAN_UPGRADE_TYPES.map((type) => [type, 1])),
    guildWallets: { [uid]: 0 }, aiMembers: 0, admInfiniteGuildCoins: isAdm,
    cards: Object.fromEntries(CLAN_UPGRADE_TYPES.map((type) => [type, 0])),
    guildSkins: false, hiredAi: 0, weeklyTrophies: 0, weekId: clanWeekKey(now),
    weeklyScores: { [clanWeekKey(now)]: 0 },
    weeklyEligibility: { [clanWeekKey(now)]: false },
    preparedUpgrades: Object.fromEntries(CLAN_UPGRADE_TYPES.map((type) => [type, 1])),
    preparedFor: "", battleDate: "", claimedBattleMembers: [],
    completedBattleDates: [], weeklyMedal: null, createdAt: now, updatedAt: now
  };
  const profile = {
    ...profileDocument.profile, clanId,
    state: {
      ...state,
      coins: isAdm ? ADM_BALANCE : balance - 1500,
      clanCoinsSpent: boundedInteger(state.clanCoinsSpent, MAX_CURRENCY_BALANCE) + (isAdm ? 0 : 1500)
    },
    updatedAt: now
  };
  const activityWrite = await clanMemberActivityWrite(env, accessToken, uid, clanId, now);
  try {
    await commitClanWrites(env, accessToken, [
      { path: `clans/${clanId}`, fields: clan, create: true },
      { path: `clanNames/${nameId}`, fields: { clanId, normalizedName }, create: true },
      activityWrite,
      {
        path: `users/${encodeURIComponent(uid)}`,
        fields: profile,
        updateTime: profileDocument.updateTime
      }
    ]);
  } catch (error) {
    if (error.status === 409) {
      return jsonResponse({ error: "Esse nome de clã já está em uso ou sua conta foi atualizada. Atualize e tente novamente." }, 409);
    }
    throw error;
  }
  return jsonResponse({
    clan: publicClan(clan, uid),
    coins: profile.state.coins,
    clanCoinsSpent: profile.state.clanCoinsSpent
  }, 201);
}

async function clanDetails(env, uid, clanId) {
  const accessToken = await googleAccessToken(env);
  const document = await getClanDocument(env, accessToken, clanId);
  if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
  const clan = document.clan;
  const members = clanMembers(clan).map((member) => ({
    uid: member.uid, username: member.username || "Jogador",
    role: member.role, joinedAt: member.joinedAt
  }));
  const requests = clan.leaderUid === uid
    ? clanRequests(clan).map((entry) => ({ uid: entry.uid, username: entry.username || "Jogador" }))
    : [];
  const memberView = publicClan(clan, uid);
  const viewerProfile = await getProfile(env, uid, accessToken);
  if (viewerProfile?.admEnabled === true && members.some((member) => member.uid === uid)) {
    memberView.guildBalance = 1_000_000_000;
    memberView.guildCoins = 1_000_000_000;
  }
  return jsonResponse({
    clan: {
      ...memberView,
      members,
      joinRequests: requests,
      aiOffers: Array.isArray(clan.aiOffers) ? clan.aiOffers : [],
      acquiredClans: Array.isArray(clan.acquiredClans) ? clan.acquiredClans : [],
      saleOffers: playerClanSaleOffers(clan, uid)
    }
  });
}

async function joinClan(env, uid, clanId) {
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const [clanDocument, profileDocument] = await Promise.all([
      getClanDocument(env, accessToken, clanId),
      getProfileDocument(env, uid, accessToken)
    ]);
    if (!clanDocument) return jsonResponse({ error: "Clã não encontrado." }, 404);
    if (!profileDocument) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    const clan = clanDocument.clan;
    const profile = profileDocument.profile;
    if (profile.clanId) return jsonResponse({ error: "Você já faz parte de um clã." }, 409);
    if (clan.acquiredBy) return jsonResponse({ error: "Este clã já foi adquirido." }, 409);
    if (clan.access === "closed") return jsonResponse({ error: "Este clã está fechado para novos membros." }, 403);
    if (clanMembers(clan).length + boundedInteger(clan.hiredAi, 15) + boundedInteger(clan.aiMembers, 200) >= 200) {
      return jsonResponse({ error: "Este clã já atingiu o limite de 200 membros." }, 409);
    }
    if (clanMembers(clan).some((member) => member.uid === uid)) {
      return jsonResponse({ error: "Sua conta já consta na lista de membros." }, 409);
    }
    const now = Date.now();
    const nextClan = { ...clan, updatedAt: now };
    const writes = [];
    const aiAutoApproval = clan.aiGenerated === true && clan.access === "approval";
    if (clan.access === "approval" && !aiAutoApproval) {
      if (clanRequests(clan).some((entry) => entry.uid === uid)) {
        return jsonResponse({ error: "Sua solicitação já está aguardando resposta." }, 409);
      }
      nextClan.joinRequests = [...clanRequests(clan), {
        uid, username: profile.username || "Jogador", requestedAt: now
      }];
    } else {
      nextClan.members = [...clanMembers(clan), {
        uid, username: profile.username || "Jogador", role: "member",
        joinedAt: now, lastActivityAt: now, inactivityWarningAt: 0
      }];
      nextClan.memberCount = clanMembers(clan).length + 1;
      writes.push({
        path: `users/${encodeURIComponent(uid)}`,
        fields: { ...profile, clanId: clan.id, updatedAt: now },
        updateTime: profileDocument.updateTime
      });
    }
    try {
      const clanWrites = [
        { path: `clans/${clan.id}`, fields: nextClan, updateTime: clanDocument.updateTime },
        ...writes
      ];
      if (clan.access === "public" || aiAutoApproval) {
        clanWrites.push(await clanMemberActivityWrite(env, accessToken, uid, clan.id, now));
      }
      await commitClanWrites(env, accessToken, clanWrites);
      return jsonResponse({
        requested: clan.access === "approval" && !aiAutoApproval,
        clan: publicClan(nextClan, uid)
      });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not join clan after concurrent updates.");
}

async function answerClanRequest(env, uid, clanId, targetUid, accept) {
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const document = await getClanDocument(env, accessToken, clanId);
    if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
    const clan = document.clan;
    if (clan.leaderUid !== uid) return jsonResponse({ error: "Somente a liderança pode responder às solicitações." }, 403);
    const requests = clanRequests(clan);
    if (!requests.some((entry) => entry.uid === targetUid)) return jsonResponse({ error: "Solicitação não encontrada." }, 404);
    let profileDocument = null;
    if (accept) {
      if (clanMembers(clan).length + boundedInteger(clan.hiredAi, 15) + boundedInteger(clan.aiMembers, 200) >= 200) {
        return jsonResponse({ error: "Este clã já atingiu o limite de 200 membros." }, 409);
      }
      profileDocument = await getProfileDocument(env, targetUid, accessToken);
      if (!profileDocument || profileDocument.profile.clanId) {
        return jsonResponse({ error: "Este jogador já entrou em outro clã." }, 409);
      }
    }
    const now = Date.now();
    const nextClan = {
      ...clan, joinRequests: requests.filter((entry) => entry.uid !== targetUid), updatedAt: now,
      ...(accept ? {
        members: [...clanMembers(clan), {
          uid: targetUid, username: profileDocument.profile.username || "Jogador",
          role: "member", joinedAt: now, lastActivityAt: now, inactivityWarningAt: 0
        }],
        memberCount: clanMembers(clan).length + 1
      } : {})
    };
    try {
      const activityWrite = accept
        ? await clanMemberActivityWrite(env, accessToken, targetUid, clan.id, now)
        : null;
      await commitClanWrites(env, accessToken, [
        { path: `clans/${clan.id}`, fields: nextClan, updateTime: document.updateTime },
        ...(activityWrite ? [activityWrite] : []),
        ...(accept ? [{
          path: `users/${encodeURIComponent(targetUid)}`,
          fields: { ...profileDocument.profile, clanId: clan.id, updatedAt: now },
          updateTime: profileDocument.updateTime
        }] : [])
      ]);
      return jsonResponse({ accepted: accept });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not respond to clan request after concurrent updates.");
}

async function leaveClan(env, uid) {
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const profileDocument = await getProfileDocument(env, uid, accessToken);
    if (!profileDocument?.profile.clanId) return jsonResponse({ error: "Você não faz parte de um clã." }, 404);
    const document = await getClanDocument(env, accessToken, profileDocument.profile.clanId);
    if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
    const clan = document.clan;
    if (clan.leaderUid === uid) return jsonResponse({ error: "A liderança precisa ser transferida antes de sair do clã." }, 409);
    const now = Date.now();
    try {
      const activityWrite = await clanMemberActivityWrite(env, accessToken, uid, clan.id, now, false);
      await commitClanWrites(env, accessToken, [
        {
          path: `clans/${clan.id}`,
          fields: {
            ...clan,
            members: clanMembers(clan).filter((member) => member.uid !== uid),
            memberCount: Math.max(0, clanMembers(clan).length - 1),
            joinRequests: clanRequests(clan).filter((entry) => entry.uid !== uid),
            updatedAt: now
          },
          updateTime: document.updateTime
        },
        {
          path: `users/${encodeURIComponent(uid)}`,
          fields: { ...profileDocument.profile, clanId: null, updatedAt: now },
          updateTime: profileDocument.updateTime
        },
        activityWrite
      ]);
      return jsonResponse({ left: true });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not leave clan after concurrent updates.");
}

async function updateClanSettings(request, env, uid, clanId) {
  const body = await request.json();
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const document = await getClanDocument(env, accessToken, clanId);
    if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
    const clan = document.clan;
    if (clan.leaderUid !== uid) return jsonResponse({ error: "Somente a liderança pode alterar as configurações." }, 403);
    const name = typeof body.name === "string" ? body.name.trim() : clan.name;
    const description = typeof body.description === "string" ? body.description.trim() : clan.description;
    const crestId = body.crestId === undefined ? clan.crestId : Number(body.crestId);
    if (!/^[\p{L}\p{N}][\p{L}\p{N} _.-]{2,23}$/u.test(name) ||
        description.length > 200 || !["public", "approval", "closed"].includes(body.access) ||
        !Number.isInteger(crestId) || crestId < 1 || crestId > 30) {
      return jsonResponse({ error: "Confira o nome, a descrição, o brasão e o tipo de acesso." }, 400);
    }
    if (!(Array.isArray(clan.ownedCrests) ? clan.ownedCrests : [clan.crestId]).includes(crestId)) {
      return jsonResponse({ error: "Compre este brasão na Loja do Clã antes de equipá-lo." }, 409);
    }
    let treasury = boundedInteger(clan.guildCoins, 1_000_000_000);
    if (name !== clan.name) {
      if (!clan.admInfiniteGuildCoins && treasury < 50) {
        return jsonResponse({ error: "São necessárias 50 Néonitas para alterar o nome do clã." }, 409);
      }
      if (!clan.admInfiniteGuildCoins) treasury -= 50;
    }
    const nextClan = {
      ...clan,
      name,
      normalizedName: name.normalize("NFKC").toLocaleLowerCase("pt-BR"),
      description,
      access: body.access,
      crestId,
      guildCoins: clan.admInfiniteGuildCoins ? treasury : treasury,
      updatedAt: Date.now()
    };
    try {
      await commitClanWrites(env, accessToken, [{
        path: `clans/${clan.id}`,
        fields: nextClan,
        updateTime: document.updateTime
      }]);
      return jsonResponse({ clan: publicClan(nextClan, uid) });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not update clan settings after concurrent updates.");
}

async function clanCollection(env, accessToken, cursor = "", limit = 500) {
  const documents = [];
  let nextCursor = cursor;
  while (true) {
    const page = await queryClanDocuments(env, accessToken, {
      cursor: nextCursor, limit: Math.min(limit, 500)
    });
    documents.push(...page);
    if (page.length < Math.min(limit, 500)) return documents;
    const lastDocumentId = page[page.length - 1].documentId;
    if (lastDocumentId === nextCursor) throw new Error("Clan pagination cursor did not advance.");
    nextCursor = lastDocumentId;
  }
}

function addClanInboxNotice(profile, type, clanName, now, uid) {
  const state = profile.state && typeof profile.state === "object" ? profile.state : {};
  const inbox = state.inbox && typeof state.inbox === "object" ? state.inbox : {};
  const messages = Array.isArray(inbox.messages) ? inbox.messages : [];
  const isWarning = type === "warning";
  const id = `clan-inactivity-${type}-${uid}-${now}`;
  const message = {
    id,
    title: {
      "pt-BR": isWarning ? "Atividade no clã" : "Saída do clã por inatividade",
      en: isWarning ? "Clan activity" : "Removed from clan for inactivity"
    },
    body: {
      "pt-BR": isWarning
        ? `Ajude o clã ${clanName} em uma batalha ou faça uma contribuição antes de completar 7 dias sem atividade.`
        : `Você foi removido de ${clanName} após 7 dias sem resgatar uma recompensa de batalha ou contribuir para o clã.`,
      en: isWarning
        ? `Help ${clanName} in a battle or make a contribution before reaching 7 days of inactivity.`
        : `You were removed from ${clanName} after 7 days without claiming a battle reward or contributing to the clan.`
    },
    createdAt: now,
    read: false
  };
  return {
    ...profile,
    state: {
      ...state,
      inbox: { ...inbox, messages: [...messages, message].slice(-100) }
    },
    updatedAt: now
  };
}

async function processClanInactivity(env, now = Date.now()) {
  const accessToken = await googleAccessToken(env);
  const result = await firebaseRequest(env, accessToken, ":runQuery", {
    method: "POST",
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: "clanMemberActivity" }],
        where: {
          fieldFilter: {
            field: { fieldPath: "nextCheckAt" },
            op: "LESS_THAN_OR_EQUAL",
            value: { integerValue: String(now) }
          }
        },
        orderBy: [{ field: { fieldPath: "nextCheckAt" }, direction: "ASCENDING" }],
        limit: 100
      }
    })
  });
  const due = result.filter((entry) => entry.document?.fields)
    .map((entry) => ({
      activity: fromFirestoreFields(entry.document.fields),
      updateTime: entry.document.updateTime
    }));
  for (const entry of due) {
    const activity = entry.activity;
    if (activity.active !== true || typeof activity.uid !== "string" ||
      typeof activity.clanId !== "string" || !Number.isSafeInteger(activity.lastActivityAt)) continue;
    const clanDocument = await getClanDocument(env, accessToken, activity.clanId);
    if (!clanDocument) {
      await commitClanWrites(env, accessToken, [{
        path: `clanMemberActivity/${encodeURIComponent(activity.uid)}`,
        fields: { ...activity, active: false, nextCheckAt: Number.MAX_SAFE_INTEGER, updatedAt: now },
        updateTime: entry.updateTime
      }]);
      continue;
    }
    const clan = clanDocument.clan;
    const member = clanMembers(clan).find((candidate) => candidate.uid === activity.uid);
    if (!member) {
      await commitClanWrites(env, accessToken, [{
        path: `clanMemberActivity/${encodeURIComponent(activity.uid)}`,
        fields: { ...activity, active: false, nextCheckAt: Number.MAX_SAFE_INTEGER, updatedAt: now },
        updateTime: entry.updateTime
      }]);
      continue;
    }
    const inactiveFor = now - activity.lastActivityAt;
    const profileDocument = await getProfileDocument(env, activity.uid, accessToken);
    if (inactiveFor >= CLAN_INACTIVITY_KICK_MS) {
      const isLeader = clan.leaderUid === activity.uid;
      const remainingMembers = clanMembers(clan).filter((candidate) => candidate.uid !== activity.uid);
      const successorCandidates = isLeader
        ? await Promise.all(remainingMembers
          .map(async (candidate) => ({
            member: candidate,
            activity: await getFirestoreDocument(
              env, accessToken, `clanMemberActivity/${encodeURIComponent(candidate.uid)}`
            )
          })))
        : [];
      const successor = successorCandidates
        .filter(({ activity: candidateActivity }) => candidateActivity?.fields.active === true &&
          Number.isSafeInteger(candidateActivity.fields.lastActivityAt) &&
          now - candidateActivity.fields.lastActivityAt < CLAN_INACTIVITY_KICK_MS)
        .sort((left, right) =>
          right.activity.fields.lastActivityAt - left.activity.fields.lastActivityAt)[0]?.member ||
        (isLeader ? remainingMembers[0] : null);
      const nextClan = {
        ...clan,
        members: remainingMembers.map((candidate) => ({
          ...candidate,
          ...(successor && candidate.uid === successor.uid ? { role: "leader" } : {})
        })),
        memberCount: remainingMembers.length,
        joinRequests: clanRequests(clan).filter((candidate) => candidate.uid !== activity.uid),
        ...(isLeader && successor ? { leaderUid: successor.uid } : {}),
        updatedAt: now
      };
      const writes = [
        {
          path: `clanMemberActivity/${encodeURIComponent(activity.uid)}`,
          fields: {
            ...activity, active: false, warningSentAt: 0,
            nextCheckAt: Number.MAX_SAFE_INTEGER, updatedAt: now
          },
          updateTime: entry.updateTime
        }
      ];
      if (isLeader && successor) {
        writes.push(await clanMemberActivityWrite(env, accessToken, successor.uid, clan.id, now));
      }
      if (isLeader && !successor) {
        const nameId = await digestHex(clan.normalizedName);
        writes.push(
          { path: `clans/${clan.id}`, delete: true, updateTime: clanDocument.updateTime },
          { path: `clanNames/${nameId}`, delete: true }
        );
      } else {
        writes.push({
          path: `clans/${clan.id}`, fields: nextClan, updateTime: clanDocument.updateTime
        });
      }
      if (profileDocument?.profile.clanId === clan.id) {
        const nextProfile = addClanInboxNotice(
          profileDocument.profile, "removed", clan.name, now, activity.uid
        );
        nextProfile.clanId = null;
        writes.push({
          path: `users/${encodeURIComponent(activity.uid)}`,
          fields: nextProfile,
          updateTime: profileDocument.updateTime
        });
      }
      try {
        await commitClanWrites(env, accessToken, writes);
      } catch (error) {
        if (error.status !== 409) throw error;
      }
      continue;
    }
    if (inactiveFor < CLAN_INACTIVITY_WARNING_MS ||
      activity.warningSentAt >= activity.lastActivityAt) continue;
    const nextClan = {
      ...clan,
      members: clanMembers(clan).map((candidate) => candidate.uid === activity.uid
        ? { ...candidate, inactivityWarningAt: now }
        : candidate),
      updatedAt: now
    };
    const writes = [
      { path: `clans/${clan.id}`, fields: nextClan, updateTime: clanDocument.updateTime },
      {
        path: `clanMemberActivity/${encodeURIComponent(activity.uid)}`,
        fields: {
          ...activity,
          warningSentAt: now,
          nextCheckAt: activity.lastActivityAt + CLAN_INACTIVITY_KICK_MS,
          updatedAt: now
        },
        updateTime: entry.updateTime
      }
    ];
    if (profileDocument?.profile.clanId === clan.id) {
      writes.push({
        path: `users/${encodeURIComponent(activity.uid)}`,
        fields: addClanInboxNotice(profileDocument.profile, "warning", clan.name, now, activity.uid),
        updateTime: profileDocument.updateTime
      });
    }
    try {
      await commitClanWrites(env, accessToken, writes);
    } catch (error) {
      if (error.status !== 409) throw error;
    }
  }
}

function clanAiCohortKey(scheduledTime) {
  const date = clanLocalDate(scheduledTime);
  if (date === "2027-01-01") return "inaugural-2027";
  if (date < "2027-01-04" ||
    new Date(`${date}T12:00:00Z`).getUTCDay() !== 1) return null;
  return `weekly-${date}`;
}

function generatedAiClan(serial, batchIndex, now) {
  const tier = batchIndex < 20 ? "beginner" : batchIndex < 34 ? "strong" : "elite";
  const access = batchIndex < 20 ? "public" : batchIndex < 32 ? "approval" : "closed";
  const members = batchIndex < 4 ? 200 : tier === "beginner"
    ? 12 + serial % 30
    : tier === "strong" ? 25 + serial % 45 : 45 + serial % 65;
  const baseTrophies = tier === "beginner"
    ? serial % 500
    : tier === "strong" ? 900 + serial % 1000 : 2200 + serial % 800;
  const archetype = CLAN_AI_ARCHETYPES[(serial - 1) % CLAN_AI_ARCHETYPES.length];
  const name = `Clã ${archetype} ${serial}`;
  const normalizedName = name.normalize("NFKC").toLocaleLowerCase("pt-BR");
  return {
    id: `ai-${serial}`,
    name,
    normalizedName,
    description: tier === "beginner"
      ? "Clã iniciante de IA: aberto a jogadores que querem crescer junto."
      : tier === "strong"
        ? "Clã forte de IA: busca membros ativos para disputar as batalhas."
        : "Clã de elite de IA: vagas limitadas e metas competitivas.",
    crestId: ((serial - 1) % 30) + 1,
    access,
    leaderUid: `ai-leader-${serial}`,
    members: [],
    joinRequests: [],
    memberCount: 0,
    aiMembers: members,
    hiredAi: 0,
    aiGenerated: true,
    aiTier: tier,
    aiBaseTrophies: baseTrophies,
    aiGrowthPerWeek: tier === "beginner" ? 45 : tier === "strong" ? 80 : 115,
    asking: 5000 + baseTrophies * 8 + members * 25,
    trophies: baseTrophies,
    guildCoins: 4000,
    likes: [],
    aiInterest: 0,
    acquiredBy: null,
    upgrades: Object.fromEntries(CLAN_UPGRADE_TYPES.map((type) => [type, tier === "elite" ? 5 : tier === "strong" ? 3 : 1])),
    guildWallets: {},
    cards: Object.fromEntries(CLAN_UPGRADE_TYPES.map((type) => [type, 0])),
    guildSkins: false,
    weekId: clanWeekKey(now),
    weeklyTrophies: 0,
    weeklyScores: { [clanWeekKey(now)]: 0 },
    weeklyEligibility: { [clanWeekKey(now)]: false },
    createdAt: now,
    updatedAt: now
  };
}

async function generateScheduledAiClans(env, scheduledTime = Date.now()) {
  if (scheduledTime < CLAN_PUBLIC_RELEASE_AT) return;
  const cohortKey = clanAiCohortKey(scheduledTime);
  if (!cohortKey) return;
  const accessToken = await googleAccessToken(env);
  const markerPath = `clanAiGenerations/${cohortKey}`;
  if (await getFirestoreDocument(env, accessToken, markerPath)) return;
  const generationPath = "clanAiGenerations/state";
  const generationDocument = await getFirestoreDocument(env, accessToken, generationPath);
  const createdCount = boundedInteger(generationDocument?.fields?.createdCount, CLAN_AI_TOTAL_LIMIT);
  const batchSize = Math.min(CLAN_AI_BATCH_SIZE, CLAN_AI_TOTAL_LIMIT - createdCount);
  const writes = [];
  const clanIds = [];
  for (let index = 0; index < batchSize; index += 1) {
    const serial = createdCount + index + 1;
    const clan = generatedAiClan(serial, index, scheduledTime);
    const nameId = await digestHex(clan.normalizedName);
    clanIds.push(clan.id);
    writes.push(
      { path: `clans/${clan.id}`, fields: clan, create: true },
      {
        path: `clanNames/${nameId}`,
        fields: { clanId: clan.id, normalizedName: clan.normalizedName },
        create: true
      }
    );
  }
  const nextCreatedCount = createdCount + batchSize;
  writes.push({
    path: generationPath,
    fields: {
      createdCount: nextCreatedCount,
      totalLimit: CLAN_AI_TOTAL_LIMIT,
      lastCohort: cohortKey,
      updatedAt: scheduledTime
    },
    ...(generationDocument ? { updateTime: generationDocument.updateTime } : { create: true })
  });
  writes.push({
    path: markerPath,
    fields: {
      cohortKey,
      createdCount: batchSize,
      totalCreated: nextCreatedCount,
      clanIds,
      createdAt: scheduledTime
    },
    create: true
  });
  try {
    await commitClanWrites(env, accessToken, writes);
  } catch (error) {
    if (error.status !== 409) throw error;
    const marker = await getFirestoreDocument(env, accessToken, markerPath);
    if (!marker) throw error;
  }
}

async function runScheduledClanBattles(env, scheduledTime = Date.now()) {
  const clock = clanBattleClock(scheduledTime);
  if (scheduledTime < clock.endsAt) return;
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const documents = await clanCollection(env, accessToken);
    const writes = documents.filter(({ clan }) => clan.battleDate !== clock.date)
      .map(({ clan, updateTime }) => {
        const result = clanBattleResult(clan, clock.date);
        const weekId = clanWeekKey(scheduledTime);
        const weeklyScores = clan.weeklyScores && typeof clan.weeklyScores === "object"
          ? clan.weeklyScores : {};
        const currentScore = clan.weekId === weekId ? boundedInteger(clan.weeklyTrophies, 3000) : 0;
        const earned = Math.min(result.rewardTrophies, Math.max(0, 3000 - boundedInteger(clan.trophies, 3000)));
        const weeklyTotal = Math.min(3000, currentScore + earned);
        const scoreEntries = Object.entries({ ...weeklyScores, [weekId]: weeklyTotal })
          .sort(([left], [right]) => right.localeCompare(left)).slice(0, 12);
        return {
          path: `clans/${clan.id}`,
          fields: {
            ...clan,
            battleDate: clock.date,
            battleResult: result,
            claimedBattleMembers: [],
            completedBattleDates: [...(Array.isArray(clan.completedBattleDates) ? clan.completedBattleDates : []), clock.date].slice(-30),
            trophies: Math.min(3000, boundedInteger(clan.trophies, 3000) + earned),
            weekId,
            weeklyTrophies: weeklyTotal,
            weeklyScores: Object.fromEntries(scoreEntries),
            updatedAt: scheduledTime
          },
          updateTime
        };
      });
    if (!writes.length) return;
    try {
      for (let index = 0; index < writes.length; index += 450) {
        await commitClanWrites(env, accessToken, writes.slice(index, index + 450));
      }
      return;
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
}

function clanLuckAmount(result) {
  const draw = Math.random() * 100;
  const tier = draw < 4.1 ? 0 : draw < 19.1 ? 1 : draw < 50 ? 2 : 3;
  const values = result.defended ? [400, 200, 100, 50] :
    result.damageLevel === "low" ? [300, 200, 100, 50] : [100, 50, 30, 20];
  return values[tier];
}

async function resolveClanBattle(env, accessToken, document, date, now) {
  const clan = document.clan;
  if (clan.battleDate === date && clan.battleResult) return clan;
  const clock = clanClockForDate(date);
  if (now < clock.endsAt) return null;
  const result = clanBattleResult(clan, date);
  const weekId = clanWeekKey(now);
  const weeklyScores = clan.weeklyScores && typeof clan.weeklyScores === "object"
    ? clan.weeklyScores : {};
  const currentScore = clan.weekId === weekId ? boundedInteger(clan.weeklyTrophies, 3000) : 0;
  const earned = Math.min(result.rewardTrophies, Math.max(0, 3000 - boundedInteger(clan.trophies, 3000)));
  const weeklyTotal = Math.min(3000, currentScore + earned);
  const scoreEntries = Object.entries({ ...weeklyScores, [weekId]: weeklyTotal })
    .sort(([left], [right]) => right.localeCompare(left)).slice(0, 12);
  const nextClan = {
    ...clan,
    battleDate: date,
    battleResult: result,
    claimedBattleMembers: [],
    completedBattleDates: [...(Array.isArray(clan.completedBattleDates) ? clan.completedBattleDates : []), date].slice(-30),
    trophies: Math.min(3000, boundedInteger(clan.trophies, 3000) + earned),
    weekId,
    weeklyTrophies: weeklyTotal,
    weeklyScores: Object.fromEntries(scoreEntries),
    updatedAt: now
  };
  await commitClanWrites(env, accessToken, [{
    path: `clans/${clan.id}`, fields: nextClan, updateTime: document.updateTime
  }]);
  return nextClan;
}

async function getClanBattle(env, uid, clanId) {
  const accessToken = await googleAccessToken(env);
  const document = await getClanDocument(env, accessToken, clanId);
  if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
  if (!clanMembers(document.clan).some((member) => member.uid === uid)) {
    return jsonResponse({ error: "Somente membros podem consultar a batalha." }, 403);
  }
  const now = Date.now();
  const clock = clanBattleClock(now);
  let clan = document.clan;
  try {
    if (now >= clock.endsAt && clan.battleDate !== clock.date) {
      clan = await resolveClanBattle(env, accessToken, document, clock.date, now);
    }
  } catch (error) {
    if (error.status !== 409) throw error;
    const refreshed = await getClanDocument(env, accessToken, clanId);
    clan = refreshed?.clan || clan;
  }
  return jsonResponse({
    battle: clan.battleDate === clock.date ? clan.battleResult : null,
    scheduled: clock,
    now,
    preparedUpgrades: clan.preparedFor === clock.date ? clan.preparedUpgrades : clanUpgrades(clan),
    canClaim: clan.battleDate === clock.date && clan.battleResult &&
      !(Array.isArray(clan.claimedBattleMembers) && clan.claimedBattleMembers.includes(uid))
  });
}

async function prepareClanBattle(request, env, uid, clanId) {
  const body = await request.json();
  const accessToken = await googleAccessToken(env);
  const clock = clanBattleClock();
  if (Date.now() >= clock.startsAt) return jsonResponse({ error: "A preparação fecha às 18h, horário de Brasília." }, 409);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const document = await getClanDocument(env, accessToken, clanId);
    if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
    const clan = document.clan;
    if (!clanMembers(clan).some((member) => member.uid === uid)) {
      return jsonResponse({ error: "Somente membros podem preparar a defesa." }, 403);
    }
    const upgrades = clanUpgrades(clan);
    const requested = body.upgrades && typeof body.upgrades === "object" ? body.upgrades : {};
    const preparedUpgrades = {};
    for (const type of CLAN_UPGRADE_TYPES) {
      const level = Number(requested[type] ?? upgrades[type]);
      if (!Number.isSafeInteger(level) || level < 1 || level > upgrades[type]) {
        return jsonResponse({ error: "Nível de melhoria inválido para a defesa." }, 400);
      }
      preparedUpgrades[type] = level;
    }
    const nextClan = { ...clan, preparedUpgrades, preparedFor: clock.date, updatedAt: Date.now() };
    try {
      await commitClanWrites(env, accessToken, [{
        path: `clans/${clan.id}`, fields: nextClan, updateTime: document.updateTime
      }]);
      return jsonResponse({ preparedUpgrades });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not prepare clan battle after concurrent updates.");
}

async function claimClanLuckDrop(env, uid, clanId) {
  const accessToken = await googleAccessToken(env);
  const clock = clanBattleClock();
  if (Date.now() < clock.endsAt) return jsonResponse({ error: "A Luck Drop estará disponível após a batalha das 18h." }, 409);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    let document = await getClanDocument(env, accessToken, clanId);
    if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
    let clan = document.clan;
    if (!clanMembers(clan).some((member) => member.uid === uid)) {
      return jsonResponse({ error: "Somente membros podem resgatar a Luck Drop." }, 403);
    }
    if (clan.battleDate !== clock.date || !clan.battleResult) {
      try {
        clan = await resolveClanBattle(env, accessToken, document, clock.date, Date.now());
        document = await getClanDocument(env, accessToken, clanId);
      } catch (error) {
        if (error.status !== 409 || attempt === 2) throw error;
        continue;
      }
    }
    const claimed = Array.isArray(clan.claimedBattleMembers) ? clan.claimedBattleMembers : [];
    if (claimed.includes(uid)) return jsonResponse({ error: "Você já resgatou a Luck Drop desta batalha." }, 409);
    const amount = clanLuckAmount(clan.battleResult);
    const wallets = clan.guildWallets && typeof clan.guildWallets === "object" ? clan.guildWallets : {};
    const nextWallet = Math.min(1_000_000_000, boundedInteger(wallets[uid], 1_000_000_000) + amount);
    const nextClan = {
      ...clan, guildWallets: { ...wallets, [uid]: nextWallet },
      claimedBattleMembers: [...claimed, uid], updatedAt: Date.now()
    };
    try {
      const activityWrite = await clanMemberActivityWrite(env, accessToken, uid, clan.id, Date.now());
      await commitClanWrites(env, accessToken, [
        { path: `clans/${clan.id}`, fields: nextClan, updateTime: document.updateTime },
        activityWrite
      ]);
      return jsonResponse({ amount, guildBalance: nextWallet, result: clan.battleResult });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not claim clan Luck Drop after concurrent updates.");
}

async function contributeClanCoins(request, env, uid, clanId) {
  const body = await request.json();
  const amount = Number(body.amount);
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1_000_000) {
    return jsonResponse({ error: "Informe uma contribuição entre 1 e 1.000.000 Neon-moedas." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const [clanDocument, profileDocument] = await Promise.all([
      getClanDocument(env, accessToken, clanId),
      getProfileDocument(env, uid, accessToken)
    ]);
    if (!clanDocument) return jsonResponse({ error: "Clã não encontrado." }, 404);
    if (!profileDocument) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    const clan = clanDocument.clan;
    if (!clanMembers(clan).some((member) => member.uid === uid)) {
      return jsonResponse({ error: "Somente membros podem contribuir para o clã." }, 403);
    }
    const profile = profileDocument.profile;
    const state = profile.state && typeof profile.state === "object" ? profile.state : {};
    const isAdm = profile.admEnabled === true;
    const balance = boundedInteger(state.coins, MAX_CURRENCY_BALANCE);
    if (!isAdm && balance < amount) {
      return jsonResponse({ error: "Saldo insuficiente de Neon-moedas." }, 409);
    }
    const guildCoins = boundedInteger(clan.guildCoins, 1_000_000_000);
    if (guildCoins + amount > 1_000_000_000) {
      return jsonResponse({ error: "A contribuição excede o limite do cofre do clã." }, 409);
    }
    const now = Date.now();
    const nextProfile = {
      ...profile,
      state: {
        ...state,
        coins: isAdm ? ADM_BALANCE : balance - amount,
        clanCoinsSpent: boundedInteger(state.clanCoinsSpent, MAX_CURRENCY_BALANCE) +
          (isAdm ? 0 : amount)
      },
      updatedAt: now
    };
    const nextClan = { ...clan, guildCoins: guildCoins + amount, updatedAt: now };
    try {
      const activityWrite = await clanMemberActivityWrite(env, accessToken, uid, clan.id, now);
      await commitClanWrites(env, accessToken, [
        { path: `clans/${clan.id}`, fields: nextClan, updateTime: clanDocument.updateTime },
        { path: `users/${encodeURIComponent(uid)}`, fields: nextProfile, updateTime: profileDocument.updateTime },
        activityWrite
      ]);
      return jsonResponse({
        contributed: amount,
        coins: nextProfile.state.coins,
        clanCoinsSpent: nextProfile.state.clanCoinsSpent,
        guildCoins: nextClan.guildCoins
      });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not contribute to clan after concurrent updates.");
}

async function clanShop(request, env, uid, clanId) {
  const body = await request.json();
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const document = await getClanDocument(env, accessToken, clanId);
    if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
    const clan = document.clan;
    if (!clanMembers(clan).some((member) => member.uid === uid)) {
      return jsonResponse({ error: "Somente membros podem usar a Loja do Clã." }, 403);
    }
    const viewerProfile = await getProfile(env, uid, accessToken);
    const isAdm = viewerProfile?.admEnabled === true;
    const wallets = clan.guildWallets && typeof clan.guildWallets === "object" ? clan.guildWallets : {};
    const wallet = boundedInteger(wallets[uid], 1_000_000_000);
    const ownedCrests = Array.isArray(clan.ownedCrests) ? clan.ownedCrests : [clan.crestId];
    let cost = 0;
    let nextClan = { ...clan };
    if (body.item === "crest") {
      const crestId = Number(body.crestId);
      if (!Number.isInteger(crestId) || crestId < 1 || crestId > 30) {
        return jsonResponse({ error: "Brasão inválido." }, 400);
      }
      if (ownedCrests.includes(crestId)) return jsonResponse({ error: "Seu clã já possui este brasão." }, 409);
      cost = 100;
      nextClan.ownedCrests = [...ownedCrests, crestId];
    } else if (body.item === "skins") {
      if (clan.guildSkins) return jsonResponse({ error: "O pacote de skins já foi comprado." }, 409);
      cost = 1500;
      nextClan.guildSkins = true;
    } else if (body.item === "cards") {
      const type = body.type;
      const quantity = Number(body.quantity);
      if (!CLAN_UPGRADE_TYPES.includes(type) || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 100) {
        return jsonResponse({ error: "Informe uma melhoria e uma quantidade de 1 a 100." }, 400);
      }
      cost = 25 * quantity;
      const cards = clanCards(clan);
      cards[type] = Math.min(1_000_000, cards[type] + quantity);
      nextClan.cards = cards;
    } else if (body.item === "upgrade") {
      const type = body.type;
      if (!CLAN_UPGRADE_TYPES.includes(type)) return jsonResponse({ error: "Melhoria inválida." }, 400);
      const upgrades = clanUpgrades(clan);
      const cards = clanCards(clan);
      const required = 3 ** (upgrades[type] - 1);
      if (upgrades[type] >= 25) return jsonResponse({ error: "Esta melhoria já atingiu o nível máximo." }, 409);
      if (cards[type] < required) {
        return jsonResponse({ error: `São necessárias ${required} cartas para o próximo nível.` }, 409);
      }
      cards[type] -= required;
      upgrades[type] += 1;
      nextClan.cards = cards;
      nextClan.upgrades = upgrades;
    } else {
      return jsonResponse({ error: "Item da loja inválido." }, 400);
    }
    const treasury = boundedInteger(clan.guildCoins, 1_000_000_000);
    const fromWallet = isAdm ? 0 : Math.min(wallet, cost);
    const fromTreasury = isAdm ? 0 : cost - fromWallet;
    if (fromTreasury && (clan.leaderUid !== uid || treasury < fromTreasury)) {
      return jsonResponse({ error: "Saldo de Néonitas insuficiente. A liderança pode usar o cofre do clã." }, 409);
    }
    nextClan.guildWallets = { ...wallets, [uid]: wallet - fromWallet };
    nextClan.guildCoins = treasury - fromTreasury;
    nextClan.updatedAt = Date.now();
    try {
      await commitClanWrites(env, accessToken, [{
        path: `clans/${clan.id}`, fields: nextClan, updateTime: document.updateTime
      }]);
      return jsonResponse({
        clan: publicClan(nextClan, uid),
        spent: isAdm ? 0 : cost,
        guildBalance: isAdm ? 1_000_000_000 : nextClan.guildWallets[uid],
        guildCoins: isAdm ? 1_000_000_000 : nextClan.guildCoins
      });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not purchase clan item after concurrent updates.");
}

async function distributeClanCoins(request, env, uid, clanId) {
  const body = await request.json();
  const targetUid = typeof body.uid === "string" ? body.uid : "";
  const amount = Number(body.amount);
  if (!targetUid || !Number.isSafeInteger(amount) || amount < 1 || amount > 1_000_000) {
    return jsonResponse({ error: "Informe um membro e um valor entre 1 e 1.000.000." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const document = await getClanDocument(env, accessToken, clanId);
    if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
    const clan = document.clan;
    if (clan.leaderUid !== uid) return jsonResponse({ error: "Somente a liderança pode distribuir Néonitas." }, 403);
    const viewerProfile = await getProfile(env, uid, accessToken);
    const isAdm = viewerProfile?.admEnabled === true;
    if (!clanMembers(clan).some((member) => member.uid === targetUid)) {
      return jsonResponse({ error: "O jogador não é membro deste clã." }, 404);
    }
    const treasury = boundedInteger(clan.guildCoins, 1_000_000_000);
    if (!isAdm && treasury < amount) return jsonResponse({ error: "Saldo insuficiente no cofre do clã." }, 409);
    const wallets = clan.guildWallets && typeof clan.guildWallets === "object" ? clan.guildWallets : {};
    const nextWallet = Math.min(1_000_000_000, boundedInteger(wallets[targetUid], 1_000_000_000) + amount);
    const nextClan = {
      ...clan, guildCoins: isAdm ? treasury : treasury - amount,
      guildWallets: { ...wallets, [targetUid]: nextWallet }, updatedAt: Date.now()
    };
    try {
      await commitClanWrites(env, accessToken, [{
        path: `clans/${clan.id}`, fields: nextClan, updateTime: document.updateTime
      }]);
      return jsonResponse({ distributed: amount, guildCoins: isAdm ? 1_000_000_000 : nextClan.guildCoins });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not distribute clan coins after concurrent updates.");
}

async function hireClanAi(env, uid, clanId) {
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const [document, profileDocument] = await Promise.all([
      getClanDocument(env, accessToken, clanId), getProfileDocument(env, uid, accessToken)
    ]);
    if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
    if (!profileDocument) return jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
    const clan = document.clan;
    if (clan.leaderUid !== uid) return jsonResponse({ error: "Somente a liderança pode contratar jogadores de IA." }, 403);
    if (clan.hiredAi >= 15) return jsonResponse({ error: "Seu clã já contratou os 15 jogadores de IA." }, 409);
    if (clanMembers(clan).length + boundedInteger(clan.hiredAi, 15) +
        boundedInteger(clan.aiMembers, 200) + 15 > 200) {
      return jsonResponse({ error: "Não há espaço para mais 15 integrantes." }, 409);
    }
    const profile = profileDocument.profile;
    const state = profile.state && typeof profile.state === "object" ? profile.state : {};
    const adm = profile.admEnabled === true;
    const coins = Number.isSafeInteger(state.coins) ? state.coins : 0;
    if (!adm && coins < 3000) return jsonResponse({ error: "Contratar 15 jogadores de IA custa 3.000 Neon-moedas." }, 409);
    const now = Date.now();
    const nextProfile = {
      ...profile,
      state: {
        ...state,
        coins: adm ? ADM_BALANCE : coins - 3000,
        clanCoinsSpent: boundedInteger(state.clanCoinsSpent, MAX_CURRENCY_BALANCE) + (adm ? 0 : 3000)
      },
      updatedAt: now
    };
    const nextClan = { ...clan, hiredAi: 15, updatedAt: now };
    try {
      await commitClanWrites(env, accessToken, [
        { path: `clans/${clan.id}`, fields: nextClan, updateTime: document.updateTime },
        { path: `users/${encodeURIComponent(uid)}`, fields: nextProfile, updateTime: profileDocument.updateTime }
      ]);
      return jsonResponse({ hiredAi: 15, coins: nextProfile.state.coins, clanCoinsSpent: nextProfile.state.clanCoinsSpent });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not hire clan AI after concurrent updates.");
}

async function clanAiMarket(env, uid, clanId, cursor = "") {
  if (cursor && !/^[A-Za-z0-9_-]{1,128}$/.test(cursor)) {
    return jsonResponse({ error: "Cursor do mercado de clãs inválido." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  const document = await getClanDocument(env, accessToken, clanId);
  if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
  if (document.clan.leaderUid !== uid) return jsonResponse({ error: "Somente a liderança pode negociar clãs." }, 403);
  const documents = await queryClanDocuments(env, accessToken, {
    cursor, limit: CLAN_PAGE_SIZE + 1, aiOnly: true
  });
  const hasMore = documents.length > CLAN_PAGE_SIZE;
  const page = documents.slice(0, CLAN_PAGE_SIZE);
  const clans = page.filter(({ clan }) => clan.aiGenerated === true && !clan.acquiredBy)
    .map(({ clan }) => ({
      id: clan.id,
      name: clan.name,
      asking: boundedInteger(clan.asking, 1_000_000_000),
      members: boundedInteger(clan.aiMembers, 200),
      access: clan.access,
      aiTier: clan.aiTier,
      trophies: clanAiTrophies(clan),
      memberCount: boundedInteger(clan.memberCount, 200) + boundedInteger(clan.aiMembers, 200)
    }));
  return jsonResponse({
    clans,
    nextCursor: hasMore ? page[page.length - 1]?.documentId || null : null
  });
}

async function toggleClanLike(env, uid, clanId) {
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const document = await getClanDocument(env, accessToken, clanId);
    if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
    const clan = document.clan;
    const likes = Array.isArray(clan.likes) ? clan.likes.filter((value) => typeof value === "string").slice(-2000) : [];
    const nextLikes = likes.includes(uid) ? likes.filter((value) => value !== uid) : [...likes, uid];
    const nextClan = { ...clan, likes: nextLikes, aiInterest: boundedInteger(clan.aiInterest, 1000) + (likes.includes(uid) ? 0 : 1), updatedAt: Date.now() };
    try {
      await commitClanWrites(env, accessToken, [{
        path: `clans/${clan.id}`, fields: nextClan, updateTime: document.updateTime
      }]);
      return jsonResponse({ liked: nextLikes.includes(uid), likes: nextLikes.length, aiInterest: nextClan.aiInterest });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not update clan likes after concurrent updates.");
}

async function chatWithClanAi(request, env, uid, clanId) {
  const accessToken = await googleAccessToken(env);
  const [profile, clanDocument] = await Promise.all([
    getProfile(env, uid, accessToken),
    getClanDocument(env, accessToken, clanId)
  ]);
  if (!clanDocument) return jsonResponse({ error: "Clã não encontrado." }, 404);
  if (!profile || clanDocument.clan.leaderUid !== uid) {
    return jsonResponse({ error: "Somente a liderança pode conversar com clãs de IA." }, 403);
  }
  const body = await request.json();
  const aiId = typeof body.aiId === "string" ? body.aiId : "";
  const aiDocument = await getClanDocument(env, accessToken, aiId);
  if (!aiDocument?.clan.aiGenerated || aiDocument.clan.acquiredBy) {
    return jsonResponse({ error: "Clã de IA não encontrado ou já adquirido." }, 404);
  }
  const ai = {
    id: aiDocument.clan.id,
    name: aiDocument.clan.name,
    asking: boundedInteger(aiDocument.clan.asking, 1_000_000_000),
    members: boundedInteger(aiDocument.clan.aiMembers, 200)
  };
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message || message.length > 500) return jsonResponse({ error: "Digite uma mensagem de até 500 caracteres." }, 400);
  const normalized = message.normalize("NFKC").toLocaleLowerCase("pt-BR");
  let reply;
  if (/quanto|preço|valor|cust/.test(normalized)) {
    reply = `Abrimos negociação em ${ai.asking.toLocaleString("pt-BR")} Néonitas. Posso considerar propostas próximas ao valor ou uma contraproposta.`;
  } else if (/membro|jogador|pessoa/.test(normalized)) {
    reply = `Oferecemos ${ai.members} membros de IA preparados para competir semanalmente e fortalecer o clã.`;
  } else if (/aceita|aceitar|fechado|negoci/.test(normalized)) {
    reply = "Posso aceitar uma proposta justa. Informações muito abaixo do pedido têm chance de ser recusadas.";
  } else if (/ol[aá]|bom dia|boa tarde|boa noite/.test(normalized)) {
    reply = `Olá. Sou a liderança da ${ai.name}. Estamos interessados em conversar sobre uma aquisição.`;
  } else {
    reply = `Entendi sua proposta para ${ai.name}. Pode informar o valor em Néonitas para iniciarmos a negociação.`;
  }
  return jsonResponse({ aiId: ai.id, aiName: ai.name, reply });
}

function playerClanSaleOffers(clan, uid) {
  const offers = Array.isArray(clan.saleOffers) ? clan.saleOffers : [];
  return offers.filter((offer) =>
    offer.buyerLeaderUid === uid || clan.leaderUid === uid);
}

async function listClanSaleOffers(env, uid, clanId) {
  const accessToken = await googleAccessToken(env);
  const document = await getClanDocument(env, accessToken, clanId);
  if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
  return jsonResponse({ offers: playerClanSaleOffers(document.clan, uid) });
}

async function createClanSaleOffer(request, env, uid, sellerClanId) {
  const body = await request.json();
  const amount = Number(body.amount);
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1_000_000_000) {
    return jsonResponse({ error: "Informe uma proposta válida em Néonitas." }, 400);
  }
  const accessToken = await googleAccessToken(env);
  const profile = await getProfile(env, uid, accessToken);
  if (!profile?.clanId) return jsonResponse({ error: "Entre em um clã para negociar." }, 409);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const [sellerDocument, buyerDocument] = await Promise.all([
      getClanDocument(env, accessToken, sellerClanId),
      getClanDocument(env, accessToken, profile.clanId)
    ]);
    if (!sellerDocument || !buyerDocument) return jsonResponse({ error: "Clã não encontrado." }, 404);
    const seller = sellerDocument.clan;
    const buyer = buyerDocument.clan;
    if (buyer.leaderUid !== uid) return jsonResponse({ error: "Somente a liderança pode fazer uma proposta." }, 403);
    if (seller.id === buyer.id) return jsonResponse({ error: "Não é possível comprar o próprio clã." }, 409);
    if (seller.acquiredBy?.clanId) return jsonResponse({ error: "Este clã já foi adquirido." }, 409);
    if (seller.access === "closed") return jsonResponse({ error: "Este clã não aceita negociações abertas." }, 403);
    const current = Array.isArray(seller.saleOffers) ? seller.saleOffers : [];
    if (current.some((offer) =>
      offer.buyerClanId === buyer.id && ["open", "counter"].includes(offer.status))) {
      return jsonResponse({ error: "Já existe uma negociação aberta com este clã." }, 409);
    }
    const now = Date.now();
    const offer = {
      id: crypto.randomUUID(), buyerClanId: buyer.id, buyerClanName: buyer.name,
      buyerLeaderUid: uid, sellerClanId: seller.id, amount,
      status: "open", createdAt: now, expiresAt: now + 7 * 24 * 60 * 60 * 1000,
      messages: message ? [{ senderUid: uid, senderName: profile.username || "Jogador", text: message, sentAt: now }] : []
    };
    try {
      await commitClanWrites(env, accessToken, [
        {
          path: `clans/${seller.id}`, fields: {
            ...seller, saleOffers: [...current, offer].slice(-100), updatedAt: now
          }, updateTime: sellerDocument.updateTime
        },
        {
          path: `clans/${buyer.id}`, fields: {
            ...buyer,
            saleOffers: [...(Array.isArray(buyer.saleOffers) ? buyer.saleOffers : []), offer].slice(-100),
            updatedAt: now
          }, updateTime: buyerDocument.updateTime
        }
      ]);
      return jsonResponse({ offer });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not create clan sale offer after concurrent updates.");
}

async function respondClanSaleOffer(request, env, uid, sellerClanId, offerId) {
  const body = await request.json();
  const action = typeof body.action === "string" ? body.action : "";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";
  const accessToken = await googleAccessToken(env);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const sellerDocument = await getClanDocument(env, accessToken, sellerClanId);
    if (!sellerDocument) return jsonResponse({ error: "Clã não encontrado." }, 404);
    const seller = sellerDocument.clan;
    const offers = Array.isArray(seller.saleOffers) ? seller.saleOffers : [];
    const offer = offers.find((entry) => entry.id === offerId);
    if (!offer) return jsonResponse({ error: "Negociação não encontrada." }, 404);
    if (seller.leaderUid !== uid && offer.buyerLeaderUid !== uid) {
      return jsonResponse({ error: "Você não participa desta negociação." }, 403);
    }
    if (offer.expiresAt <= Date.now() && action !== "message") {
      return jsonResponse({ error: "Esta negociação expirou." }, 409);
    }
    const senderProfile = await getProfile(env, uid, accessToken);
    const senderName = senderProfile?.username || "Jogador";
    const now = Date.now();

    if (action === "message") {
      if (!message) return jsonResponse({ error: "Digite uma mensagem." }, 400);
      const nextOffer = {
        ...offer,
        messages: [...(Array.isArray(offer.messages) ? offer.messages : []),
          { senderUid: uid, senderName, text: message, sentAt: now }].slice(-100)
      };
      try {
        const buyerDocument = await getClanDocument(env, accessToken, offer.buyerClanId);
        const writes = [{
          path: `clans/${seller.id}`,
          fields: { ...seller, saleOffers: offers.map((entry) => entry.id === offer.id ? nextOffer : entry), updatedAt: now },
          updateTime: sellerDocument.updateTime
        }];
        if (buyerDocument) writes.push({
          path: `clans/${buyerDocument.clan.id}`,
          fields: {
            ...buyerDocument.clan,
            saleOffers: (Array.isArray(buyerDocument.clan.saleOffers) ? buyerDocument.clan.saleOffers : [])
              .map((entry) => entry.id === offer.id ? nextOffer : entry),
            updatedAt: now
          },
          updateTime: buyerDocument.updateTime
        });
        await commitClanWrites(env, accessToken, writes);
        return jsonResponse({ offer: nextOffer });
      } catch (error) {
        if (error.status !== 409 || attempt === 2) throw error;
        continue;
      }
    }

    const isSellerLeader = seller.leaderUid === uid;
    const isBuyerLeader = offer.buyerLeaderUid === uid;
    if (!isSellerLeader && !(isBuyerLeader && action === "accept" && offer.status === "counter")) {
      return jsonResponse({ error: "Somente a liderança envolvida pode responder." }, 403);
    }
    if (!["decline", "counter", "accept"].includes(action)) {
      return jsonResponse({ error: "Ação de negociação inválida." }, 400);
    }
    let nextOffer = { ...offer, status: action, resolvedAt: now };
    if (action === "counter") {
      const amount = Number(body.amount);
      if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1_000_000_000) {
        return jsonResponse({ error: "Informe uma contraproposta válida." }, 400);
      }
      nextOffer = { ...nextOffer, amount, status: "counter", expiresAt: now + 7 * 24 * 60 * 60 * 1000 };
    }
    if (action === "accept") {
      const buyerDocument = await getClanDocument(env, accessToken, offer.buyerClanId);
      if (!buyerDocument) return jsonResponse({ error: "Clã comprador não encontrado." }, 404);
      const buyer = buyerDocument.clan;
      if (buyer.leaderUid !== offer.buyerLeaderUid) return jsonResponse({ error: "A liderança compradora mudou." }, 409);
      const buyerMembers = clanMembers(buyer);
      const sellerMembers = clanMembers(seller);
      if (buyerMembers.length + sellerMembers.length + boundedInteger(buyer.hiredAi, 15) +
          boundedInteger(buyer.aiMembers, 200) + boundedInteger(seller.hiredAi, 15) +
          boundedInteger(seller.aiMembers, 200) > 200) {
        return jsonResponse({ error: "Os clãs ultrapassariam o limite de 200 membros após a aquisição." }, 409);
      }
      const buyerProfile = await getProfile(env, offer.buyerLeaderUid, accessToken);
      const buyerIsAdm = buyerProfile?.admEnabled === true;
      const buyerTreasury = boundedInteger(buyer.guildCoins, 1_000_000_000);
      if (!buyerIsAdm && buyerTreasury < offer.amount) {
        return jsonResponse({ error: "O cofre comprador não tem Néonitas suficientes." }, 409);
      }
      const mergedRealMembers = [...buyerMembers, ...sellerMembers.map((member) =>
        member.uid === seller.leaderUid ? { ...member, role: "member" } : member)]
        .filter((member, index, all) => all.findIndex((entry) => entry.uid === member.uid) === index);
      const nextBuyer = {
        ...buyer,
        members: mergedRealMembers,
        memberCount: mergedRealMembers.length,
        guildCoins: buyerIsAdm ? buyerTreasury : buyerTreasury - offer.amount,
        aiMembers: boundedInteger(buyer.aiMembers, 200) + boundedInteger(seller.aiMembers, 200),
        hiredAi: boundedInteger(buyer.hiredAi, 15) + boundedInteger(seller.hiredAi, 15),
        acquiredClans: [...(Array.isArray(buyer.acquiredClans) ? buyer.acquiredClans : []),
          { id: seller.id, name: seller.name, acquiredAt: now, members: sellerMembers.length }],
        saleOffers: (Array.isArray(buyer.saleOffers) ? buyer.saleOffers : [])
          .map((entry) => entry.id === offer.id ? nextOffer : entry),
        updatedAt: now
      };
      const sellerIsAdm = await getProfile(env, seller.leaderUid, accessToken);
      const sellerTreasury = boundedInteger(seller.guildCoins, 1_000_000_000);
      const nextSeller = {
        ...seller,
        leaderUid: offer.buyerLeaderUid,
        members: [],
        memberCount: 0,
        access: "closed",
        guildCoins: sellerIsAdm?.admEnabled === true ? sellerTreasury : sellerTreasury + offer.amount,
        acquiredBy: { clanId: buyer.id, clanName: buyer.name, leaderUid: offer.buyerLeaderUid, acquiredAt: now },
        saleOffers: offers.map((entry) => entry.id === offer.id ? nextOffer : entry),
        updatedAt: now
      };
      const writes = [
        { path: `clans/${seller.id}`, fields: nextSeller, updateTime: sellerDocument.updateTime },
        { path: `clans/${buyer.id}`, fields: nextBuyer, updateTime: buyerDocument.updateTime }
      ];
      for (const member of sellerMembers) {
        const profileDocument = await getProfileDocument(env, member.uid, accessToken);
        if (profileDocument) {
          writes.push({
            path: `users/${encodeURIComponent(member.uid)}`,
            fields: { ...profileDocument.profile, clanId: buyer.id, updatedAt: now },
            updateTime: profileDocument.updateTime
          });
        }
      }
      try {
        await commitClanWrites(env, accessToken, writes);
        return jsonResponse({ acquired: seller.name, offer: nextOffer, clan: publicClan(nextBuyer, uid) });
      } catch (error) {
        if (error.status !== 409 || attempt === 2) throw error;
        continue;
      }
    }

    try {
      const buyerDocument = await getClanDocument(env, accessToken, offer.buyerClanId);
      const writes = [{
        path: `clans/${seller.id}`,
        fields: { ...seller, saleOffers: offers.map((entry) => entry.id === offer.id ? nextOffer : entry), updatedAt: now },
        updateTime: sellerDocument.updateTime
      }];
      if (buyerDocument) writes.push({
        path: `clans/${buyerDocument.clan.id}`,
        fields: {
          ...buyerDocument.clan,
          saleOffers: (Array.isArray(buyerDocument.clan.saleOffers) ? buyerDocument.clan.saleOffers : [])
            .map((entry) => entry.id === offer.id ? nextOffer : entry),
          updatedAt: now
        },
        updateTime: buyerDocument.updateTime
      });
      await commitClanWrites(env, accessToken, writes);
      return jsonResponse({ offer: nextOffer });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not respond to clan sale offer after concurrent updates.");
}

async function negotiateClanAi(request, env, uid, clanId) {
  const body = await request.json();
  const accessToken = await googleAccessToken(env);
  const aiId = typeof body.aiId === "string" ? body.aiId : "";
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(aiId)) {
    return jsonResponse({ error: "Clã de IA não encontrado." }, 404);
  }
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const [document, aiDocument] = await Promise.all([
      getClanDocument(env, accessToken, clanId),
      getClanDocument(env, accessToken, aiId)
    ]);
    if (!document) return jsonResponse({ error: "Clã não encontrado." }, 404);
    if (!aiDocument?.clan.aiGenerated) return jsonResponse({ error: "Clã de IA não encontrado." }, 404);
    const aiClan = aiDocument.clan;
    if (aiClan.acquiredBy) return jsonResponse({ error: "Este clã de IA já foi adquirido." }, 409);
    const ai = {
      id: aiClan.id,
      name: aiClan.name,
      asking: boundedInteger(aiClan.asking, 1_000_000_000),
      members: boundedInteger(aiClan.aiMembers, 200)
    };
    const clan = document.clan;
    if (clan.leaderUid !== uid) return jsonResponse({ error: "Somente a liderança pode negociar clãs." }, 403);
    const viewerProfile = await getProfile(env, uid, accessToken);
    const isAdm = viewerProfile?.admEnabled === true;
    if ((Array.isArray(clan.acquiredClans) ? clan.acquiredClans : []).some((entry) => entry.id === ai.id)) {
      return jsonResponse({ error: "Este clã de IA já foi adquirido." }, 409);
    }
    const offers = Array.isArray(clan.aiOffers) ? clan.aiOffers : [];
    const now = Date.now();
    if (body.acceptOfferId) {
      const offer = offers.find((entry) => entry.id === body.acceptOfferId && entry.aiId === ai.id);
      if (!offer || offer.status !== "counter" || offer.expiresAt <= now) {
        return jsonResponse({ error: "A contraproposta não existe ou expirou." }, 409);
      }
      const treasury = boundedInteger(clan.guildCoins, 1_000_000_000);
      if (!isAdm && treasury < offer.amount) return jsonResponse({ error: "O cofre do clã não tem Néonitas suficientes." }, 409);
      if (clanMembers(clan).length + boundedInteger(clan.hiredAi, 15) +
          boundedInteger(clan.aiMembers, 200) + ai.members > 200) {
        return jsonResponse({ error: "Não há espaço para absorver todos os membros deste clã." }, 409);
      }
      const nextClan = {
        ...clan,
        guildCoins: isAdm ? treasury : treasury - offer.amount,
        aiMembers: boundedInteger(clan.aiMembers, 200) + ai.members,
        acquiredClans: [...(Array.isArray(clan.acquiredClans) ? clan.acquiredClans : []),
          { id: ai.id, name: ai.name, acquiredAt: now, members: ai.members }],
        aiOffers: offers.map((entry) => entry.id === offer.id ? { ...entry, status: "accepted", resolvedAt: now } : entry),
        updatedAt: now
      };
      try {
        await commitClanWrites(env, accessToken, [
          { path: `clans/${clan.id}`, fields: nextClan, updateTime: document.updateTime },
          {
            path: `clans/${ai.id}`,
            fields: {
              ...aiClan,
              acquiredBy: { clanId: clan.id, clanName: clan.name, leaderUid: uid, acquiredAt: now },
              updatedAt: now
            },
            updateTime: aiDocument.updateTime
          }
        ]);
        return jsonResponse({ acquired: ai.name, clan: publicClan(nextClan, uid) });
      } catch (error) {
        if (error.status !== 409 || attempt === 2) throw error;
        continue;
      }
    }
    const amount = Number(body.amount);
    if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1_000_000_000) {
      return jsonResponse({ error: "Informe uma oferta válida em Néonitas." }, 400);
    }
    const roll = Math.random();
    const accepted = amount >= ai.asking || roll < 1 / 15;
    const declined = amount < ai.asking && roll >= 1 / 15 && roll < 2 / 15;
    const counter = Math.min(ai.asking, Math.max(amount + 500, Math.ceil(ai.asking * 0.93 / 500) * 500));
    const offer = {
      id: crypto.randomUUID(), aiId: ai.id, aiName: ai.name,
      amount: accepted ? amount : counter,
      status: accepted ? "accepted" : declined ? "declined" : "counter",
      expiresAt: now + 7 * 24 * 60 * 60 * 1000,
      createdAt: now
    };
    const treasury = boundedInteger(clan.guildCoins, 1_000_000_000);
    if (accepted && !isAdm && treasury < amount) {
      return jsonResponse({ error: "A IA aceitou, mas o cofre do clã não tem Néonitas suficientes." }, 409);
    }
    if (accepted && clanMembers(clan).length + boundedInteger(clan.hiredAi, 15) +
        boundedInteger(clan.aiMembers, 200) + ai.members > 200) {
      return jsonResponse({ error: "Não há espaço para absorver todos os membros deste clã." }, 409);
    }
    const nextClan = accepted ? {
      ...clan,
      guildCoins: isAdm ? treasury : treasury - amount,
      aiMembers: boundedInteger(clan.aiMembers, 200) + ai.members,
      acquiredClans: [...(Array.isArray(clan.acquiredClans) ? clan.acquiredClans : []),
        { id: ai.id, name: ai.name, acquiredAt: now, members: ai.members }],
      aiOffers: [...offers, offer].slice(-20),
      updatedAt: now
    } : { ...clan, aiOffers: [...offers, offer].slice(-20), updatedAt: now };
    try {
      const writes = [{
        path: `clans/${clan.id}`, fields: nextClan, updateTime: document.updateTime
      }];
      if (accepted) writes.push({
        path: `clans/${ai.id}`,
        fields: {
          ...aiClan,
          acquiredBy: { clanId: clan.id, clanName: clan.name, leaderUid: uid, acquiredAt: now },
          updatedAt: now
        },
        updateTime: aiDocument.updateTime
      });
      await commitClanWrites(env, accessToken, writes);
      return jsonResponse({ accepted, offer, clan: publicClan(nextClan, uid) });
    } catch (error) {
      if (error.status !== 409 || attempt === 2) throw error;
    }
  }
  throw new Error("Could not negotiate AI clan after concurrent updates.");
}

async function clanRanking(env, uid) {
  const accessToken = await googleAccessToken(env);
  const documents = await clanCollection(env, accessToken);
  const now = Date.now();
  const currentWeek = clanWeekKey(now);
  const previousWeek = clanShiftDate(currentWeek, -7);
  const rewards = [5000, 3500, 2500, 1500, 1000];
  const eligible = documents.map(({ clan, updateTime }) => ({
    clan, updateTime,
    score: clan.aiGenerated === true
      ? clanAiWeeklyScore(clan, previousWeek, Date.parse(`${currentWeek}T03:00:00Z`))
      : boundedInteger(clan.weeklyScores?.[previousWeek], 3000)
  })).filter(({ clan }) => clanMembers(clan).length + boundedInteger(clan.hiredAi, 15) +
    boundedInteger(clan.aiMembers, 200) >= 15);
  const placements = [
    ...eligible.map((entry) => ({
      id: entry.clan.id, name: entry.clan.name, score: entry.score,
      isAi: entry.clan.aiGenerated === true
    }))
  ].sort((left, right) => right.score - left.score || left.name.localeCompare(right.name));
  const placeById = new Map(placements.map((entry, index) => [entry.id, index + 1]));
  const changes = [];
  for (const entry of eligible) {
    if (entry.clan.aiGenerated === true) continue;
    if (entry.clan.settledWeek === previousWeek) continue;
    const place = placeById.get(entry.clan.id);
    changes.push({
      path: `clans/${entry.clan.id}`,
      fields: {
        ...entry.clan,
        settledWeek: previousWeek,
        ...(place <= 5 ? {
          guildCoins: Math.min(1_000_000_000, boundedInteger(entry.clan.guildCoins, 1_000_000_000) + rewards[place - 1]),
          weeklyMedal: { weekId: previousWeek, place, awardedAt: now }
        } : {})
      },
      updateTime: entry.updateTime
    });
  }
  if (changes.length) {
    try {
      await commitClanWrites(env, accessToken, changes.slice(0, 450));
    } catch (error) {
      if (error.status !== 409) throw error;
    }
  }
  const rows = documents.map(({ clan }) => ({
      id: clan.id, name: clan.name, crestId: clan.crestId, ai: false,
      trophies: clan.aiGenerated === true
        ? clanAiWeeklyScore(clan, currentWeek, now)
        : boundedInteger(clan.weeklyScores?.[currentWeek], 3000),
      memberCount: clanMembers(clan).length + boundedInteger(clan.hiredAi, 15) +
        boundedInteger(clan.aiMembers, 200),
      eligible: clanMembers(clan).length + boundedInteger(clan.hiredAi, 15) +
        boundedInteger(clan.aiMembers, 200) >= 15,
      ai: clan.aiGenerated === true,
      isOwn: clan.leaderUid === uid || clanMembers(clan).some((member) => member.uid === uid)
    })).sort((left, right) => right.trophies - left.trophies || left.name.localeCompare(right.name));
  return jsonResponse({
    weekId: currentWeek,
    previousWeek,
    ranking: rows.slice(0, 50),
    rewards: rewards.map((amount, index) => ({ place: index + 1, amount }))
  });
}

async function canAccessClans(env, uid) {
  if (env.CLANS_PUBLIC_ENABLED === "true" || Date.now() >= CLAN_PUBLIC_RELEASE_AT) return true;
  const profile = await getProfile(env, uid, await googleAccessToken(env));
  return profile?.admEnabled === true &&
    Array.isArray(profile.state?.redeemedPromoCodes) &&
    profile.state.redeemedPromoCodes.includes("NEONCLA");
}

function allowedOrigin(request, env) {
  const origin = request.headers.get("origin");
  const allowList = (env.ALLOWED_ORIGINS || "").split(",").map((value) => value.trim()).filter(Boolean);
  if (!origin || !allowList.includes(origin)) return null;
  return origin;
}

export default {
  async scheduled(controller, env, ctx) {
    ctx.waitUntil((async () => {
      await runScheduledClanBattles(env, controller.scheduledTime);
      await clanRanking(env, "");
      if (controller.cron === "0 3 * * *") {
        await generateScheduledAiClans(env, controller.scheduledTime);
        await processClanInactivity(env, controller.scheduledTime);
      }
    })());
  },
  async fetch(request, env) {
    const origin = allowedOrigin(request, env);
    const corsHeaders = origin ? {
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "GET, POST, PUT, DELETE, OPTIONS",
      "access-control-allow-headers": "authorization, content-type, x-admin-session",
      "access-control-max-age": "86400",
      vary: "origin"
    } : {};
    if (request.method === "OPTIONS") {
      return origin ? new Response(null, { status: 204, headers: corsHeaders }) : jsonResponse({ error: "Origin not allowed." }, 403);
    }
    if (request.headers.has("origin") && !origin) return jsonResponse({ error: "Origin not allowed." }, 403);
    const url = new URL(request.url);
    try {
      let response;
      if (request.method === "POST" && url.pathname === "/api/auth/register") {
        response = await register(request, env);
      } else if (request.method === "POST" && url.pathname === "/api/auth/login") {
        response = await login(request, env);
      } else if (request.method === "POST" && url.pathname === "/api/adm/activate") {
        const uid = await authenticate(request, env);
        response = uid
          ? await activateAdm(request, env, uid)
          : jsonResponse({ error: "Autenticação necessária." }, 401);
      } else if (request.method === "PUT" && url.pathname === "/api/me/username") {
        const uid = await authenticate(request, env);
        response = uid
          ? await changeUsername(request, env, uid)
          : jsonResponse({ error: "Autenticação necessária." }, 401);
      } else if (request.method === "POST" && url.pathname === "/api/master/verify-code") {
        response = await verifyMasterCode(request, env);
      } else if (request.method === "POST" && url.pathname === "/api/master/login") {
        response = await masterLogin(request, env);
      } else if (request.method === "POST" && url.pathname === "/api/admin/login") {
        response = await adminLogin(request, env);
      } else if (url.pathname === "/api/admin/session" && request.method === "POST") {
        response = await renewAdminSession(request, env);
      } else if (url.pathname === "/api/admin/logout" && request.method === "POST") {
        response = await logoutAdmin(request, env);
      } else if ((url.pathname === "/api/admin/requests" || url.pathname === "/api/adm/requests") &&
          request.method === "POST") {
        response = await submitAdminRequest(request, env);
      } else if (url.pathname.startsWith("/api/master/")) {
        const master = await verifyAdminSession(request, env);
        if (!master || master.session.role !== "master") {
          response = jsonResponse({ error: "Sessão do painel mestre inválida ou expirada." }, 401);
        } else if (request.method === "GET" && url.pathname === "/api/master/requests") {
          response = await listAdminRequests(env, master.accessToken);
        } else {
          const match = url.pathname.match(/^\/api\/master\/requests\/([^/]+)$/);
          if (!match || request.method !== "PUT") {
            response = jsonResponse({ error: "Rota não encontrada." }, 404);
          } else {
            response = await reviewAdminRequest(request, env, decodeURIComponent(match[1]));
          }
        }
      } else if (url.pathname.startsWith("/api/admin/")) {
        const admin = await verifyAdminSession(request, env);
        if (!admin) {
          response = jsonResponse({ error: "Sessão ADM inválida ou expirada." }, 401);
        } else if (request.method === "GET" && url.pathname === "/api/admin/players/lookup") {
          response = admin.session.role === "permanent"
            ? await lookupAdminPlayer(request, env, admin)
            : jsonResponse({ error: "Somente administradores permanentes podem buscar jogadores para o programa de criadores." }, 403);
        } else if (request.method === "GET" && url.pathname === "/api/admin/banned") {
          response = await listBannedPlayers(env, admin.accessToken);
        } else {
          const match = url.pathname.match(/^\/api\/admin\/players\/([^/]+)(?:\/(gift|ranking|ban|creator))?$/);
          if (!match) {
            response = jsonResponse({ error: "Rota não encontrada." }, 404);
          } else {
            const uid = decodeURIComponent(match[1]);
            if (request.method === "GET" && !match[2]) {
              const target = await adminTarget(env, admin.accessToken, uid);
              response = target.error
                ? target.error
                : jsonResponse({ profile: adminPublicTarget(target.profile) });
            } else if (request.method === "POST" && match[2] === "gift") {
              response = await giftPlayer(request, env, admin, uid);
            } else if (request.method === "DELETE" && match[2] === "ranking") {
              response = await removePlayerFromLeaderboard(env, admin.accessToken, uid);
            } else if (request.method === "PUT" && match[2] === "ban") {
              const body = await request.json();
              if (typeof body.banned !== "boolean") {
                response = jsonResponse({ error: "Informe um estado de banimento válido." }, 400);
              } else {
                response = await setPlayerBan(env, admin.accessToken, uid, body.banned);
              }
            } else if (request.method === "PUT" && match[2] === "creator") {
              if (admin.session.role !== "permanent") {
                response = jsonResponse({ error: "Somente administradores permanentes podem alterar o status de criador." }, 403);
              } else {
                const body = await request.json();
                response = await setPlayerCreator(env, admin.accessToken, uid, body.enabled);
              }
            } else {
              response = jsonResponse({ error: "Método não permitido." }, 405);
            }
          }
        }
      } else if (url.pathname.startsWith("/api/clans")) {
        const uid = await authenticate(request, env);
        if (!uid) {
          response = jsonResponse({ error: "Autenticação necessária." }, 401);
        } else if (!await canAccessClans(env, uid)) {
          response = jsonResponse({ error: "Os clãs estão disponíveis para teste ADM com NEONCLA ou após a liberação da versão 1.2." }, 403);
        } else if (request.method === "GET" && url.pathname === "/api/clans") {
          response = await listClans(env, uid, url.searchParams.get("cursor") || "");
        } else if (request.method === "POST" && url.pathname === "/api/clans") {
          response = await createClan(request, env, uid);
        } else if (request.method === "POST" && url.pathname === "/api/clans/leave") {
          response = await leaveClan(env, uid);
        } else if (request.method === "GET" && url.pathname === "/api/clans/ranking") {
          response = await clanRanking(env, uid);
        } else {
          const featureMatch = url.pathname.match(/^\/api\/clans\/([^/]+)\/(shop|battle|prepare|distribute|contribute|hire-ai|ai-market|ai-offers|like|chat)(?:\/(claim))?$/);
          const saleMatch = url.pathname.match(/^\/api\/clans\/([^/]+)\/sale-offers(?:\/([^/]+))?$/);
          const requestMatch = url.pathname.match(/^\/api\/clans\/([^/]+)\/requests\/([^/]+)\/(accept|decline)$/);
          const actionMatch = url.pathname.match(/^\/api\/clans\/([^/]+)\/(join)$/);
          const clanMatch = url.pathname.match(/^\/api\/clans\/([^/]+)$/);
          if (featureMatch && featureMatch[2] === "battle" && featureMatch[3] === "claim" && request.method === "POST") {
            response = await claimClanLuckDrop(env, uid, decodeURIComponent(featureMatch[1]));
          } else if (featureMatch && featureMatch[2] === "battle" && !featureMatch[3] && request.method === "GET") {
            response = await getClanBattle(env, uid, decodeURIComponent(featureMatch[1]));
          } else if (featureMatch && featureMatch[2] === "prepare" && request.method === "POST") {
            response = await prepareClanBattle(request, env, uid, decodeURIComponent(featureMatch[1]));
          } else if (featureMatch && featureMatch[2] === "shop" && request.method === "POST") {
            response = await clanShop(request, env, uid, decodeURIComponent(featureMatch[1]));
          } else if (featureMatch && featureMatch[2] === "distribute" && request.method === "POST") {
            response = await distributeClanCoins(request, env, uid, decodeURIComponent(featureMatch[1]));
          } else if (featureMatch && featureMatch[2] === "contribute" && request.method === "POST") {
            response = await contributeClanCoins(request, env, uid, decodeURIComponent(featureMatch[1]));
          } else if (featureMatch && featureMatch[2] === "hire-ai" && request.method === "POST") {
            response = await hireClanAi(env, uid, decodeURIComponent(featureMatch[1]));
          } else if (featureMatch && featureMatch[2] === "ai-market" && request.method === "GET") {
            response = await clanAiMarket(
              env, uid, decodeURIComponent(featureMatch[1]), url.searchParams.get("cursor") || ""
            );
          } else if (featureMatch && featureMatch[2] === "ai-offers" && request.method === "POST") {
            response = await negotiateClanAi(request, env, uid, decodeURIComponent(featureMatch[1]));
          } else if (featureMatch && featureMatch[2] === "like" && request.method === "POST") {
            response = await toggleClanLike(env, uid, decodeURIComponent(featureMatch[1]));
          } else if (featureMatch && featureMatch[2] === "chat" && request.method === "POST") {
            response = await chatWithClanAi(request, env, uid, decodeURIComponent(featureMatch[1]));
          } else if (saleMatch && request.method === "GET") {
            response = await listClanSaleOffers(env, uid, decodeURIComponent(saleMatch[1]));
          } else if (saleMatch && !saleMatch[2] && request.method === "POST") {
            response = await createClanSaleOffer(request, env, uid, decodeURIComponent(saleMatch[1]));
          } else if (saleMatch && saleMatch[2] && request.method === "POST") {
            response = await respondClanSaleOffer(request, env, uid, decodeURIComponent(saleMatch[1]), decodeURIComponent(saleMatch[2]));
          } else if (requestMatch && request.method === "POST") {
            response = await answerClanRequest(
              env, uid, decodeURIComponent(requestMatch[1]), decodeURIComponent(requestMatch[2]),
              requestMatch[3] === "accept"
            );
          } else if (actionMatch && request.method === "POST") {
            response = await joinClan(env, uid, decodeURIComponent(actionMatch[1]));
          } else if (clanMatch && request.method === "GET") {
            response = await clanDetails(env, uid, decodeURIComponent(clanMatch[1]));
          } else if (clanMatch && request.method === "PUT") {
            response = await updateClanSettings(request, env, uid, decodeURIComponent(clanMatch[1]));
          } else {
            response = jsonResponse({ error: "Rota não encontrada." }, 404);
          }
        }
      } else if (url.pathname.startsWith("/api/friends")) {
        const uid = await authenticate(request, env);
        if (!uid) {
          response = jsonResponse({ error: "Autenticação necessária." }, 401);
        } else if (request.method === "GET" && url.pathname === "/api/friends") {
          response = await listFriends(env, uid);
        } else if (request.method === "POST" && url.pathname === "/api/friends/requests") {
          response = await sendFriendRequest(request, env, uid);
        } else {
          const actionMatch = url.pathname.match(/^\/api\/friends\/requests\/([^/]+)\/(accept|decline)$/);
          const friendMatch = url.pathname.match(/^\/api\/friends\/([^/]+)(?:\/(profile|gift-pass|gift))?$/);
          if (actionMatch && request.method === "POST") {
            response = await answerFriendRequest(
              env, uid, decodeURIComponent(actionMatch[1]), actionMatch[2] === "accept"
            );
          } else if (friendMatch && friendMatch[1] !== "requests" &&
              request.method === "GET" && friendMatch[2] === "profile") {
            response = await friendProfile(env, uid, decodeURIComponent(friendMatch[1]));
          } else if (friendMatch && friendMatch[1] !== "requests" &&
              request.method === "POST" && friendMatch[2] === "gift-pass") {
            response = await giftBattlePass(request, env, uid, decodeURIComponent(friendMatch[1]));
          } else if (friendMatch && friendMatch[1] !== "requests" &&
              request.method === "POST" && friendMatch[2] === "gift") {
            response = await giftFriendResource(request, env, uid, decodeURIComponent(friendMatch[1]));
          } else if (friendMatch && friendMatch[1] !== "requests" &&
              request.method === "DELETE" && !friendMatch[2]) {
            response = await removeFriend(env, uid, decodeURIComponent(friendMatch[1]));
          } else {
            response = jsonResponse({ error: "Rota não encontrada." }, 404);
          }
        }
      } else if (request.method === "POST" && url.pathname === "/api/auth/refresh") {
        response = await refreshSession(request, env);
      } else if (request.method === "GET" && url.pathname === "/api/leaderboard") {
        response = await listLeaderboard(request, env);
      } else if (url.pathname.startsWith("/api/neon-bank/") || url.pathname === "/api/neon-bank" ||
          url.pathname.startsWith("/api/neon-store/")) {
        const uid = await authenticate(request, env);
        if (!uid) {
          response = jsonResponse({ error: "Autenticação necessária." }, 401);
        } else if (request.method === "GET" && url.pathname === "/api/neon-bank") {
          response = await getNeonBankState(request, env, uid);
        } else if (request.method === "POST" && url.pathname === "/api/neon-bank/challenge") {
          response = await createBankChallenge(request, env, uid);
        } else if (request.method === "POST" && url.pathname === "/api/neon-bank/answer") {
          response = await submitBankChallenge(request, env, uid);
        } else if (request.method === "POST" && url.pathname === "/api/neon-bank/accuracy-reward") {
          response = await redeemBankAccuracyReward(request, env, uid);
        } else if (request.method === "POST" && url.pathname === "/api/neon-bank/accuracy-start") {
          response = await startBankAccuracyAttempt(request, env, uid);
        } else if (request.method === "POST" && url.pathname === "/api/neon-store/checkout") {
          response = await checkoutNeonStore(request, env, uid);
        } else if (request.method === "POST" && url.pathname === "/api/neon-store/game-purchase") {
          response = await purchaseDiamondsInGame(request, env, uid);
        } else if (request.method === "POST" && url.pathname === "/api/neon-store/claim") {
          response = await claimNeonStoreReward(request, env, uid);
        } else if (request.method === "POST" && url.pathname === "/api/neon-store/activate-pass") {
          response = await activatePassVoucher(request, env, uid);
        } else {
          response = jsonResponse({ error: "Método ou rota não encontrada." }, 405);
        }
      } else if (request.method === "PUT" && url.pathname === "/api/me/equipped-badges") {
        const uid = await authenticate(request, env);
        response = uid
          ? await saveEquippedBadges(request, env, uid)
          : jsonResponse({ error: "Autenticação necessária." }, 401);
      } else if (url.pathname === "/api/me" && ["GET", "PUT", "DELETE"].includes(request.method)) {
        const uid = await authenticate(request, env);
        if (!uid) response = jsonResponse({ error: "Autenticação necessária." }, 401);
        else if (request.method === "GET") {
          const current = await currentUser(request, env, uid);
          if (!current) response = jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
          else {
            const perks = await refreshCreatorPerks(env, current.accessToken, uid);
            response = perks.error
              ? perks.error
              : jsonResponse({ profile: publicProfile(perks.profile), state: perks.profile.state || {} });
          }
        } else {
          if (request.method === "DELETE") {
            response = await deleteCurrentUser(request, env, uid);
          } else {
            const current = await currentUser(request, env, uid);
            if (!current) response = jsonResponse({ error: "Perfil de jogo não encontrado." }, 404);
            else {
              const perks = await refreshCreatorPerks(env, current.accessToken, uid);
              response = perks.error
                ? perks.error
                : await saveCurrentUser(request, env, uid);
            }
          }
        }
      } else if (request.method === "GET" && url.pathname.startsWith("/api/profiles/")) {
        response = await getPublicProfile(env, decodeURIComponent(url.pathname.slice("/api/profiles/".length)));
      } else if (request.method === "GET" && url.pathname === "/") {
        response = jsonResponse({
          status: "Neon Void API pronta.",
          endpoints: [
            "/api/auth/register", "/api/auth/login", "/api/auth/refresh",
            "/api/master/verify-code", "/api/master/login", "/api/master/requests",
            "/api/admin/requests", "/api/adm/requests",
            "/api/admin/login", "/api/admin/session", "/api/admin/logout",
            "/api/admin/banned", "/api/admin/players/:uid (GET)",
            "/api/admin/players/:uid/gift (POST)",
            "/api/admin/players/lookup (GET)", "/api/admin/players/:uid/creator (PUT)",
            "/api/admin/players/:uid/ranking (DELETE)",
            "/api/admin/players/:uid/ban (PUT)",
            "/api/friends (GET)", "/api/friends/requests (POST)",
            "/api/friends/requests/:id/accept|decline (POST)",
            "/api/friends/:uid/profile (GET)", "/api/friends/:uid/gift-pass (POST)",
            "/api/friends/:uid/gift (POST)",
            "/api/friends/:uid (DELETE)",
            "/api/neon-bank (GET)",             "/api/neon-bank/challenge|answer|accuracy-start|accuracy-reward (POST)",
            "/api/neon-store/checkout|game-purchase|claim|activate-pass (POST)",
            "/api/clans (GET, POST)", "/api/clans/ranking (GET)", "/api/clans/leave (POST)",
            "/api/clans/:id (GET, PUT)", "/api/clans/:id/join (POST)",
            "/api/clans/:id/requests/:uid/accept|decline (POST)",
            "/api/clans/:id/shop (POST)", "/api/clans/:id/battle (GET)",
            "/api/clans/:id/battle/claim (POST)", "/api/clans/:id/prepare (POST)",
            "/api/clans/:id/distribute (POST)", "/api/clans/:id/contribute (POST)",
            "/api/clans/:id/hire-ai (POST)",
            "/api/clans/:id/ai-market (GET)", "/api/clans/:id/ai-offers (POST)",
            "/api/clans/:id/like (POST)", "/api/clans/:id/chat (POST)",
            "/api/clans/:id/sale-offers (GET, POST)",
            "/api/clans/:id/sale-offers/:offerId (POST)",
            "/api/adm/activate (POST)", "/api/leaderboard", "/api/me (GET, PUT, DELETE)",
            "/api/me/username (PUT)",
            "/api/me/equipped-badges (PUT)", "/api/profiles/:uid"
          ]
        });
      } else {
        response = jsonResponse({ error: "Rota não encontrada." }, 404);
      }
      const headers = new Headers(response.headers);
      Object.entries(corsHeaders).forEach(([key, value]) => headers.set(key, value));
      return new Response(response.body, { status: response.status, headers });
    } catch (error) {
      console.error("Neon Void Worker request failed:", error.message);
      const status = Number.isInteger(error.status) && error.status >= 400 && error.status <= 599 ? error.status : 500;
      const message = status === 401 ? "E-mail ou senha incorretos." : "Não foi possível concluir a operação no servidor.";
      const response = jsonResponse({ error: message }, status);
      const headers = new Headers(response.headers);
      Object.entries(corsHeaders).forEach(([key, value]) => headers.set(key, value));
      return new Response(response.body, { status: response.status, headers });
    }
  }
};
