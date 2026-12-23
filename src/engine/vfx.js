/**
 * Pure-JS battle VFX resolver mapping card plays and combat events
 * to pixel-art visual effect descriptors (slash, bolt, barrier, miasma, heal, buff).
 */

let vfxSeq = 1;

export function resolveCardVfx({ card, classId, events = [] }) {
  const effects = card?.effects || {};
  const list = [];
  const nextId = () => `vfx_${vfxSeq++}`;

  const dmgEvents = events.filter((e) => e.type === 'enemy_damaged');
  const hitCount = dmgEvents.length || (effects.damage || effects.damageFromBlock ? effects.hits || 1 : 0);

  if (hitCount > 0) {
    let kind = 'slash';
    if (effects.damageFromBlock) {
      kind = 'shield_bash';
    } else if (classId === 'occultist' || card.classPool === 'occultist') {
      kind = 'bolt';
    }
    list.push({ id: nextId(), kind, target: 'enemy', hits: hitCount });
  }

  if (effects.block) {
    list.push({ id: nextId(), kind: 'barrier', target: 'player', hits: 1 });
  }

  if (effects.poison || effects.weak) {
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
