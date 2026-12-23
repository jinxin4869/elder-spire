import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import BattleVfx from '../src/components/BattleVfx.jsx';
import { CARDS } from '../src/data/cards.js';
import { resolveCardVfx } from '../src/engine/vfx.js';

describe('battle action VFX resolver & renderer', () => {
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

  it('resolves dedicated oversized VFX for all 3 class Ultimate cards and renders them', () => {
    const cleave = resolveCardVfx({ card: CARDS.ult_eldritch_cleave, classId: 'warrior' });
    const starfall = resolveCardVfx({ card: CARDS.ult_starfall_rite, classId: 'occultist' });
    const aegis = resolveCardVfx({ card: CARDS.ult_elder_aegis, classId: 'warden' });

    expect(cleave[0].kind).toBe('ult_cleave');
    expect(starfall[0].kind).toBe('ult_starfall');
    expect(aegis[0].kind).toBe('ult_aegis');

    render(<BattleVfx effects={[...cleave, ...starfall, ...aegis]} />);
    expect(screen.getByTestId('vfx-ult-cleave')).toBeInTheDocument();
    expect(screen.getByTestId('vfx-ult-starfall')).toBeInTheDocument();
    expect(screen.getByTestId('vfx-ult-aegis')).toBeInTheDocument();
  });
});
