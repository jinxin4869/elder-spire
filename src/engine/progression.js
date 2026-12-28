/**
 * Meta-progression engine: class-specific Rank 1-5 XP leveling (expanded to Rank 6 upon
 * clearing Abyss Depth Lv5), passive perks, starter deck loadout swaps, and starting relic slots.
 */

import { CARDS } from '../data/cards.js';
import { RELICS } from '../data/relics.js';
import { getAbyssDepthModifiers, isTrueArchiveUnlocked } from './ascension.js';

export const MAX_CLASS_RANK = 5;
export const TRUTH_MAX_CLASS_RANK = 6;
export const RANK_XP_THRESHOLDS = [0, 80, 200, 380, 620, 950];

export const CLASS_SWAP_OPTIONS = {
  warrior: { replaceTarget: 'strike', choices: ['twin_strike', 'pommel_blow', 'furious_flurry'] },
  occultist: {
    replaceTarget: 'eldritch_bolt',
    choices: ['forbidden_chant', 'void_spark', 'miasma_curse'],
  },
  warden: {
    replaceTarget: 'elder_ward',
    choices: ['shield_bash', 'iron_resolve', 'sigil_hammer'],
  },
  heretic: {
    replaceTarget: 'crimson_rite',
    choices: ['blood_offering', 'abyssal_prayer', 'sanity_siphon'],
  },
  detective: {
    replaceTarget: 'revolver_shot',
    choices: ['quick_clue', 'expose_weakness', 'flash_deduction'],
  },
};

export const CLASS_RANK_BONUSES = {
  warrior: { rank2Hp: 4, rank4Hp: 4, rank4Awakening: 15 },
  occultist: { rank2Hp: 4, rank4Hp: 4, rank4Awakening: 20 },
  warden: { rank2Hp: 6, rank4Hp: 6, rank4Awakening: 15 },
  heretic: { rank2Hp: 4, rank4Hp: 4, rank4Awakening: 20 },
  detective: { rank2Hp: 4, rank4Hp: 5, rank4Awakening: 15 },
};

/**
 * Calculates Abyssal Knowledge XP earned at the end of a run (with Abyss Depth bonus).
 */
export function calculateRunXp({
  floorReached = 1,
  victory = false,
  totalDamageDealt = 0,
  abyssDepth = 0,
}) {
  const base =
    Math.max(1, floorReached) * 14 +
    (victory ? 120 : 0) +
    Math.min(80, Math.floor((totalDamageDealt || 0) / 10));
  const { xpBonusPct } = getAbyssDepthModifiers(abyssDepth);
  return Math.round(base * (1 + xpBonusPct / 100));
}

/**
 * Resolves Rank (1..5, or 1..6 when Abyss Depth Lv5 Truth is unlocked) and XP progress.
 */
export function getClassRank(xp = 0, { truthUnlocked = false } = {}) {
  const safeXp = Math.max(0, xp || 0);
  const maxRank = truthUnlocked ? TRUTH_MAX_CLASS_RANK : MAX_CLASS_RANK;
  let rank = 1;
  for (let i = 1; i < maxRank; i += 1) {
    if (safeXp >= RANK_XP_THRESHOLDS[i]) {
      rank = i + 1;
    }
  }

  const isMax = rank >= maxRank;
  const currentFloorXp = RANK_XP_THRESHOLDS[rank - 1];
  const nextRankXp = isMax ? currentFloorXp : RANK_XP_THRESHOLDS[rank];
  const progressPct = isMax
    ? 100
    : Math.min(100, Math.round(((safeXp - currentFloorXp) / (nextRankXp - currentFloorXp)) * 100));

  return {
    rank,
    maxRank,
    xp: safeXp,
    currentFloorXp,
    nextRankXp,
    progressPct,
    isMax,
  };
}

/**
 * Computes active meta-progression modifiers and loadout unlocks for a given class.
 */
export function computeProgressionModifiers(classId, lifetimeStats) {
  const xp = lifetimeStats?.classXp?.[classId] || 0;
  const truthUnlocked = isTrueArchiveUnlocked(lifetimeStats);
  const { rank, maxRank } = getClassRank(xp, { truthUnlocked });
  const totalClears = lifetimeStats?.totalClears || 0;
  const perk = CLASS_RANK_BONUSES[classId] || CLASS_RANK_BONUSES.warrior;
  const swapConfig = CLASS_SWAP_OPTIONS[classId] || CLASS_SWAP_OPTIONS.warrior;
  const savedLoadout = lifetimeStats?.classLoadouts?.[classId] || {};

  const swapUnlocked = rank >= 3 || totalClears >= 1;
  const relicSlotUnlocked = rank >= 5 || totalClears >= 2 || truthUnlocked;
  const maxRelicSlots = relicSlotUnlocked ? (truthUnlocked ? 2 : 1) : 0;
  const starterUpgradeBonus = truthUnlocked && rank >= TRUTH_MAX_CLASS_RANK;

  const bonusMaxHp = (rank >= 2 ? perk.rank2Hp : 0) + (rank >= 4 ? perk.rank4Hp : 0);
  const bonusAwakening = rank >= 4 ? perk.rank4Awakening : 0;

  const starterSwapCardId =
    swapUnlocked &&
    savedLoadout.starterSwapCardId &&
    swapConfig.choices.includes(savedLoadout.starterSwapCardId) &&
    CARDS[savedLoadout.starterSwapCardId]
      ? savedLoadout.starterSwapCardId
      : null;

  const rawRelicIds = Array.isArray(savedLoadout.startingRelicIds)
    ? savedLoadout.startingRelicIds
    : savedLoadout.startingRelicId
      ? [savedLoadout.startingRelicId]
      : [];

  const uniqueValidRelics = [];
  for (const id of rawRelicIds) {
    const relic = RELICS[id];
    if (!relic) continue;
    if (relic.requiresTruthClear && !truthUnlocked) continue;
    if (!uniqueValidRelics.includes(id)) {
      uniqueValidRelics.push(id);
    }
  }
  const startingRelicIds = relicSlotUnlocked ? uniqueValidRelics.slice(0, maxRelicSlots) : [];
  const startingRelicId = startingRelicIds[0] || null;

  return {
    rank,
    maxRank,
    xp,
    truthUnlocked,
    bonusMaxHp,
    bonusAwakening,
    swapUnlocked,
    relicSlotUnlocked,
    maxRelicSlots,
    starterUpgradeBonus,
    replaceTargetCardId: swapConfig.replaceTarget,
    starterSwapCardId,
    startingRelicId,
    startingRelicIds,
  };
}
