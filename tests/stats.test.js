import { describe, expect, it } from 'vitest';
import {
  commitRunToLifetime,
  createRunStats,
  getDamageBreakdown,
  loadLifetimeStats,
  recordCardPlay,
} from '../src/engine/stats.js';

describe('stats & damage source tracker', () => {
  it('tracks damage sources per card and sorts breakdown descending', () => {
    let stats = createRunStats();
    stats = recordCardPlay(stats, 'strike', { damageDealt: 6 });
    stats = recordCardPlay(stats, 'heavy_slash', { damageDealt: 14 });
    stats = recordCardPlay(stats, 'strike', { damageDealt: 6 });
    stats = recordCardPlay(stats, 'guard', { blockGained: 5 });

    expect(stats.totalDamageDealt).toBe(26);
    expect(stats.totalBlockGained).toBe(5);
    expect(stats.cardsPlayed).toBe(4);

    const breakdown = getDamageBreakdown(stats);
    expect(breakdown).toHaveLength(2);
    expect(breakdown[0].cardId).toBe('heavy_slash');
    expect(breakdown[0].damageDealt).toBe(14);
    expect(breakdown[1].cardId).toBe('strike');
    expect(breakdown[1].damageDealt).toBe(12);
    expect(breakdown[1].plays).toBe(2);
  });

  it('accumulates lifetime runs, class clears, discovered cards, and caps recentRuns at 10', () => {
    for (let i = 1; i <= 12; i += 1) {
      commitRunToLifetime({
        playerName: `Player${i}`,
        classId: i % 2 === 0 ? 'warrior' : 'occultist',
        victory: i === 12,
        floorReached: i,
        totalDamageDealt: i * 10,
        topCardId: 'strike',
        deckCardIds: ['strike', 'guard'],
      });
    }

    const saved = loadLifetimeStats();
    expect(saved.totalRuns).toBe(12);
    expect(saved.totalClears).toBe(1);
    expect(saved.bestFloor).toBe(12);
    expect(saved.classClears.warrior).toBe(1);
    expect(saved.classClears.occultist).toBe(0);
    expect(saved.discoveredCards).toEqual(['strike', 'guard']);
    expect(saved.recentRuns).toHaveLength(10);
    expect(saved.recentRuns[0].playerName).toBe('Player12');
  });
});
