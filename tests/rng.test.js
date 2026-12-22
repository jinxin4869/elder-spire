import { describe, expect, it } from 'vitest';
import { createRng, pickUnique, shuffle } from '../src/engine/rng.js';

describe('rng engine', () => {
  it('produces identical sequences for the same seed', () => {
    const a = createRng(12345);
    const b = createRng(12345);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it('shuffles without mutating input array', () => {
    const original = [1, 2, 3, 4, 5, 6];
    const shuffled = shuffle(original, createRng(42));
    expect(original).toEqual([1, 2, 3, 4, 5, 6]);
    expect(shuffled.sort((x, y) => x - y)).toEqual(original);
  });

  it('picks unique items up to requested count', () => {
    const picked = pickUnique(['a', 'b', 'c', 'd', 'e'], 3, createRng(99));
    expect(picked).toHaveLength(3);
    expect(new Set(picked).size).toBe(3);
  });
});
