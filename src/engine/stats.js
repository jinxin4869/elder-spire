/**
 * Run and lifetime telemetry tracker.
 * Records per-card damage sources, block gained, usage counts, class win-rates,
 * and run history to power result breakdowns, analytics, and compendium features.
 */

import { DEFAULT_SCENARIO_ID, SCENARIO_LIST, SCENARIOS } from '../data/scenarios.js';
import { clampAbyssDepth } from './ascension.js';
import { calculateRunXp } from './progression.js';

const STATS_STORAGE_KEY = 'elder_spire_stats_v1';

export function createRunStats() {
  return {
    totalTurns: 1,
    totalDamageDealt: 0,
    totalDamageTaken: 0,
    totalBlockGained: 0,
    cardsPlayed: 0,
    ultimatesTriggered: 0,
    maxBlockInBattle: 0,
    byCard: {},
  };
}

export function recordCardPlay(
  stats,
  cardId,
  { damageDealt = 0, blockGained = 0, healDone = 0, currentBlock = 0 } = {}
) {
  const prevCard = stats.byCard[cardId] || {
    plays: 0,
    damageDealt: 0,
    blockGained: 0,
    healDone: 0,
  };

  return {
    ...stats,
    cardsPlayed: stats.cardsPlayed + 1,
    totalDamageDealt: stats.totalDamageDealt + damageDealt,
    totalBlockGained: stats.totalBlockGained + blockGained,
    maxBlockInBattle: Math.max(stats.maxBlockInBattle || 0, currentBlock),
    byCard: {
      ...stats.byCard,
      [cardId]: {
        plays: prevCard.plays + 1,
        damageDealt: prevCard.damageDealt + damageDealt,
        blockGained: prevCard.blockGained + blockGained,
        healDone: prevCard.healDone + healDone,
      },
    },
  };
}

export function recordTurn(stats) {
  return { ...stats, totalTurns: stats.totalTurns + 1 };
}

export function recordDamageTaken(stats, amount) {
  if (amount <= 0) return stats;
  return { ...stats, totalDamageTaken: stats.totalDamageTaken + amount };
}

export function recordUltimateTriggered(stats) {
  return { ...stats, ultimatesTriggered: stats.ultimatesTriggered + 1 };
}

/**
 * Returns cards sorted by total damage dealt (descending), with percentage share.
 */
export function getDamageBreakdown(stats) {
  const entries = Object.entries(stats.byCard || {})
    .filter(([, entry]) => entry.damageDealt > 0)
    .map(([cardId, entry]) => ({
      cardId,
      damageDealt: entry.damageDealt,
      plays: entry.plays,
      blockGained: entry.blockGained || 0,
      share:
        stats.totalDamageDealt > 0
          ? Math.round((entry.damageDealt / stats.totalDamageDealt) * 100)
          : 0,
    }));

  entries.sort((a, b) => b.damageDealt - a.damageDealt);
  return entries;
}

export function getLifetimeDamageRanking(lifetimeStats) {
  const byCard = lifetimeStats?.lifetimeByCard || {};
  const totalDamage = Object.values(byCard).reduce(
    (sum, item) => sum + (item.damageDealt || 0),
    0
  );

  return Object.entries(byCard)
    .filter(([, item]) => (item.damageDealt || 0) > 0)
    .map(([cardId, item]) => ({
      cardId,
      damageDealt: item.damageDealt || 0,
      plays: item.plays || 0,
      blockGained: item.blockGained || 0,
      share: totalDamage > 0 ? Math.round(((item.damageDealt || 0) / totalDamage) * 100) : 0,
    }))
    .sort((a, b) => b.damageDealt - a.damageDealt);
}

export function getClassWinRate(classStat) {
  if (!classStat || !classStat.runs) return 0;
  return Math.round((classStat.clears / classStat.runs) * 100);
}

function emptyClassStat() {
  return { runs: 0, clears: 0, totalDamage: 0 };
}

function emptyClassLoadout() {
  return { starterSwapCardId: null, startingRelicId: null, startingRelicIds: [] };
}

