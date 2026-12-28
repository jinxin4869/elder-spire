import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import BattleScreen from '../src/components/BattleScreen.jsx';
import { STAGES } from '../src/data/stages.js';
import { createCardInstance, sortDrawPileForView } from '../src/engine/deck.js';
import { IDLE_ANIM } from '../src/hooks/useBattleCinematics.js';

function makeBattleFixture() {
  return {
    turn: 2,
    status: 'ongoing',
    player: {
      name: 'Seeker',
      classId: 'warrior',
      sprite: 'warrior',
      hp: 44,
      maxHp: 50,
      block: 0,
      energy: 3,
      maxEnergy: 3,
      strength: 0,
      weak: 0,
      poison: 0,
      awakening: 30,
      sanity: 90,
      relics: [],
    },
    enemy: {
      id: 'deep_one',
      sprite: 'deep_one',
      isBoss: false,
      hp: 24,
      maxHp: 28,
      block: 0,
      strength: 0,
      weak: 0,
      poison: 0,
      intent: { kind: 'attack', damage: 6 },
    },
    hand: [createCardInstance('strike')],
    drawPile: [
      createCardInstance('strike'),
      createCardInstance('guard'),
      createCardInstance('battle_stance'),
    ],
    discardPile: [createCardInstance('heavy_slash')],
    exhaustPile: [createCardInstance('sanity_tonic')],
    events: [],
  };
}

describe('Battle PileModal (Draw / Discard / Exhaust viewer)', () => {
  it('sorts draw pile deterministically by cardId to avoid draw-order spoilers', () => {
    const raw = [
      { uid: 'u1', cardId: 'strike', upgraded: false },
      { uid: 'u2', cardId: 'battle_stance', upgraded: false },
      { uid: 'u3', cardId: 'guard', upgraded: false },
      { uid: 'u4', cardId: 'guard', upgraded: true },
    ];
    const sorted = sortDrawPileForView(raw);
    expect(sorted.map((c) => `${c.cardId}${c.upgraded ? '+' : ''}`)).toEqual([
      'battle_stance',
      'guard+',
      'guard',
      'strike',
    ]);
    // Does not mutate original array
    expect(raw[0].cardId).toBe('strike');
  });

  it('opens draw/discard/exhaust modal from battle HUD chips and switches tabs cleanly', () => {
    const battle = makeBattleFixture();
    const onEndTurn = vi.fn();

    render(
      <BattleScreen
        lang="ja"
        stage={STAGES[0]}
        battle={battle}
        animState={IDLE_ANIM}
        ultimateNotice={null}
        onPlayCard={vi.fn()}
        onEndTurn={onEndTurn}
      />
    );

    // Open Draw Pile modal
    fireEvent.click(screen.getByRole('button', { name: /山札: 3/ }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('山札の内容（3枚）')).toBeInTheDocument();
    expect(screen.getByText(/ネタバレ防止のため/)).toBeInTheDocument();
    expect(screen.getByText('戦士の構え')).toBeInTheDocument();

    // Pressing 'E' while modal is open must not trigger End Turn
    fireEvent.keyDown(window, { key: 'e' });
    expect(onEndTurn).not.toHaveBeenCalled();

    // Switch to Discard tab
    fireEvent.click(screen.getByRole('tab', { name: '捨て札 (1)' }));
    expect(screen.getByText('捨て札の内容（1枚）')).toBeInTheDocument();
    expect(screen.getByText('ヘビースラッシュ')).toBeInTheDocument();

    // Switch to Exhaust tab
    fireEvent.click(screen.getByRole('tab', { name: '使い捨て (1)' }));
    expect(screen.getByText('使い捨て札の内容（1枚）')).toBeInTheDocument();
    expect(screen.getByText('鎮静の霊薬')).toBeInTheDocument();

    // Close modal
    fireEvent.click(screen.getByRole('button', { name: '閉じる' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
