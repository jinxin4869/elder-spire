import { describe, expect, it } from 'vitest';
import { calculateRunScore } from '../src/engine/score.js';

describe('run score calculation', () => {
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
});
