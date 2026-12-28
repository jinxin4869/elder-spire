/**
 * High-difficulty Abyss Depth (Ascension Lv0-Lv5) modifiers & unlock progression.
 * Daily Abyss always stays locked at Depth 0 for leaderboard fairness.
 */

export const MAX_ABYSS_DEPTH = 5;
export const ABYSS_TRUTH_LEVELS = [1, 2, 3, 4, 5];

export const ABYSS_DEPTH_LEVELS = [
  {
    level: 0,
    enemyHpMult: 1,
    enemyStartStr: 0,
    bossExtraStr: 0,
    extraSanLoss: 0,
    xpBonusPct: 0,
  },
  {
    level: 1,
    enemyHpMult: 1.12,
    enemyStartStr: 0,
    bossExtraStr: 0,
    extraSanLoss: 0,
    xpBonusPct: 20,
  },
  {
    level: 2,
    enemyHpMult: 1.18,
    enemyStartStr: 1,
    bossExtraStr: 0,
    extraSanLoss: 0,
    xpBonusPct: 35,
  },
  {
    level: 3,
    enemyHpMult: 1.24,
    enemyStartStr: 1,
    bossExtraStr: 0,
    extraSanLoss: 4,
    xpBonusPct: 50,
  },
  {
    level: 4,
    enemyHpMult: 1.32,
    enemyStartStr: 1,
    bossExtraStr: 1,
    extraSanLoss: 4,
    xpBonusPct: 70,
  },
  {
    level: 5,
    enemyHpMult: 1.4,
    enemyStartStr: 2,
    bossExtraStr: 1,
    extraSanLoss: 6,
    xpBonusPct: 100,
  },
];

export function clampAbyssDepth(level = 0) {
  const num = Number(level) || 0;
  return Math.max(0, Math.min(MAX_ABYSS_DEPTH, Math.floor(num)));
}

export function getAbyssDepthModifiers(level = 0) {
  return ABYSS_DEPTH_LEVELS[clampAbyssDepth(level)] || ABYSS_DEPTH_LEVELS[0];
}

/**
 * Unlocks Depth 1 after the player's first 15F victory, then unlocks Depth N+1 upon clearing Depth N.
 */
export function getMaxUnlockedAbyssDepth(lifetimeStats) {
  if (!lifetimeStats || (lifetimeStats.totalClears || 0) < 1) {
    return 0;
  }
  const highestCleared = clampAbyssDepth(lifetimeStats.maxAbyssDepthCleared || 0);
  return Math.min(MAX_ABYSS_DEPTH, Math.max(1, highestCleared + 1));
}

/**
 * Returns the list of Abyss Truth Archive fragment levels (1..5) unlocked so far.
 * Clearing Depth N unlocks all fragments up to N.
 */
export function getUnlockedTruthFragments(lifetimeStats) {
  const highestCleared = clampAbyssDepth(lifetimeStats?.maxAbyssDepthCleared || 0);
  return ABYSS_TRUTH_LEVELS.filter((lv) => lv <= highestCleared);
}

/**
 * Returns Truth Fragment levels newly unlocked by advancing maxAbyssDepthCleared.
 */
export function getNewlyUnlockedTruthLevels(prevMaxDepth = 0, nextMaxDepth = 0) {
  const prev = clampAbyssDepth(prevMaxDepth);
  const next = clampAbyssDepth(nextMaxDepth);
  if (next <= prev) return [];
  return ABYSS_TRUTH_LEVELS.filter((lv) => lv > prev && lv <= next);
}

export function isTrueArchiveUnlocked(lifetimeStats) {
  return clampAbyssDepth(lifetimeStats?.maxAbyssDepthCleared || 0) >= MAX_ABYSS_DEPTH;
}
