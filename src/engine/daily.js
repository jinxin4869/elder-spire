/**
 * Deterministic Daily Abyss seeding and run score calculation.
 * Designed so the exact same scoring formula can back a future leaderboard API.
 */

export function getDailyKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDailySeed(date = new Date()) {
  const key = getDailyKey(date).replace(/-/g, '');
  const numeric = Number(key);
  return Math.imul(numeric ^ 0x9e3779b9, 2654435761) >>> 0;
}

export function calculateRunScore({
  floorReached = 1,
  victory = false,
  remainingHp = 0,
  totalTurns = 1,
  totalDamageDealt = 0,
}) {
  const floorPts = floorReached * 100;
  const clearBonus = victory ? 500 : 0;
  const hpBonus = Math.max(0, remainingHp) * 5;
  const speedBonus = Math.max(0, 300 - totalTurns * 10);
  const damageBonus = Math.floor(Math.max(0, totalDamageDealt) * 0.5);
  return floorPts + clearBonus + hpBonus + speedBonus + damageBonus;
}