function normalizeClassLoadout(raw) {
  const merged = { ...emptyClassLoadout(), ...(raw || {}) };
  const rawList = Array.isArray(merged.startingRelicIds)
    ? merged.startingRelicIds
    : merged.startingRelicId
      ? [merged.startingRelicId]
      : [];
  const startingRelicIds = [...new Set(rawList.filter(Boolean))];
  return {
    starterSwapCardId: merged.starterSwapCardId || null,
    startingRelicId: startingRelicIds[0] || null,
    startingRelicIds,
  };
}

function createEmptyScenarioEndings() {
  const map = {};
  for (const sc of SCENARIO_LIST) {
    map[sc.id] = [];
  }
  return map;
}

function normalizeScenarioEndings(rawMap, legacyUnlocked = []) {
  const base = createEmptyScenarioEndings();
  if (rawMap && typeof rawMap === 'object') {
    for (const sc of SCENARIO_LIST) {
      const list = Array.isArray(rawMap[sc.id]) ? rawMap[sc.id] : [];
      base[sc.id] = [...new Set(list)];
    }
    return base;
  }
  if (Array.isArray(legacyUnlocked) && legacyUnlocked.length > 0) {
    base[DEFAULT_SCENARIO_ID] = [...new Set(legacyUnlocked)];
  }
  return base;
}

function createEmptyScenarioMaxAbyssDepth() {
  const map = {};
  for (const sc of SCENARIO_LIST) {
    map[sc.id] = 0;
  }
  return map;
}

function normalizeScenarioMaxAbyssDepth(rawMap, legacyMaxDepth = 0) {
  const base = createEmptyScenarioMaxAbyssDepth();
  if (rawMap && typeof rawMap === 'object') {
    for (const sc of SCENARIO_LIST) {
      base[sc.id] = clampAbyssDepth(rawMap[sc.id] || 0);
    }
    return base;
  }
  if (legacyMaxDepth > 0) {
    base[DEFAULT_SCENARIO_ID] = clampAbyssDepth(legacyMaxDepth);
  }
  return base;
}

export function createEmptyLifetimeStats() {
  return {
    totalRuns: 0,
    totalClears: 0,
    bestFloor: 0,
    maxAbyssDepthCleared: 0,
    scenarioMaxAbyssDepth: createEmptyScenarioMaxAbyssDepth(),
    totalUltimates: 0,
    maxBlockEver: 0,
    profileName: '',
    classXp: { warrior: 0, occultist: 0, warden: 0, heretic: 0, detective: 0 },
    classLoadouts: {
      warrior: emptyClassLoadout(),
      occultist: emptyClassLoadout(),
      warden: emptyClassLoadout(),
      heretic: emptyClassLoadout(),
      detective: emptyClassLoadout(),
    },
    unlockedEndings: [],
    scenarioEndings: createEmptyScenarioEndings(),
    classClears: { warrior: 0, occultist: 0, warden: 0, heretic: 0, detective: 0 },
    classStats: {
      warrior: emptyClassStat(),
      occultist: emptyClassStat(),
      warden: emptyClassStat(),
      heretic: emptyClassStat(),
      detective: emptyClassStat(),
    },
    lifetimeByCard: {},
    discoveredCards: [],
    unlockedTitles: [],
    equippedTitle: null,
    recentRuns: [],
  };
}

