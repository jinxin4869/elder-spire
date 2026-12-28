/**
 * Card catalog for Elder Spire.
 * Supports base stats and '+' upgraded overrides, plus class pools and Ultimate cards.
 */

export const CARDS = {
  // === Starter & Shared Cards ===
  strike: {
    id: 'strike',
    type: 'attack',
    rarity: 'starter',
    classPool: 'shared',
    cost: 1,
    effects: { damage: 6 },
    upgraded: { effects: { damage: 9 } },
  },
  guard: {
    id: 'guard',
    type: 'defense',
    rarity: 'starter',
    classPool: 'shared',
    cost: 1,
    effects: { block: 5 },
    upgraded: { effects: { block: 8 } },
  },
  ward: {
    id: 'ward',
    type: 'defense',
    rarity: 'starter',
    classPool: 'occultist',
    cost: 1,
    effects: { block: 4 },
    upgraded: { effects: { block: 7 } },
  },
  elder_ward: {
    id: 'elder_ward',
    type: 'defense',
    rarity: 'starter',
    classPool: 'warden',
    cost: 1,
    effects: { block: 6 },
    upgraded: { effects: { block: 9 } },
  },
  eldritch_bolt: {
    id: 'eldritch_bolt',
    type: 'attack',
    rarity: 'starter',
    classPool: 'occultist',
    cost: 1,
    effects: { damage: 7 },
    upgraded: { effects: { damage: 10 } },
  },
  crimson_rite: {
    id: 'crimson_rite',
    type: 'attack',
    rarity: 'starter',
    classPool: 'heretic',
    cost: 1,
    effects: { damage: 7 },
    upgraded: { effects: { damage: 10 } },
  },
  penance_ward: {
    id: 'penance_ward',
    type: 'defense',
    rarity: 'starter',
    classPool: 'heretic',
    cost: 1,
    effects: { block: 5 },
    upgraded: { effects: { block: 8 } },
  },
  revolver_shot: {
    id: 'revolver_shot',
    type: 'attack',
    rarity: 'starter',
    classPool: 'detective',
    cost: 1,
    effects: { damage: 6 },
    upgraded: { effects: { damage: 9 } },
  },
  trench_evade: {
    id: 'trench_evade',
    type: 'defense',
    rarity: 'starter',
    classPool: 'detective',
    cost: 1,
    effects: { block: 5 },
    upgraded: { effects: { block: 8 } },
  },

  // === Warrior Pool ===
  heavy_slash: {
    id: 'heavy_slash',
    type: 'attack',
    rarity: 'common',
    classPool: 'warrior',
    cost: 2,
    effects: { damage: 14 },
    upgraded: { effects: { damage: 19 } },
  },
  twin_strike: {
    id: 'twin_strike',
    type: 'attack',
    rarity: 'common',
    classPool: 'warrior',
    cost: 1,
    effects: { damage: 4, hits: 2 },
    upgraded: { effects: { damage: 6, hits: 2 } },
  },
  pommel_blow: {
    id: 'pommel_blow',
    type: 'attack',
    rarity: 'common',
    classPool: 'warrior',
    cost: 1,
    effects: { damage: 6, draw: 1 },
    upgraded: { effects: { damage: 8, draw: 2 } },
  },
  battle_stance: {
    id: 'battle_stance',
    type: 'skill',
    rarity: 'rare',
    classPool: 'warrior',
    cost: 1,
    effects: { strength: 2, block: 4 },
    upgraded: { effects: { strength: 3, block: 6 } },
  },
  iron_cleave: {
    id: 'iron_cleave',
    type: 'attack',
    rarity: 'rare',
    classPool: 'warrior',
    cost: 2,
    effects: { damage: 12, block: 8 },
    upgraded: { effects: { damage: 16, block: 11 } },
  },
  blood_war_cry: {
    id: 'blood_war_cry',
    type: 'skill',
    rarity: 'rare',
    classPool: 'warrior',
    cost: 1,
    effects: { strength: 2, draw: 1 },
    upgraded: { effects: { strength: 3, draw: 2 } },
  },
  furious_flurry: {
    id: 'furious_flurry',
    type: 'attack',
    rarity: 'common',
    classPool: 'warrior',
    cost: 1,
    effects: { damage: 3, hits: 3 },
    upgraded: { effects: { damage: 4, hits: 3 } },
  },

  // === Occultist (Mage) Pool ===
  miasma_curse: {
    id: 'miasma_curse',
    type: 'skill',
    rarity: 'common',
    classPool: 'occultist',
    cost: 1,
    effects: { poison: 4 },
    upgraded: { effects: { poison: 6 } },
  },
  forbidden_page: {
    id: 'forbidden_page',
    type: 'skill',
    rarity: 'common',
    classPool: 'occultist',
    cost: 1,
    effects: { draw: 2, energy: 1 },
    upgraded: { effects: { draw: 3, energy: 1 } },
  },
  void_spark: {
    id: 'void_spark',
    type: 'attack',
    rarity: 'common',
    classPool: 'occultist',
    cost: 0,
    effects: { damage: 4, weak: 1 },
    upgraded: { effects: { damage: 7, weak: 1 } },
  },
  abyssal_flame: {
    id: 'abyssal_flame',
    type: 'attack',
    rarity: 'rare',
    classPool: 'occultist',
    cost: 2,
    effects: { damage: 16, poison: 3 },
    upgraded: { effects: { damage: 21, poison: 5 } },
  },
  eldritch_surge: {
    id: 'eldritch_surge',
    type: 'skill',
    rarity: 'rare',
    classPool: 'occultist',
    cost: 1,
    effects: { strength: 3, draw: 1 },
    upgraded: { effects: { strength: 4, draw: 2 } },
  },
  miasma_surge: {
    id: 'miasma_surge',
    type: 'skill',
    rarity: 'rare',
    classPool: 'occultist',
    cost: 1,
    exhaust: true,
    effects: { poisonMultiplier: 2 },
    upgraded: { effects: { poisonMultiplier: 3 } },
  },
  forbidden_chant: {
    id: 'forbidden_chant',
    type: 'skill',
    rarity: 'common',
    classPool: 'occultist',
    cost: 0,
    effects: { draw: 1, poison: 2 },
    upgraded: { effects: { draw: 1, poison: 4 } },
  },

  // === Warden (Guardian) Pool ===
  shield_bash: {
    id: 'shield_bash',
    type: 'attack',
    rarity: 'common',
    classPool: 'warden',
    cost: 1,
    effects: { damageFromBlock: true, damage: 2 },
    upgraded: { cost: 0, effects: { damageFromBlock: true, damage: 4 } },
  },
  iron_resolve: {
    id: 'iron_resolve',
    type: 'defense',
    rarity: 'common',
    classPool: 'warden',
    cost: 1,
    effects: { block: 7, draw: 1 },
    upgraded: { effects: { block: 10, draw: 1 } },
  },
  fortress_seal: {
    id: 'fortress_seal',
    type: 'defense',
    rarity: 'common',
    classPool: 'warden',
    cost: 2,
    effects: { block: 15 },
    upgraded: { effects: { block: 20 } },
  },
  elder_sign: {
    id: 'elder_sign',
    type: 'defense',
    rarity: 'rare',
    classPool: 'warden',
    cost: 1,
    effects: { block: 9, weak: 2 },
    upgraded: { effects: { block: 13, weak: 2 } },
  },
  bastion_counter: {
    id: 'bastion_counter',
    type: 'attack',
    rarity: 'rare',
    classPool: 'warden',
    cost: 2,
    effects: { block: 10, damageFromBlock: true },
    upgraded: { effects: { block: 14, damageFromBlock: true } },
  },
  enduring_ward: {
    id: 'enduring_ward',
    type: 'defense',
    rarity: 'rare',
    classPool: 'warden',
    cost: 1,
    effects: { block: 8, retainBlockHalf: true },
    upgraded: { effects: { block: 12, retainBlockHalf: true } },
  },
  sigil_hammer: {
    id: 'sigil_hammer',
    type: 'attack',
    rarity: 'common',
    classPool: 'warden',
    cost: 1,
    effects: { damage: 5, block: 5, weak: 1 },
    upgraded: { effects: { damage: 7, block: 7, weak: 2 } },
  },

  // === Heretic Priest Pool (SAN-sacrifice & Madness specialist) ===
  blood_offering: {
    id: 'blood_offering',
    type: 'attack',
    rarity: 'common',
    classPool: 'heretic',
    cost: 1,
    effects: { damage: 13, sanCost: 8 },
    upgraded: { effects: { damage: 18, sanCost: 8 } },
  },
  abyssal_prayer: {
    id: 'abyssal_prayer',
    type: 'skill',
    rarity: 'common',
    classPool: 'heretic',
    cost: 1,
    effects: { block: 6, awakening: 15, sanCost: 6 },
    upgraded: { effects: { block: 9, awakening: 22, sanCost: 6 } },
  },
  sanity_siphon: {
    id: 'sanity_siphon',
    type: 'attack',
    rarity: 'common',
    classPool: 'heretic',
    cost: 1,
    effects: { damage: 6, heal: 3 },
    upgraded: { effects: { damage: 9, heal: 5 } },
  },
  zealot_frenzy: {
    id: 'zealot_frenzy',
    type: 'skill',
    rarity: 'rare',
    classPool: 'heretic',
    cost: 1,
    effects: { strength: 3, sanCost: 10 },
    upgraded: { effects: { strength: 4, draw: 1, sanCost: 10 } },
  },
  ecstasy_burst: {
    id: 'ecstasy_burst',
    type: 'attack',
    rarity: 'rare',
    classPool: 'heretic',
    cost: 2,
    effects: { damage: 10, hits: 2, sanCost: 12 },
    upgraded: { effects: { damage: 14, hits: 2, sanCost: 12 } },
  },
  absolution_vow: {
    id: 'absolution_vow',
    type: 'defense',
    rarity: 'rare',
    classPool: 'heretic',
    cost: 1,
    exhaust: true,
    effects: { block: 10, heal: 6, sanRestore: 15 },
    upgraded: { effects: { block: 14, heal: 9, sanRestore: 22 } },
  },

  // === Private Detective Pool (Draw, Weak & 0-cost combo specialist) ===
  quick_clue: {
    id: 'quick_clue',
    type: 'skill',
    rarity: 'common',
    classPool: 'detective',
    cost: 0,
    effects: { draw: 1, block: 3 },
    upgraded: { effects: { draw: 2, block: 4 } },
  },
  expose_weakness: {
    id: 'expose_weakness',
    type: 'attack',
    rarity: 'common',
    classPool: 'detective',
    cost: 1,
    effects: { damage: 5, weak: 2 },
    upgraded: { effects: { damage: 8, weak: 3 } },
  },
  flash_deduction: {
    id: 'flash_deduction',
    type: 'attack',
    rarity: 'common',
    classPool: 'detective',
    cost: 0,
    effects: { damage: 4, draw: 1 },
    upgraded: { effects: { damage: 7, draw: 1 } },
  },
  stakeout_plan: {
    id: 'stakeout_plan',
    type: 'defense',
    rarity: 'common',
    classPool: 'detective',
    cost: 1,
    effects: { block: 6, draw: 2 },
    upgraded: { effects: { block: 9, draw: 2 } },
  },
  silver_barrage: {
    id: 'silver_barrage',
    type: 'attack',
    rarity: 'rare',
    classPool: 'detective',
    cost: 2,
    effects: { damage: 5, hits: 3, weak: 1 },
    upgraded: { effects: { damage: 7, hits: 3, weak: 2 } },
  },
  case_breakthrough: {
    id: 'case_breakthrough',
    type: 'skill',
    rarity: 'rare',
    classPool: 'detective',
    cost: 1,
    exhaust: true,
    effects: { energy: 2, draw: 2 },
    upgraded: { cost: 0, effects: { energy: 2, draw: 2 } },
  },

  // === Shared Draft Pool ===
  focus_breath: {
    id: 'focus_breath',
    type: 'skill',
    rarity: 'common',
    classPool: 'shared',
    cost: 0,
    effects: { draw: 1, block: 3 },
    upgraded: { effects: { draw: 2, block: 5 } },
  },
  silver_dagger: {
    id: 'silver_dagger',
    type: 'attack',
    rarity: 'common',
    classPool: 'shared',
    cost: 0,
    effects: { damage: 5 },
    upgraded: { effects: { damage: 8 } },
  },
  sanity_tonic: {
    id: 'sanity_tonic',
    type: 'skill',
    rarity: 'rare',
    classPool: 'shared',
    cost: 1,
    exhaust: true,
    effects: { heal: 8, block: 5 },
    upgraded: { effects: { heal: 12, block: 7 } },
  },
  lunar_ritual: {
    id: 'lunar_ritual',
    type: 'skill',
    rarity: 'common',
    classPool: 'shared',
    cost: 1,
    effects: { energy: 2, draw: 1 },
    upgraded: { cost: 0, effects: { energy: 2, draw: 1 } },
  },
  curse_bind: {
    id: 'curse_bind',
    type: 'attack',
    rarity: 'common',
    classPool: 'shared',
    cost: 1,
    effects: { damage: 7, weak: 2 },
    upgraded: { effects: { damage: 10, weak: 3 } },
  },
  eldritch_pact: {
    id: 'eldritch_pact',
    type: 'attack',
    rarity: 'rare',
    classPool: 'shared',
    cost: 1,
    effects: { damage: 15, sanCost: 12 },
    upgraded: { effects: { damage: 21, sanCost: 12 } },
  },
  forbidden_vision: {
    id: 'forbidden_vision',
    type: 'skill',
    rarity: 'common',
    classPool: 'shared',
    cost: 0,
    effects: { draw: 2, energy: 1, sanCost: 10 },
    upgraded: { effects: { draw: 3, energy: 1, sanCost: 10 } },
  },
  madness_channel: {
    id: 'madness_channel',
    type: 'skill',
    rarity: 'rare',
    classPool: 'shared',
    cost: 1,
    effects: { awakening: 35, strength: 1, sanCost: 15 },
    upgraded: { effects: { awakening: 50, strength: 2, sanCost: 15 } },
  },

  // === Class Ultimate Cards (Granted at 100% Awakening Gauge) ===
  ult_eldritch_cleave: {
    id: 'ult_eldritch_cleave',
    type: 'ultimate',
    rarity: 'ultimate',
    classPool: 'warrior',
    cost: 0,
    exhaust: true,
    effects: { damage: 20, block: 10, strength: 1 },
  },
  ult_starfall_rite: {
    id: 'ult_starfall_rite',
    type: 'ultimate',
    rarity: 'ultimate',
    classPool: 'occultist',
    cost: 0,
    exhaust: true,
    effects: { damage: 24, poison: 4, weak: 2 },
  },
  ult_elder_aegis: {
    id: 'ult_elder_aegis',
    type: 'ultimate',
    rarity: 'ultimate',
    classPool: 'warden',
    cost: 0,
    exhaust: true,
    effects: { block: 18, damageFromBlock: true },
  },
  ult_abyssal_choir: {
    id: 'ult_abyssal_choir',
    type: 'ultimate',
    rarity: 'ultimate',
    classPool: 'heretic',
    cost: 0,
    exhaust: true,
    effects: { damage: 26, heal: 8, sanRestore: 15 },
  },
  ult_grand_deduction: {
    id: 'ult_grand_deduction',
    type: 'ultimate',
    rarity: 'ultimate',
    classPool: 'detective',
    cost: 0,
    exhaust: true,
    effects: { damage: 18, weak: 3, draw: 2, energy: 1 },
  },
};

