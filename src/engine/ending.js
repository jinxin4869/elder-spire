/**
 * Cthulhu Mythos narrative chapter journals and per-scenario SAN-tier ending resolver.
 */

import { DEFAULT_SCENARIO_ID, SCENARIO_LIST } from '../data/scenarios.js';
import { getSanityTier, MAX_SANITY } from './sanity.js';

export const ENDING_IDS = ['lucid_dawn', 'frayed_whisper', 'madness_ascension'];

export const ENDING_ROUTE_CODES = {
  lucid_dawn: 'A',
  frayed_whisper: 'B',
  madness_ascension: 'C',
};

const ENDING_BY_TIER = {
  lucid: {
    id: 'lucid_dawn',
    tier: 'lucid',
    icon: 'sparkle',
    tone: 'lucid',
    isSecret: false,
  },
  frayed: {
    id: 'frayed_whisper',
    tier: 'frayed',
    icon: 'wave',
    tone: 'frayed',
    isSecret: false,
  },
  madness: {
    id: 'madness_ascension',
    tier: 'madness',
    icon: 'eye',
    tone: 'madness',
    isSecret: true,
  },
};

/**
 * Resolves the 15F victory ending based on remaining SAN tier, investigator class, and scenario.
 * Returns null for non-victory outcomes.
 */
export function resolveEnding({
  outcome,
  sanity = MAX_SANITY,
  classId = 'warrior',
  scenarioId = DEFAULT_SCENARIO_ID,
}) {
  if (outcome !== 'victory') return null;

  const tier = getSanityTier(sanity ?? MAX_SANITY);
  const template = ENDING_BY_TIER[tier] || ENDING_BY_TIER.lucid;
  return {
    ...template,
    sanity: sanity ?? MAX_SANITY,
    classId,
    scenarioId: scenarioId || DEFAULT_SCENARIO_ID,
  };
}

/**
 * Returns the list of unlocked ending IDs for a specific scenario.
 * Falls back cleanly to legacy `unlockedEndings` for `elder_spire` when `scenarioEndings` is absent.
 */
export function getScenarioUnlockedEndings(lifetimeStats, scenarioId = DEFAULT_SCENARIO_ID) {
  const map = lifetimeStats?.scenarioEndings;
  if (map && typeof map === 'object') {
    const entries = Array.isArray(map[scenarioId]) ? map[scenarioId] : [];
    const unique = new Set(entries.filter((id) => ENDING_IDS.includes(id)));
    return [...unique];
  }
  if (scenarioId === DEFAULT_SCENARIO_ID && Array.isArray(lifetimeStats?.unlockedEndings)) {
    const unique = new Set(
      lifetimeStats.unlockedEndings.filter((id) => ENDING_IDS.includes(id))
    );
    return [...unique];
  }
  return [];
}

/**
 * Computes total and per-scenario ending completion progress across all registered scenarios.
 */
export function getScenarioEndingProgress(
  lifetimeStats,
  scenarioIds = SCENARIO_LIST.map((sc) => sc.id)
) {
  const byScenario = {};
  let totalUnlocked = 0;

  for (const scId of scenarioIds) {
    const list = getScenarioUnlockedEndings(lifetimeStats, scId);
    byScenario[scId] = list;
    totalUnlocked += list.length;
  }

  return {
    totalUnlocked,
    totalPossible: scenarioIds.length * ENDING_IDS.length,
    byScenario,
  };
}

/**
 * Resolves the i18n keys for a scenario-specific ending title and epilogue.
 */
export function getEndingCopyKeys(scenarioId = DEFAULT_SCENARIO_ID, endingId = 'lucid_dawn') {
  if (!scenarioId || scenarioId === DEFAULT_SCENARIO_ID) {
    return {
      titleKey: `endings.${endingId}.title`,
      epilogueKey: `endings.${endingId}.epilogue`,
    };
  }
  return {
    titleKey: `scenarioEndings.${scenarioId}.${endingId}.title`,
    epilogueKey: `scenarioEndings.${scenarioId}.${endingId}.epilogue`,
  };
}

/**
 * Returns true if the given floor is the opening floor of a Stage (1F, 6F, 11F).
 */
export function isStageOpeningFloor(floor) {
  return floor === 1 || floor === 6 || floor === 11;
}
