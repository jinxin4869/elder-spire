/**
 * High-difficulty Abyss Depth (Ascension Lv0-Lv5) modifiers & unlock progression.
 */

import { DEFAULT_SCENARIO_ID, SCENARIO_LIST } from '../data/scenarios.js';

export const MAX_ABYSS_DEPTH = 5;
export const SAN_ZERO_DEFEAT_MIN_DEPTH = 3;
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

export function isSanZeroDefeatDepth(level = 0) {
  return clampAbyssDepth(level) >= SAN_ZERO_DEFEAT_MIN_DEPTH;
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
 * Resolves the highest Abyss Depth cleared for a specific scenario,
 * migrating legacy global `maxAbyssDepthCleared` to the default scenario cleanly.
 */
export function getScenarioMaxAbyssDepth(lifetimeStats, scenarioId = DEFAULT_SCENARIO_ID) {
  const map = lifetimeStats?.scenarioMaxAbyssDepth;
  if (map && typeof map === 'object' && map[scenarioId] !== undefined) {
    return clampAbyssDepth(map[scenarioId]);
  }
  if (scenarioId === DEFAULT_SCENARIO_ID) {
    return clampAbyssDepth(lifetimeStats?.maxAbyssDepthCleared || 0);
  }
  return 0;
}

/**
 * Returns the list of Abyss Truth Archive fragment levels (1..5) unlocked for a scenario.
 * Clearing Depth N in that scenario unlocks all its fragments up to N.
 */
export function getUnlockedTruthFragments(lifetimeStats, scenarioId = DEFAULT_SCENARIO_ID) {
  const highestCleared = getScenarioMaxAbyssDepth(lifetimeStats, scenarioId);
  return ABYSS_TRUTH_LEVELS.filter((lv) => lv <= highestCleared);
}

/**
 * Computes total and per-scenario Truth Archive unlock progress across all 5 scenarios (25 total).
 */
export function getScenarioTruthProgress(lifetimeStats) {
  const byScenario = {};
  let totalUnlocked = 0;

  for (const sc of SCENARIO_LIST) {
    const unlocked = getUnlockedTruthFragments(lifetimeStats, sc.id);
    byScenario[sc.id] = unlocked;
    totalUnlocked += unlocked.length;
  }

  return {
    totalUnlocked,
    totalPossible: SCENARIO_LIST.length * ABYSS_TRUTH_LEVELS.length,
    byScenario,
  };
}

/**
 * Returns localization keys for a specific scenario's Truth Fragment at the given depth level.
 */
export function getTruthFragmentCopyKeys(scenarioId = DEFAULT_SCENARIO_ID, level = 1) {
  const resolvedScenario = SCENARIO_LIST.some((s) => s.id === scenarioId)
    ? scenarioId
    : DEFAULT_SCENARIO_ID;
  const lv = Math.max(1, Math.min(MAX_ABYSS_DEPTH, Number(level) || 1));
  return {
    titleKey: `truthArchive.byScenario.${resolvedScenario}.${lv}.title`,
    bodyKey: `truthArchive.byScenario.${resolvedScenario}.${lv}.body`,
  };
}

/**
 * Returns Truth Fragment levels newly unlocked by advancing a scenario's max cleared depth.
 */
export function getNewlyUnlockedTruthLevels(prevMaxDepth = 0, nextMaxDepth = 0) {
  const prev = clampAbyssDepth(prevMaxDepth);
  const next = clampAbyssDepth(nextMaxDepth);
  if (next <= prev) return [];
  return ABYSS_TRUTH_LEVELS.filter((lv) => lv > prev && lv <= next);
}

export function isTrueArchiveUnlocked(lifetimeStats, scenarioId = null) {
  if (scenarioId) {
    return getScenarioMaxAbyssDepth(lifetimeStats, scenarioId) >= MAX_ABYSS_DEPTH;
  }
  return clampAbyssDepth(lifetimeStats?.maxAbyssDepthCleared || 0) >= MAX_ABYSS_DEPTH;
}
