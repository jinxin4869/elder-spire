/**
 * Unlockable investigator titles and achievement predicates.
 */

export const TITLES = [
  {
    id: 'abyss_witness',
    icon: 'wave',
    check: (stats) => (stats.bestFloor || 0) >= 5,
  },
  {
    id: 'archive_scholar',
    icon: 'scroll',
    check: (stats) => (stats.bestFloor || 0) >= 10,
  },
  {
    id: 'elder_banisher',
    icon: 'crown',
    check: (stats) => (stats.totalClears || 0) >= 1,
  },
  {
    id: 'three_faces',
    icon: 'mask',
    check: (stats) =>
      (stats.classClears?.warrior || 0) >= 1 &&
      (stats.classClears?.occultist || 0) >= 1 &&
      (stats.classClears?.warden || 0) >= 1,
  },
  {
    id: 'iron_bastion',
    icon: 'shield',
    check: (stats) => (stats.maxBlockEver || 0) >= 30,
  },
  {
    id: 'awakened_herald',
    icon: 'lightning',
    check: (stats) => (stats.totalUltimates || 0) >= 5,
  },
  {
    id: 'rune_collector',
    icon: 'book',
    check: (stats) => (stats.discoveredCards?.length || 0) >= 15,
  },
];
