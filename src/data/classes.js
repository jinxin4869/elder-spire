/**
 * Playable investigator classes for Elder Spire.
 * Each class defines starting stats, starter deck, sprite key,
 * and its signature Ultimate card granted when the Awakening Gauge reaches 100%.
 */

export const CLASSES = {
  warrior: {
    id: 'warrior',
    sprite: 'warrior',
    accent: '#e8a848',
    maxHp: 56,
    baseEnergy: 3,
    handSize: 5,
    ratings: { attack: 4, defense: 4, magic: 2 },
    ultimateCardId: 'ult_eldritch_cleave',
    starterDeck: [
      'strike',
      'strike',
      'strike',
      'strike',
      'guard',
      'guard',
      'guard',
      'guard',
      'heavy_slash',
      'focus_breath',
    ],
  },
  occultist: {
    id: 'occultist',
    sprite: 'occultist',
    accent: '#b47bff',
    maxHp: 44,
    baseEnergy: 3,
    handSize: 5,
    ratings: { attack: 5, defense: 2, magic: 5 },
    ultimateCardId: 'ult_starfall_rite',
    starterDeck: [
      'eldritch_bolt',
      'eldritch_bolt',
      'eldritch_bolt',
      'eldritch_bolt',
      'ward',
      'ward',
      'ward',
      'miasma_curse',
      'forbidden_page',
      'void_spark',
    ],
  },
  warden: {
    id: 'warden',
    sprite: 'warden',
    accent: '#4cd6b5',
    maxHp: 64,
    baseEnergy: 3,
    handSize: 5,
    ratings: { attack: 2, defense: 5, magic: 3 },
    ultimateCardId: 'ult_elder_aegis',
    starterDeck: [
      'strike',
      'strike',
      'strike',
      'elder_ward',
      'elder_ward',
      'elder_ward',
      'elder_ward',
      'elder_ward',
      'shield_bash',
      'iron_resolve',
    ],
  },
};

export const CLASS_LIST = [CLASSES.warrior, CLASSES.occultist, CLASSES.warden];
