import { CARDS } from '../data/cards.js';

export const COMPENDIUM_FILTERS = [
  'all',
  'warrior',
  'occultist',
  'warden',
  'heretic',
  'detective',
  'shared',
  'ultimate',
];

export function buildCompendiumEntries(lifetimeStats, filter = 'all') {
  const discoveredSet = new Set(lifetimeStats?.discoveredCards || []);
  const byCard = lifetimeStats?.lifetimeByCard || {};

  return Object.values(CARDS)
    .filter((card) => {
      if (filter === 'all') return true;
      if (filter === 'ultimate') return card.type === 'ultimate';
      return card.classPool === filter && card.type !== 'ultimate';
    })
    .map((card) => {
      const usage = byCard[card.id] || { plays: 0, damageDealt: 0, blockGained: 0 };
      const discovered = discoveredSet.has(card.id) || usage.plays > 0;
      return {
        card,
        discovered,
        hasUpgrade: Boolean(card.upgraded),
        plays: usage.plays || 0,
        damageDealt: usage.damageDealt || 0,
        blockGained: usage.blockGained || 0,
      };
    });
}

export function getCompendiumProgress(lifetimeStats) {
  const all = buildCompendiumEntries(lifetimeStats, 'all');
  const discovered = all.filter((entry) => entry.discovered).length;
  const total = all.length;
  return {
    discovered,
    total,
    percent: total > 0 ? Math.round((discovered / total) * 100) : 0,
  };
}
