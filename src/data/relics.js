/**
 * Cthulhu Mythos passive relics acquired from Stage Bosses (5F / 10F) or My Page loadout.
 * Relics with `scenarioId` drop with priority in their home scenario.
 */

export const RELICS = {
  elder_pendant: {
    id: 'elder_pendant',
    icon: 'star',
    startBlock: 5,
  },
  silver_key: {
    id: 'silver_key',
    icon: 'key',
    startDraw: 1,
  },
  shining_trapezohedron: {
    id: 'shining_trapezohedron',
    icon: 'gem',
    startAwakening: 20,
  },
  innsmouth_tiara: {
    id: 'innsmouth_tiara',
    icon: 'crown',
    startStrength: 1,
  },
  miskatonic_lantern: {
    id: 'miskatonic_lantern',
    icon: 'lantern',
    victoryHeal: 4,
    victorySanity: 8,
  },
  // === Scenario-Specific Lovecraft Relics ===
  elder_star_crystal: {
    id: 'elder_star_crystal',
    scenarioId: 'mountains_of_madness',
    icon: 'stars',
    startBlock: 4,
    startEnemyWeak: 1,
  },
  armitage_powder: {
    id: 'armitage_powder',
    scenarioId: 'dunwich_horror',
    icon: 'potion',
    startEnergy: 1,
  },
  federal_hill_lamp: {
    id: 'federal_hill_lamp',
    scenarioId: 'haunter_of_the_dark',
    icon: 'flame',
    lowSanTurnBlock: 4,
    victorySanity: 5,
  },
  ulthar_cat_bell: {
    id: 'ulthar_cat_bell',
    scenarioId: 'dream_quest_kadath',
    icon: 'moon',
    zeroCostPlayBlock: 2,
  },
  // === Depth Lv5 Truth Reward Relic (Unlocked on any Lv5 clear) ===
  necronomicon_codex: {
    id: 'necronomicon_codex',
    requiresTruthClear: true,
    icon: 'book',
    startEnergy: 1,
    startAwakening: 15,
    startSanLoss: 5,
  },
};

export const RELIC_IDS = Object.keys(RELICS);
