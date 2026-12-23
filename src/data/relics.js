/**
 * Cthulhu Mythos passive relics acquired from Stage Bosses (5F / 10F).
 */

export const RELICS = {
  elder_pendant: {
    id: 'elder_pendant',
    icon: '⭐',
    startBlock: 5,
  },
  silver_key: {
    id: 'silver_key',
    icon: '🗝️',
    startDraw: 1,
  },
  shining_trapezohedron: {
    id: 'shining_trapezohedron',
    icon: '💎',
    startAwakening: 20,
  },
  innsmouth_tiara: {
    id: 'innsmouth_tiara',
    icon: '👑',
    startStrength: 1,
  },
  miskatonic_lantern: {
    id: 'miskatonic_lantern',
    icon: '🏮',
    victoryHeal: 4,
    victorySanity: 8,
  },
};

export const RELIC_IDS = Object.keys(RELICS);
