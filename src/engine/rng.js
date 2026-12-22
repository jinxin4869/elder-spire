/**
 * Deterministic seeded PRNG (Mulberry32) and collection sampling helpers.
 * Enables reproducible unit tests and future Daily Run challenges.
 */

export function createRng(seed = Date.now()) {
  let state = seed >>> 0;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(items, rng = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function pickRandom(items, rng = Math.random) {
  if (!items.length) return undefined;
  return items[Math.floor(rng() * items.length)];
}

export function pickUnique(items, count, rng = Math.random) {
  const shuffled = shuffle(items, rng);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
