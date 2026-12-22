import { describe, expect, it } from 'vitest';
import {
  createRunStats,
  getDamageBreakdown,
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
});
