/**
 * Unlockable investigator titles and achievement predicates.
 */

export const TITLES = [
  {
    id: 'abyss_witness',
    icon: '🌊',
    check: (stats) => (stats.bestFloor || 0) >= 5,
  },
  {
    id: 'archive_scholar',
    icon: '📜',
    check: (stats) => (stats.bestFloor || 0) >= 10,
  },
  {
    id: 'elder_banisher',
    icon: '👑',
    check: (stats) => (stats.totalClears || 0) >= 1,
  },
  {
    id: 'three_faces',
    icon: '🎭',
    check: (stats) =>
      (stats.classClears?.warrior || 0) >= 1 &&
      (stats.classClears?.occultist || 0) >= 1 &&
      (stats.classClears?.warden || 0) >= 1,
  },
  {
    id: 'iron_bastion',
    icon: '🛡️',
    check: (stats) => (stats.maxBlockEver || 0) >= 30,
  },
  {
    id: 'awakened_herald',
    icon: '⚡',
    check: (stats) => (stats.totalUltimates || 0) >= 5,
  },
  {
    id: 'rune_collector',
    icon: '📖',
    check: (stats) => (stats.discoveredCards?.length || 0) >= 15,
  },
];
