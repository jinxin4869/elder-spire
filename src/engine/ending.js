/**
 * Cthulhu Mythos narrative chapter journals and SAN-tier ending resolver.
 */

import { getSanityTier, MAX_SANITY } from './sanity.js';

export const ENDING_IDS = ['lucid_dawn', 'frayed_whisper', 'madness_ascension'];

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
 * Resolves the 15F victory ending based on remaining SAN tier and investigator class.
 * Returns null for non-victory outcomes.
 */
export function resolveEnding({ outcome, sanity = MAX_SANITY, classId = 'warrior' }) {
  if (outcome !== 'victory') return null;

  const tier = getSanityTier(sanity ?? MAX_SANITY);
  const template = ENDING_BY_TIER[tier] || ENDING_BY_TIER.lucid;
  return {
    ...template,
    sanity: sanity ?? MAX_SANITY,
    classId,
  };
}

/**
 * Returns true if the given floor is the opening floor of a Stage (1F, 6F, 11F).
 */
export function isStageOpeningFloor(floor) {
  return floor === 1 || floor === 6 || floor === 11;
}
