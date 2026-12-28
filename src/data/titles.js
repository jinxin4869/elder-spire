/**
 * Unlockable investigator titles and achievement predicates.
 */

import { SCENARIO_LIST } from './scenarios.js';

function countTotalScenarioEndings(stats) {
  const map = stats?.scenarioEndings;
  if (map && typeof map === 'object') {
    return Object.values(map).reduce(
      (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
      0
    );
  }
  return Array.isArray(stats?.unlockedEndings) ? stats.unlockedEndings.length : 0;
}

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
  {
    id: 'madness_seeker',
    icon: 'eye',
    check: (stats) => (stats.unlockedEndings || []).includes('madness_ascension'),
  },
  {
    id: 'mythos_voyager',
    icon: 'stars',
    check: (stats) =>
      SCENARIO_LIST.every((sc) => (stats.scenarioEndings?.[sc.id]?.length || 0) >= 1),
  },
  {
    id: 'chronicle_keeper',
    icon: 'scroll',
    check: (stats) => countTotalScenarioEndings(stats) >= 10,
  },
  {
    id: 'master_archivist',
    icon: 'book',
    check: (stats) => (stats.discoveredCards?.length || 0) >= 25,
  },
  {
    id: 'veteran_investigator',
    icon: 'crown',
    check: (stats) => (stats.totalClears || 0) >= 5,
  },
  {
    id: 'heretic_martyr',
    icon: 'flame',
    check: (stats) => (stats.classClears?.heretic || 0) >= 1,
  },
  {
    id: 'master_detective',
    icon: 'eye',
    check: (stats) => (stats.classClears?.detective || 0) >= 1,
  },
];