const FUSION_COST_GUARD_IDS = new Set([
  'forbidden_page',
  'lunar_ritual',
  'forbidden_vision',
  'case_breakthrough',
]);

export const FUSION_ALT_BLOCK_BONUS = 4;

/**
 * Resolves effective cost and effects for a card instance (base, '+' upgraded, and '★' fused).
 */
export function resolveCard(cardInstance) {
  const def = CARDS[cardInstance.cardId];
  if (!def) {
    throw new Error(`Unknown cardId: ${cardInstance.cardId}`);
  }
  const isUpgraded = Boolean(cardInstance.upgraded && def.upgraded);
  const isFused = Boolean(cardInstance.fused);

  const preFusionCost =
    isUpgraded && def.upgraded.cost !== undefined ? def.upgraded.cost : def.cost;
  const baseEffects = isUpgraded
    ? { ...def.effects, ...def.upgraded.effects }
    : { ...def.effects };

  let finalCost = preFusionCost;
  const finalEffects = { ...baseEffects };
  let fusionBonusKind = null;

  if (isFused) {
    if (preFusionCost > 0 && !FUSION_COST_GUARD_IDS.has(def.id)) {
      finalCost = Math.max(0, preFusionCost - 1);
      fusionBonusKind = 'cost';
    } else {
      finalEffects.block = (finalEffects.block || 0) + FUSION_ALT_BLOCK_BONUS;
      fusionBonusKind = 'block';
    }
  }

  return {
    ...def,
    uid: cardInstance.uid,
    cardId: def.id,
    upgraded: isUpgraded,
    fused: isFused,
    fusionBonusKind,
    costReduced: finalCost < def.cost,
    cost: finalCost,
    effects: finalEffects,
  };
}

/**
 * Returns draftable card IDs for a given class (class-specific + shared non-starter cards).
 */
export function getDraftPoolForClass(classId) {
  return Object.values(CARDS)
    .filter(
      (card) =>
        card.rarity !== 'starter' &&
        card.rarity !== 'ultimate' &&
        (card.classPool === classId || card.classPool === 'shared')
    )
    .map((card) => card.id);
}
