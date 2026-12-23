import { TITLES } from '../data/titles.js';
import { saveLifetimeStats } from './stats.js';

export function evaluateUnlockedTitles(lifetimeStats) {
  const prev = new Set(lifetimeStats?.unlockedTitles || []);
  const newlyUnlocked = [];

  for (const title of TITLES) {
    if (!prev.has(title.id) && title.check(lifetimeStats || {})) {
      prev.add(title.id);
      newlyUnlocked.push(title.id);
    }
  }

  return {
    unlockedTitles: [...prev],
    newlyUnlocked,
  };
}

export function applyTitleEvaluation(lifetimeStats, storage) {
  const { unlockedTitles, newlyUnlocked } = evaluateUnlockedTitles(lifetimeStats);
  if (newlyUnlocked.length === 0) {
    return { stats: lifetimeStats, newlyUnlocked: [] };
  }

  const next = saveLifetimeStats(
    {
      ...lifetimeStats,
      unlockedTitles,
      equippedTitle: lifetimeStats.equippedTitle || newlyUnlocked[0],
    },
    storage
  );

  return { stats: next, newlyUnlocked };
}

export function equipTitle(lifetimeStats, titleId, storage) {
  const unlocked = lifetimeStats?.unlockedTitles || [];
  if (titleId !== null && !unlocked.includes(titleId)) {
    return lifetimeStats;
  }
  return saveLifetimeStats(
    {
      ...lifetimeStats,
      equippedTitle: titleId,
    },
    storage
  );
}