export function normalizeLifetimeStats(parsed) {
  const empty = createEmptyLifetimeStats();
  if (!parsed || typeof parsed !== 'object') return empty;
  return {
    ...empty,
    ...parsed,
    totalRuns: Math.max(0, Number(parsed.totalRuns) || 0),
    totalClears: Math.max(0, Number(parsed.totalClears) || 0),
    bestFloor: Math.max(0, Number(parsed.bestFloor) || 0),
    profileName: typeof parsed.profileName === 'string' ? parsed.profileName.slice(0, 18) : '',
    maxAbyssDepthCleared: clampAbyssDepth(parsed.maxAbyssDepthCleared || 0),
    scenarioMaxAbyssDepth: normalizeScenarioMaxAbyssDepth(
      parsed.scenarioMaxAbyssDepth,
      parsed.maxAbyssDepthCleared || 0
    ),
    classXp: {
      ...empty.classXp,
      ...(parsed.classXp || {}),
    },
    classLoadouts: {
      warrior: normalizeClassLoadout(parsed.classLoadouts?.warrior),
      occultist: normalizeClassLoadout(parsed.classLoadouts?.occultist),
      warden: normalizeClassLoadout(parsed.classLoadouts?.warden),
      heretic: normalizeClassLoadout(parsed.classLoadouts?.heretic),
      detective: normalizeClassLoadout(parsed.classLoadouts?.detective),
    },
    unlockedEndings: Array.isArray(parsed.unlockedEndings) ? parsed.unlockedEndings : [],
    scenarioEndings: normalizeScenarioEndings(parsed.scenarioEndings, parsed.unlockedEndings),
    classClears: {
      ...empty.classClears,
      ...(parsed.classClears || {}),
    },
    classStats: {
      warrior: { ...emptyClassStat(), ...(parsed.classStats?.warrior || {}) },
      occultist: { ...emptyClassStat(), ...(parsed.classStats?.occultist || {}) },
      warden: { ...emptyClassStat(), ...(parsed.classStats?.warden || {}) },
      heretic: { ...emptyClassStat(), ...(parsed.classStats?.heretic || {}) },
      detective: { ...emptyClassStat(), ...(parsed.classStats?.detective || {}) },
    },
    lifetimeByCard: parsed.lifetimeByCard || {},
    discoveredCards: Array.isArray(parsed.discoveredCards) ? parsed.discoveredCards : [],
    unlockedTitles: Array.isArray(parsed.unlockedTitles) ? parsed.unlockedTitles : [],
    recentRuns: Array.isArray(parsed.recentRuns) ? parsed.recentRuns.slice(0, 10) : [],
  };
}

export function loadLifetimeStats() {
  if (typeof window === 'undefined') return createEmptyLifetimeStats();
  try {
    const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return createEmptyLifetimeStats();
    return normalizeLifetimeStats(JSON.parse(raw));
  } catch {
    return createEmptyLifetimeStats();
  }
}

/**
 * Exports player lifetime progression & settings as a portable JSON backup string.
 */
export function exportLifetimeStatsCode(stats) {
  return JSON.stringify({
    app: 'elder-spire',
    version: 1,
    stats: normalizeLifetimeStats(stats),
  });
}

/**
 * Validates and imports a JSON backup string into lifetime stats without corrupting
 * existing storage when given invalid input.
 */
export function importLifetimeStatsCode(
  rawText,
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  if (typeof rawText !== 'string' || !rawText.trim()) {
    return { ok: false, error: 'empty' };
  }
  try {
    const parsed = JSON.parse(rawText.trim());
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'invalid' };
    }
    const candidate =
      parsed.app === 'elder-spire' && parsed.stats && typeof parsed.stats === 'object'
        ? parsed.stats
        : typeof parsed.totalRuns === 'number' || (parsed.classXp && typeof parsed.classXp === 'object')
          ? parsed
          : null;
    if (!candidate) {
      return { ok: false, error: 'invalid' };
    }
    const normalized = normalizeLifetimeStats(candidate);
    saveLifetimeStats(normalized, storage);
    return { ok: true, stats: normalized };
  } catch {
    return { ok: false, error: 'invalid' };
  }
}

export function updateClassLoadout(
  stats,
  classId,
  patch,
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  const prevLoadout = normalizeClassLoadout(stats.classLoadouts?.[classId]);
  const nextDraft = { ...prevLoadout, ...patch };
  if ('startingRelicIds' in patch) {
    const deduped = [...new Set((patch.startingRelicIds || []).filter(Boolean))];
    nextDraft.startingRelicIds = deduped;
    nextDraft.startingRelicId = deduped[0] || null;
  } else if ('startingRelicId' in patch) {
    nextDraft.startingRelicId = patch.startingRelicId || null;
    nextDraft.startingRelicIds = patch.startingRelicId ? [patch.startingRelicId] : [];
  }
  const next = {
    ...stats,
    classLoadouts: {
      ...stats.classLoadouts,
      [classId]: nextDraft,
    },
  };
  return saveLifetimeStats(next, storage);
}

export function updateProfileName(
  stats,
  profileName,
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  const next = {
    ...stats,
    profileName: String(profileName || '').slice(0, 18),
  };
  return saveLifetimeStats(next, storage);
}

