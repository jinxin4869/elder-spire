/**
 * SAN (Sanity) system rules and tier calculations.
 */

export const MAX_SANITY = 100;
export const SANITY_FRAYED_THRESHOLD = 60;
export const SANITY_MADNESS_THRESHOLD = 30;
export const SANITY_LOSS_NORMAL_HIT = 4;
export const SANITY_LOSS_BOSS_HIT = 6;
export const MADNESS_START_STRENGTH_BONUS = 1;
export const MADNESS_RECOIL_DAMAGE = 2;

export function getSanityTier(sanity = MAX_SANITY) {
  if (sanity < SANITY_MADNESS_THRESHOLD) return 'madness';
  if (sanity < SANITY_FRAYED_THRESHOLD) return 'frayed';
  return 'lucid';
}

export function getAwakeningPlayBonus(sanity = MAX_SANITY) {
  const tier = getSanityTier(sanity);
  if (tier === 'madness') return 10;
  if (tier === 'frayed') return 5;
  return 0;
}

export function getSanityStartStrengthBonus(sanity = MAX_SANITY) {
  return getSanityTier(sanity) === 'madness' ? MADNESS_START_STRENGTH_BONUS : 0;
}

export function restoreSanity(currentSanity, amount) {
  return Math.min(MAX_SANITY, (currentSanity ?? MAX_SANITY) + amount);
}

export function consumeSanity(currentSanity, amount) {
  return Math.max(0, (currentSanity ?? MAX_SANITY) - amount);
}

/**
 * Applies SAN loss when the player takes unblocked HP damage, plus madness recoil if applicable.
 */
export function applySanityHitPenalty(player, isBoss = false) {
  const sanLoss = isBoss ? SANITY_LOSS_BOSS_HIT : SANITY_LOSS_NORMAL_HIT;
  const nextSanity = Math.max(0, (player.sanity ?? MAX_SANITY) - sanLoss);

  let nextHp = player.hp;
  let recoilDamage = 0;

  if (getSanityTier(nextSanity) === 'madness' && nextHp > 0) {
    nextHp = Math.max(0, nextHp - MADNESS_RECOIL_DAMAGE);
    recoilDamage = MADNESS_RECOIL_DAMAGE;
  }

  return {
    player: {
      ...player,
      hp: nextHp,
      sanity: nextSanity,
    },
    recoilDamage,
  };
}
