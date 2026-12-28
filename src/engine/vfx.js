/**
 * Pure-JS battle VFX resolver mapping card plays and combat events
 * to pixel-art visual effect descriptors (including oversized class Ultimates).
 */

let vfxSeq = 1;

const ULTIMATE_VFX_MAP = {
  ult_eldritch_cleave: 'ult_cleave',
  ult_starfall_rite: 'ult_starfall',
  ult_elder_aegis: 'ult_aegis',
  ult_abyssal_choir: 'ult_choir',
  ult_grand_deduction: 'ult_deduction',
};

export function resolveCardVfx({ card, classId, events = [] }) {
  const effects = card?.effects || {};
  const list = [];
  const nextId = () => `vfx_${vfxSeq++}`;

  // Dedicated oversized Ultimate VFX
  if (card?.type === 'ultimate' || ULTIMATE_VFX_MAP[card?.id]) {
    const ultKind = ULTIMATE_VFX_MAP[card.id] || 'ult_cleave';
    list.push({ id: nextId(), kind: ultKind, target: 'arena', hits: 1 });
    return list;
  }

  const dmgEvents = events.filter((e) => e.type === 'enemy_damaged');
  const hitCount =
    dmgEvents.length || (effects.damage || effects.damageFromBlock ? effects.hits || 1 : 0);

  if (hitCount > 0) {
    let kind = 'slash';
    if (effects.damageFromBlock) {
      kind = 'shield_bash';
    } else if (
      classId === 'occultist' ||
      card.classPool === 'occultist' ||
      classId === 'heretic' ||
      card.classPool === 'heretic'
    ) {
      kind = 'bolt';
    }
    list.push({ id: nextId(), kind, target: 'enemy', hits: hitCount });
  }

  if (effects.block || effects.retainBlockHalf) {
    list.push({ id: nextId(), kind: 'barrier', target: 'player', hits: 1 });
  }

  if (effects.poison || effects.poisonMultiplier || effects.weak) {
    list.push({ id: nextId(), kind: 'miasma', target: 'enemy', hits: 1 });
  }

  if (effects.heal) {
    list.push({ id: nextId(), kind: 'heal', target: 'player', hits: 1 });
  }

  if (effects.strength) {
    list.push({ id: nextId(), kind: 'buff', target: 'player', hits: 1 });
  }

  return list;
}
