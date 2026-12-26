import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SanityModal from '../src/components/SanityModal.jsx';
import { createBattleState, playCard } from '../src/engine/combat.js';
import { createCardInstance } from '../src/engine/deck.js';
import { resolveStoryEventChoice } from '../src/engine/events.js';
import { createRng } from '../src/engine/rng.js';
import { createRun } from '../src/engine/run.js';
import { consumeSanity } from '../src/engine/sanity.js';
import { createRunStats } from '../src/engine/stats.js';

describe('Intentional SAN consumption mechanics & SanityModal guide', () => {
  it('reduces SAN and grants high-risk power when playing forbidden cards (eldritch_pact, forbidden_vision, madness_channel)', () => {
    expect(consumeSanity(10, 25)).toBe(0);

    const pact = createCardInstance('eldritch_pact', false); // 15 dmg, -12 SAN
    const vision = createCardInstance('forbidden_vision', false); // 0 cost, +2 draw, +1 energy, -10 SAN
    const channel = createCardInstance('madness_channel', false); // +35 awakening, +1 STR, -15 SAN
    const filler1 = createCardInstance('strike');
    const filler2 = createCardInstance('guard');

    const battle = createBattleState({
      player: {
        name: 'Forbidden',
        classId: 'warrior',
        sprite: 'warrior',
        hp: 50,
        maxHp: 50,
        maxEnergy: 3,
        handSize: 3,
        awakening: 0,
        sanity: 80,
        relics: [],
      },
      deck: [pact, vision, channel, filler1, filler2],
      enemyId: 'shoggoth',
      rng: createRng(1),
    });
    battle.hand = [pact, vision, channel];
    battle.drawPile = [filler1, filler2];

    const r1 = playCard(battle, pact.uid, createRunStats(), createRng(2));
    expect(r1.battle.player.sanity).toBe(68);
    expect(r1.battle.enemy.hp).toBe(battle.enemy.maxHp - 15);

    const r2 = playCard(r1.battle, vision.uid, r1.stats, createRng(3));
    expect(r2.battle.player.sanity).toBe(58);
    expect(r2.battle.player.energy).toBe(3); // 2 + 1
    expect(r2.battle.hand.length).toBeGreaterThanOrEqual(3);

    const r3 = playCard(r2.battle, channel.uid, r2.stats, createRng(4));
    expect(r3.battle.player.sanity).toBe(43);
    expect(r3.battle.player.strength).toBe(1);
    expect(r3.battle.player.awakening).toBeGreaterThanOrEqual(65);
  });

  it('applies negative and positive sanDelta in Mythos story events', () => {
    const run = createRun({ playerName: 'Seeker', classId: 'occultist', seed: 50 });

    const prayed = resolveStoryEventChoice(run, 'drowned_altar', 'pray', createRng(51));
    expect(prayed.run.player.sanity).toBe(82);
    expect(prayed.summary.sanDelta).toBe(-18);

    const calmed = resolveStoryEventChoice(
      { ...run, player: { ...run.player, sanity: 50 } },
      'drowned_altar',
      'leave',
      createRng(52)
    );
    expect(calmed.run.player.sanity).toBe(60);
    expect(calmed.summary.sanDelta).toBe(10);
  });

  it('renders SanityModal highlighting active SAN tier and all 3 ending route thresholds', () => {
    const { container } = render(<SanityModal lang="ja" sanity={24} onClose={vi.fn()} />);

    expect(screen.getByText('SAN値（正気度）& エンディング分岐ガイド')).toBeInTheDocument();
    expect(screen.getByText(/SAN 24 \/ 100/)).toBeInTheDocument();
    expect(screen.getByText('END A · 明晰ルート')).toBeInTheDocument();
    expect(screen.getByText('END B · 揺らぎルート')).toBeInTheDocument();
    expect(screen.getByText('SECRET END C · 狂気ルート')).toBeInTheDocument();
    expect(container.querySelector('.tier-madness.is-active')).toBeInTheDocument();
  });
});
