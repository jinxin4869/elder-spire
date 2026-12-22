/**
 * Run and lifetime telemetry tracker.
 * Records per-card damage sources, block gained, usage counts, and run history
 * to power both the MVP result screen and future Card Compendium / Titles features.
 */

const STATS_STORAGE_KEY = 'elder_spire_stats_v1';

export function createRunStats() {
  return {
    totalTurns: 1,
    totalDamageDealt: 0,
    totalDamageTaken: 0,
    totalBlockGained: 0,
    cardsPlayed: 0,
    ultimatesTriggered: 0,
    byCard: {},
  };
}

export function recordCardPlay(stats, cardId, { damageDealt = 0, blockGained = 0, healDone = 0 } = {}) {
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
      share:
        stats.totalDamageDealt > 0
          ? Math.round((entry.damageDealt / stats.totalDamageDealt) * 100)
          : 0,
    }));

  entries.sort((a, b) => b.damageDealt - a.damageDealt);
  return entries;
}

export function createEmptyLifetimeStats() {
  return {
    totalRuns: 0,
    totalClears: 0,
    bestFloor: 0,
    classClears: { warrior: 0, occultist: 0, warden: 0 },
    discoveredCards: [],
    recentRuns: [],
  };
}

export function loadLifetimeStats() {
  if (typeof window === 'undefined') return createEmptyLifetimeStats();
  try {
    const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return createEmptyLifetimeStats();
    const parsed = JSON.parse(raw);
    return {
      ...createEmptyLifetimeStats(),
      ...parsed,
      classClears: {
        ...createEmptyLifetimeStats().classClears,
        ...(parsed.classClears || {}),
      },
    };
  } catch {
    return createEmptyLifetimeStats();
  }
}

export function commitRunToLifetime(summary, storage = typeof window !== 'undefined' ? window.localStorage : null) {
  const current = loadLifetimeStats();
  const discoveredSet = new Set([...current.discoveredCards, ...(summary.deckCardIds || [])]);

  const next = {
    totalRuns: current.totalRuns + 1,
    totalClears: current.totalClears + (summary.victory ? 1 : 0),
    bestFloor: Math.max(current.bestFloor, summary.floorReached || 1),
    classClears: {
      ...current.classClears,
      [summary.classId]:
        (current.classClears[summary.classId] || 0) + (summary.victory ? 1 : 0),
    },
    discoveredCards: [...discoveredSet],
    recentRuns: [
      {
        playerName: summary.playerName,
        classId: summary.classId,
        victory: Boolean(summary.victory),
        floorReached: summary.floorReached,
        totalDamageDealt: summary.totalDamageDealt,
        topCardId: summary.topCardId || null,
        timestamp: Date.now(),
      },
      ...current.recentRuns,
    ].slice(0, 10),
  };

  if (storage) {
    try {
      storage.setItem(STATS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  }

  return next;
}