export function saveLifetimeStats(
  next,
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  if (storage) {
    try {
      storage.setItem(STATS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  }
  return next;
}

export function commitRunToLifetime(
  summary,
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  const current = loadLifetimeStats();
  const discoveredSet = new Set([
    ...current.discoveredCards,
    ...(summary.deckCardIds || []),
    ...Object.keys(summary.byCard || {}),
  ]);

  const mergedByCard = { ...current.lifetimeByCard };
  for (const [cardId, entry] of Object.entries(summary.byCard || {})) {
    const prev = mergedByCard[cardId] || {
      plays: 0,
      damageDealt: 0,
      blockGained: 0,
      healDone: 0,
    };
    mergedByCard[cardId] = {
      plays: prev.plays + (entry.plays || 0),
      damageDealt: prev.damageDealt + (entry.damageDealt || 0),
      blockGained: prev.blockGained + (entry.blockGained || 0),
      healDone: prev.healDone + (entry.healDone || 0),
    };
  }

  const prevCls = current.classStats[summary.classId] || emptyClassStat();
  const nextClassStats = {
    ...current.classStats,
    [summary.classId]: {
      runs: prevCls.runs + 1,
      clears: prevCls.clears + (summary.victory ? 1 : 0),
      totalDamage: prevCls.totalDamage + (summary.totalDamageDealt || 0),
    },
  };

  const xpGained = calculateRunXp(summary);
  const nextClassXp = {
    ...(current.classXp || { warrior: 0, occultist: 0, warden: 0, heretic: 0, detective: 0 }),
    [summary.classId]: (current.classXp?.[summary.classId] || 0) + xpGained,
  };

  const scenarioId =
    summary.scenarioId && SCENARIOS[summary.scenarioId]
      ? summary.scenarioId
      : DEFAULT_SCENARIO_ID;
  const nextScenarioEndings = normalizeScenarioEndings(
    current.scenarioEndings,
    current.unlockedEndings
  );
  const endingSet = new Set(current.unlockedEndings || []);
  if (summary.victory && summary.endingId) {
    endingSet.add(summary.endingId);
    const scenarioSet = new Set(nextScenarioEndings[scenarioId] || []);
    scenarioSet.add(summary.endingId);
    nextScenarioEndings[scenarioId] = [...scenarioSet];
  }

  const clearedDepth = summary.victory ? clampAbyssDepth(summary.abyssDepth || 0) : 0;
  const nextScenarioMaxAbyssDepth = normalizeScenarioMaxAbyssDepth(
    current.scenarioMaxAbyssDepth,
    current.maxAbyssDepthCleared || 0
  );
  if (clearedDepth > 0) {
    nextScenarioMaxAbyssDepth[scenarioId] = Math.max(
      nextScenarioMaxAbyssDepth[scenarioId] || 0,
      clearedDepth
    );
  }

  const next = {
    ...current,
    totalRuns: current.totalRuns + 1,
    totalClears: current.totalClears + (summary.victory ? 1 : 0),
    bestFloor: Math.max(current.bestFloor, summary.floorReached || 1),
    maxAbyssDepthCleared: Math.max(current.maxAbyssDepthCleared || 0, clearedDepth),
    scenarioMaxAbyssDepth: nextScenarioMaxAbyssDepth,
    totalUltimates: (current.totalUltimates || 0) + (summary.ultimatesTriggered || 0),
    maxBlockEver: Math.max(current.maxBlockEver || 0, summary.maxBlockInBattle || 0),
    classXp: nextClassXp,
    unlockedEndings: [...endingSet],
    scenarioEndings: nextScenarioEndings,
    classClears: {
      ...current.classClears,
      [summary.classId]:
        (current.classClears[summary.classId] || 0) + (summary.victory ? 1 : 0),
    },
    classStats: nextClassStats,
    lifetimeByCard: mergedByCard,
    discoveredCards: [...discoveredSet],
    recentRuns: [
      {
        playerName: summary.playerName,
        classId: summary.classId,
        scenarioId,
        abyssDepth: clampAbyssDepth(summary.abyssDepth || 0),
        endingId: summary.victory ? summary.endingId || null : null,
        victory: Boolean(summary.victory),
        floorReached: summary.floorReached,
        totalDamageDealt: summary.totalDamageDealt,
        topCardId: summary.topCardId || null,
        score: summary.score ?? null,
        timestamp: Date.now(),
      },
      ...current.recentRuns,
    ].slice(0, 10),
  };

  return saveLifetimeStats(next, storage);
}
