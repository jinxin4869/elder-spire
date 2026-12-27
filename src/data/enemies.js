/**
 * Cthulhu Mythos enemies across all 3 stages of Elder Spire.
 * Stage 1: Gentle intro; Stage 2: Tactical defenses & buffs; Stage 3: High pressure & multi-hits.
 */

export const ENEMIES = {
  // === Stage 1: Drowned Crypt (1F - 5F) ===
  deep_one: {
    id: 'deep_one',
    sprite: 'deep_one',
    stage: 1,
    isBoss: false,
    maxHp: 26,
    pattern: [
      { kind: 'attack', damage: 6 },
      { kind: 'defend_attack', block: 5, damage: 4 },
      { kind: 'attack', damage: 7 },
    ],
  },
  cultist: {
    id: 'cultist',
    sprite: 'cultist',
    stage: 1,
    isBoss: false,
    maxHp: 24,
    pattern: [
      { kind: 'buff', strength: 1, block: 3 },
      { kind: 'attack', damage: 5 },
      { kind: 'attack', damage: 6 },
    ],
  },
  mi_go: {
    id: 'mi_go',
    sprite: 'mi_go',
    stage: 1,
    isBoss: false,
    maxHp: 28,
    pattern: [
      { kind: 'attack', damage: 4, hits: 2 },
      { kind: 'defend', block: 7 },
      { kind: 'attack', damage: 7 },
    ],
  },
  dagon_acolyte: {
    id: 'dagon_acolyte',
    sprite: 'dagon_acolyte',
    stage: 1,
    isBoss: true,
    maxHp: 54,
    pattern: [
      { kind: 'attack', damage: 8 },
      { kind: 'buff', block: 8, strength: 1 },
      { kind: 'attack', damage: 5, hits: 2 },
      { kind: 'defend_attack', block: 6, damage: 7 },
    ],
  },

  // === Stage 2: Forbidden Archive (6F - 10F) ===
  nightgaunt: {
    id: 'nightgaunt',
    sprite: 'nightgaunt',
    stage: 2,
    isBoss: false,
    maxHp: 42,
    pattern: [
      { kind: 'attack', damage: 9 },
      { kind: 'debuff', weak: 2, block: 7 },
      { kind: 'attack', damage: 5, hits: 2 },
    ],
  },
  shoggoth: {
    id: 'shoggoth',
    sprite: 'shoggoth',
    stage: 2,
    isBoss: false,
    maxHp: 48,
    pattern: [
      { kind: 'attack', damage: 11 },
      { kind: 'defend', block: 11 },
      { kind: 'attack_poison', damage: 7, poison: 2 },
    ],
  },
  star_vampire: {
    id: 'star_vampire',
    sprite: 'star_vampire',
    stage: 2,
    isBoss: false,
    maxHp: 45,
    pattern: [
      { kind: 'drain', damage: 8, heal: 5 },
      { kind: 'buff', block: 8, strength: 2 },
      { kind: 'attack', damage: 11 },
    ],
  },
  formless_spawn: {
    id: 'formless_spawn',
    sprite: 'formless_spawn',
    stage: 2,
    isBoss: true,
    maxHp: 88,
    pattern: [
      { kind: 'attack', damage: 7, hits: 2 },
      { kind: 'buff', block: 12, strength: 2 },
      { kind: 'attack_debuff', damage: 13, weak: 1 },
      { kind: 'attack_poison', damage: 9, poison: 2 },
    ],
  },

  // === Stage 3: R'lyeh Abyss (11F - 15F) ===
  hound_of_tindalos: {
    id: 'hound_of_tindalos',
    sprite: 'hound_of_tindalos',
    stage: 3,
    isBoss: false,
    maxHp: 60,
    pattern: [
      { kind: 'attack', damage: 8, hits: 2 },
      { kind: 'buff', strength: 2, block: 8 },
      { kind: 'attack_debuff', damage: 14, weak: 2 },
    ],
  },
  star_spawn: {
    id: 'star_spawn',
    sprite: 'star_spawn',
    stage: 3,
    isBoss: false,
    maxHp: 68,
    pattern: [
      { kind: 'attack', damage: 14 },
      { kind: 'defend', block: 14 },
      { kind: 'attack_poison', damage: 10, poison: 3 },
    ],
  },
  elder_thing: {
    id: 'elder_thing',
    sprite: 'elder_thing',
    stage: 3,
    isBoss: false,
    maxHp: 64,
    pattern: [
      { kind: 'attack_debuff', damage: 12, weak: 2 },
      { kind: 'buff', block: 12, strength: 2 },
      { kind: 'attack', damage: 8, hits: 2 },
    ],
  },
  avatar_of_cthulhu: {
    id: 'avatar_of_cthulhu',
    sprite: 'avatar_of_cthulhu',
    stage: 3,
    isBoss: true,
    maxHp: 136,
    pattern: [
      { kind: 'buff', strength: 2, block: 12 },
      { kind: 'attack', damage: 9, hits: 2 },
      { kind: 'attack_debuff', damage: 17, weak: 2 },
      { kind: 'attack_poison', damage: 11, poison: 3 },
    ],
  },

  // === Scenario: At the Mountains of Madness & The Dunwich Horror ===
  giant_penguin: {
    id: 'giant_penguin',
    sprite: 'giant_penguin',
    stage: 1,
    isBoss: false,
    maxHp: 28,
    pattern: [
      { kind: 'attack', damage: 6 },
      { kind: 'defend_attack', block: 6, damage: 4 },
      { kind: 'attack', damage: 8 },
    ],
  },
  whateley_acolyte: {
    id: 'whateley_acolyte',
    sprite: 'whateley_acolyte',
    stage: 1,
    isBoss: false,
    maxHp: 26,
    pattern: [
      { kind: 'buff', strength: 1, block: 4 },
      { kind: 'attack_debuff', damage: 5, weak: 1 },
      { kind: 'attack', damage: 7 },
    ],
  },
  shoggoth_lord: {
    id: 'shoggoth_lord',
    sprite: 'shoggoth_lord',
    stage: 3,
    isBoss: true,
    maxHp: 140,
    pattern: [
      { kind: 'defend_attack', block: 14, damage: 10 },
      { kind: 'attack_poison', damage: 12, poison: 3 },
      { kind: 'buff', strength: 2, block: 14 },
      { kind: 'attack', damage: 9, hits: 2 },
    ],
  },
  dunwich_horror: {
    id: 'dunwich_horror',
    sprite: 'dunwich_horror',
    stage: 3,
    isBoss: true,
    maxHp: 138,
    pattern: [
      { kind: 'debuff', weak: 2, block: 16 },
      { kind: 'attack', damage: 18 },
      { kind: 'buff', strength: 2, block: 12 },
      { kind: 'attack_debuff', damage: 11, hits: 2, weak: 1 },
    ],
  },

  // === Scenario: The Haunter of the Dark & Dream-Quest of Unknown Kadath ===
  starry_acolyte: {
    id: 'starry_acolyte',
    sprite: 'starry_acolyte',
    stage: 1,
    isBoss: false,
    maxHp: 27,
    pattern: [
      { kind: 'buff', strength: 1, block: 4 },
      { kind: 'attack_poison', damage: 5, poison: 1 },
      { kind: 'attack', damage: 7 },
    ],
  },
  moon_beast: {
    id: 'moon_beast',
    sprite: 'moon_beast',
    stage: 1,
    isBoss: false,
    maxHp: 30,
    pattern: [
      { kind: 'defend_attack', block: 6, damage: 5 },
      { kind: 'attack', damage: 8 },
      { kind: 'attack_debuff', damage: 6, weak: 1 },
    ],
  },
  haunter_of_the_dark: {
    id: 'haunter_of_the_dark',
    sprite: 'haunter_of_the_dark',
    stage: 3,
    isBoss: true,
    maxHp: 142,
    pattern: [
      { kind: 'attack_debuff', damage: 14, weak: 2 },
      { kind: 'attack', damage: 10, hits: 2 },
      { kind: 'buff', strength: 2, block: 14 },
      { kind: 'attack_poison', damage: 12, poison: 3 },
    ],
  },
  nyarlathotep_chaos: {
    id: 'nyarlathotep_chaos',
    sprite: 'nyarlathotep_chaos',
    stage: 3,
    isBoss: true,
    maxHp: 148,
    pattern: [
      { kind: 'buff', strength: 2, block: 16 },
      { kind: 'attack', damage: 10, hits: 2 },
      { kind: 'attack_poison', damage: 13, poison: 3 },
      { kind: 'attack_debuff', damage: 17, weak: 2 },
    ],
  },

  // === Scenario-Specific 5F / 10F Mid-Bosses (Zero Boss Duplication) ===
  elder_scientist: {
    id: 'elder_scientist',
    sprite: 'elder_scientist',
    stage: 1,
    isBoss: true,
    maxHp: 56,
    pattern: [
      { kind: 'defend_attack', block: 7, damage: 6 },
      { kind: 'attack', damage: 9 },
      { kind: 'buff', block: 8, strength: 1 },
      { kind: 'attack_debuff', damage: 8, weak: 1 },
    ],
  },
  mi_go_warden: {
    id: 'mi_go_warden',
    sprite: 'mi_go_warden',
    stage: 2,
    isBoss: true,
    maxHp: 90,
    pattern: [
      { kind: 'attack', damage: 6, hits: 2 },
      { kind: 'defend', block: 14 },
      { kind: 'attack_poison', damage: 10, poison: 2 },
      { kind: 'buff', strength: 2, block: 10 },
    ],
  },
  wilbur_whateley: {
    id: 'wilbur_whateley',
    sprite: 'wilbur_whateley',
    stage: 1,
    isBoss: true,
    maxHp: 58,
    pattern: [
      { kind: 'attack', damage: 5, hits: 2 },
      { kind: 'buff', strength: 1, block: 7 },
      { kind: 'attack_debuff', damage: 8, weak: 1 },
      { kind: 'drain', damage: 7, heal: 4 },
    ],
  },
  whateley_patriarch: {
    id: 'whateley_patriarch',
    sprite: 'whateley_patriarch',
    stage: 2,
    isBoss: true,
    maxHp: 92,
    pattern: [
      { kind: 'debuff', weak: 2, block: 12 },
      { kind: 'attack', damage: 13 },
      { kind: 'buff', strength: 2, block: 10 },
      { kind: 'attack_poison', damage: 9, poison: 2 },
    ],
  },
  starry_priest: {
    id: 'starry_priest',
    sprite: 'starry_priest',
    stage: 1,
    isBoss: true,
    maxHp: 60,
    pattern: [
      { kind: 'buff', strength: 1, block: 8 },
      { kind: 'attack_poison', damage: 7, poison: 2 },
      { kind: 'attack', damage: 9 },
      { kind: 'defend_attack', block: 7, damage: 7 },
    ],
  },
  shadow_stalker: {
    id: 'shadow_stalker',
    sprite: 'shadow_stalker',
    stage: 2,
    isBoss: true,
    maxHp: 94,
    pattern: [
      { kind: 'attack', damage: 7, hits: 2 },
      { kind: 'attack_debuff', damage: 12, weak: 2 },
      { kind: 'buff', strength: 2, block: 11 },
      { kind: 'drain', damage: 10, heal: 6 },
    ],
  },
  zoog_chieftain: {
    id: 'zoog_chieftain',
    sprite: 'zoog_chieftain',
    stage: 1,
    isBoss: true,
    maxHp: 58,
    pattern: [
      { kind: 'attack', damage: 4, hits: 2 },
      { kind: 'attack_poison', damage: 6, poison: 2 },
      { kind: 'defend_attack', block: 8, damage: 6 },
      { kind: 'buff', strength: 1, block: 7 },
    ],
  },
  moon_beast_captain: {
    id: 'moon_beast_captain',
    sprite: 'moon_beast_captain',
    stage: 2,
    isBoss: true,
    maxHp: 96,
    pattern: [
      { kind: 'defend_attack', block: 12, damage: 9 },
      { kind: 'attack', damage: 8, hits: 2 },
      { kind: 'buff', strength: 2, block: 12 },
      { kind: 'attack_debuff', damage: 13, weak: 2 },
    ],
  },
};
