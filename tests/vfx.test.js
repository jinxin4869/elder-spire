import { describe, expect, it } from 'vitest';
import { CARDS } from '../src/data/cards.js';
import { resolveCardVfx } from '../src/engine/vfx.js';

describe('battle action VFX resolver', () => {
  it('maps Warrior physical attacks to slash and preserves multi-hit counts', () => {
    const vfx = resolveCardVfx({
      card: CARDS.twin_strike,
      classId: 'warrior',
      events: [
        { type: 'enemy_damaged', amount: 4 },
        { type: 'enemy_damaged', amount: 4 },
      ],
    });
    expect(vfx).toHaveLength(1);
    expect(vfx[0].kind).toBe('slash');
    expect(vfx[0].hits).toBe(2);
  });

  it('maps Occultist attacks to arcane bolt and adds miasma for poison/weak', () => {
    const vfx = resolveCardVfx({
      card: CARDS.abyssal_flame,
      classId: 'occultist',
      events: [{ type: 'enemy_damaged', amount: 16 }],
    });
    expect(vfx.map((x) => x.kind)).toEqual(['bolt', 'miasma']);
  });

  it('maps Warden block-scaling attacks to shield_bash and barrier', () => {
    const vfx = resolveCardVfx({
      card: CARDS.bastion_counter,
      classId: 'warden',
      events: [{ type: 'enemy_damaged', amount: 10 }],
    });
    expect(vfx.map((x) => x.kind)).toEqual(['shield_bash', 'barrier']);
  });

  it('maps heal and strength buffs to heal and buff VFX', () => {
    const healFx = resolveCardVfx({ card: CARDS.sanity_tonic, classId: 'warrior' });
    expect(healFx.map((x) => x.kind)).toEqual(['barrier', 'heal']);

    const buffFx = resolveCardVfx({ card: CARDS.battle_stance, classId: 'warrior' });
    expect(buffFx.map((x) => x.kind)).toEqual(['barrier', 'buff']);
  });
});
