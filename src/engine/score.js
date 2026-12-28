/**
 * Run score calculation for post-expedition evaluation.
 */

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
