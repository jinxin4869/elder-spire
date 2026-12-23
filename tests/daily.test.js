import { describe, expect, it } from 'vitest';
import { calculateRunScore, getDailyKey, getDailySeed } from '../src/engine/daily.js';
import { commitRunToLifetime, loadLifetimeStats } from '../src/engine/stats.js';

describe('Daily Abyss seeding and scoring', () => {
  it('generates deterministic daily keys and distinct seeds per date', () => {
    const d1 = new Date(2026, 11, 23);
    const d2 = new Date(2026, 11, 24);

    expect(getDailyKey(d1)).toBe('2026-12-23');
    expect(getDailySeed(d1)).toBe(getDailySeed(new Date(2026, 11, 23)));
    expect(getDailySeed(d1)).not.toBe(getDailySeed(d2));
  });

  it('calculates higher scores for victory, higher floors, remaining HP, and speed', () => {
    const defeatScore = calculateRunScore({
      floorReached: 5,
      victory: false,
      remainingHp: 0,
      totalTurns: 18,
      totalDamageDealt: 120,
    });
    const victoryScore = calculateRunScore({
      floorReached: 15,
      victory: true,
      remainingHp: 40,
      totalTurns: 20,
      totalDamageDealt: 400,
    });

    expect(victoryScore).toBeGreaterThan(defeatScore);
    expect(victoryScore).toBe(1500 + 500 + 200 + 100 + 200);
  });

  it('persists the best daily score for each date key', () => {
    commitRunToLifetime({
      playerName: 'A',
      classId: 'warrior',
      victory: false,
      floorReached: 6,
      totalDamageDealt: 100,
      mode: 'daily',
      dailyKey: '2026-12-23',
      score: 950,
    });
    commitRunToLifetime({
      playerName: 'A',
      classId: 'warrior',
      victory: true,
      floorReached: 15,
      totalDamageDealt: 300,
      mode: 'daily',
      dailyKey: '2026-12-23',
      score: 2400,
    });
    commitRunToLifetime({
      playerName: 'A',
      classId: 'warrior',
      victory: false,
      floorReached: 2,
      totalDamageDealt: 40,
      mode: 'daily',
      dailyKey: '2026-12-23',
      score: 400,
    });

    const stats = loadLifetimeStats();
    expect(stats.dailyScores['2026-12-23']).toBe(2400);
  });
});
