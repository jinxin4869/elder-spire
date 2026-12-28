import { describe, expect, it } from 'vitest';
import {
  commitRunToLifetime,
  createRunStats,
  exportLifetimeStatsCode,
  getClassWinRate,
  getDamageBreakdown,
  getLifetimeDamageRanking,
  importLifetimeStatsCode,
  loadLifetimeStats,
  recordCardPlay,
} from '../src/engine/stats.js';

describe('stats & damage source tracker', () => {
  it('tracks damage sources per card and sorts breakdown descending', () => {
    let stats = createRunStats();
    stats = recordCardPlay(stats, 'strike', { damageDealt: 6 });
    stats = recordCardPlay(stats, 'heavy_slash', { damageDealt: 14 });
    stats = recordCardPlay(stats, 'strike', { damageDealt: 6 });
    stats = recordCardPlay(stats, 'guard', { blockGained: 5, currentBlock: 5 });

    expect(stats.totalDamageDealt).toBe(26);
    expect(stats.totalBlockGained).toBe(5);
    expect(stats.maxBlockInBattle).toBe(5);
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

  it('merges lifetime per-card damage rankings and computes class win rates', () => {
    commitRunToLifetime({
      playerName: 'A',
      classId: 'warrior',
      victory: true,
      floorReached: 15,
      totalDamageDealt: 120,
      byCard: {
        strike: { plays: 5, damageDealt: 30, blockGained: 0, healDone: 0 },
        heavy_slash: { plays: 4, damageDealt: 90, blockGained: 0, healDone: 0 },
      },
    });
    commitRunToLifetime({
      playerName: 'B',
      classId: 'warrior',
      victory: false,
      floorReached: 6,
      totalDamageDealt: 40,
      byCard: {
        strike: { plays: 6, damageDealt: 40, blockGained: 0, healDone: 0 },
      },
    });

    const stats = loadLifetimeStats();
    expect(getClassWinRate(stats.classStats.warrior)).toBe(50);
    expect(getClassWinRate(stats.classStats.warden)).toBe(0);

    const ranking = getLifetimeDamageRanking(stats);
    expect(ranking[0].cardId).toBe('heavy_slash');
    expect(ranking[0].damageDealt).toBe(90);
    expect(ranking[1].cardId).toBe('strike');
    expect(ranking[1].damageDealt).toBe(70);
    expect(ranking[1].plays).toBe(11);
  });

  it('exports and imports lifetime save backup JSON safely and rejects corrupted payloads (#138)', () => {
    window.localStorage.clear();
    const original = commitRunToLifetime({
      playerName: 'BackupHero',
      classId: 'detective',
      scenarioId: 'dunwich_horror',
      abyssDepth: 5,
      victory: true,
      endingId: 'lucid_dawn',
      floorReached: 15,
      totalDamageDealt: 310,
      deckCardIds: ['revolver_shot'],
    });

    const exported = exportLifetimeStatsCode(original);
    expect(exported).toContain('"app":"elder-spire"');

    // Clear storage and restore from backup string
    window.localStorage.clear();
    const restored = importLifetimeStatsCode(exported);
    expect(restored.ok).toBe(true);
    expect(restored.stats.totalClears).toBe(1);
    expect(restored.stats.maxAbyssDepthCleared).toBe(5);
    expect(restored.stats.scenarioMaxAbyssDepth.dunwich_horror).toBe(5);
    expect(loadLifetimeStats().totalClears).toBe(1);

    // Invalid payloads fail cleanly without corrupting saved stats
    expect(importLifetimeStatsCode('not-json')).toEqual({ ok: false, error: 'invalid' });
    expect(importLifetimeStatsCode('{"foo":"bar"}')).toEqual({ ok: false, error: 'invalid' });
    expect(importLifetimeStatsCode('')).toEqual({ ok: false, error: 'empty' });
    expect(loadLifetimeStats().totalClears).toBe(1);
  });
});
