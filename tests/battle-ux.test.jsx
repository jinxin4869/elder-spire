import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import BattleScreen from '../src/components/BattleScreen.jsx';
import { STAGES } from '../src/data/stages.js';
import {
  calculateIncomingDamageForecast,
  hasPlayableCardInHand,
  summarizeBattleEvents,
} from '../src/engine/battleUx.js';
import { createCardInstance } from '../src/engine/deck.js';

function makeMockBattle({ playerBlock = 0, playerEnergy = 3, enemyIntent = { kind: 'attack', damage: 12 } } = {}) {
  return {
    turn: 1,
    player: {
      name: 'テスト',
      sprite: 'warrior',
      hp: 30,
      maxHp: 50,
      block: playerBlock,
      energy: playerEnergy,
      maxEnergy: 3,
      awakening: 15,
      strength: 2,
      weak: 1,
      poison: 0,
      retainBlockHalf: true,
    },
    enemy: {
      id: 'deep_one',
      sprite: 'deep_one',
      isBoss: false,
      hp: 26,
      maxHp: 26,
      block: 0,
      strength: 0,
      weak: 0,
      poison: 3,
      intent: enemyIntent,
    },
    hand: [createCardInstance('strike')],
    drawPile: [],
    discardPile: [],
    exhaustPile: [],
    events: [{ type: 'enemy_damaged', amount: 8 }],
  };
}

const IDLE_ANIM = {
  playerAnim: 'idle',
  enemyAnim: 'idle',
  playerPopup: null,
  enemyPopup: null,
  vfx: [],
  shake: false,
  slowMo: false,
};

describe('Battle UX pack (damage forecast, status tooltips, end-turn guard, battle log)', () => {
  it('computes incoming damage penetration forecast accurately across safe, pierce, lethal, and non-attack intents', () => {
    const enemy = { strength: 2, weak: 0, intent: { kind: 'attack', damage: 6, hits: 2 } };
    // (6 + 2) * 2 = 16 incoming
    const pierce = calculateIncomingDamageForecast(enemy, { block: 10, hp: 30 });
    expect(pierce.totalIncoming).toBe(16);
    expect(pierce.unblocked).toBe(6);
    expect(pierce.isFullyBlocked).toBe(false);
    expect(pierce.isLethal).toBe(false);

    const safe = calculateIncomingDamageForecast(enemy, { block: 20, hp: 30 });
    expect(safe.isFullyBlocked).toBe(true);
    expect(safe.unblocked).toBe(0);

    const lethal = calculateIncomingDamageForecast(enemy, { block: 0, hp: 12 });
    expect(lethal.isLethal).toBe(true);

    expect(
      calculateIncomingDamageForecast({ intent: { kind: 'defend', block: 8 } }, { block: 0, hp: 20 })
    ).toBeNull();

    expect(hasPlayableCardInHand([createCardInstance('strike')], 1)).toBe(true);
    expect(hasPlayableCardInHand([createCardInstance('strike')], 0)).toBe(false);

    const summary = summarizeBattleEvents([{ type: 'enemy_damaged', amount: 12 }], 2);
    expect(summary).toHaveLength(1);
    expect(summary[0].params.amount).toBe(12);
  });

  it('shows damage penetration badge, instant status hover tooltip, 2-click end-turn guard, and battle log', () => {
    const onEndTurn = vi.fn();
    const { rerender } = render(
      <BattleScreen
        lang="ja"
        floor={2}
        stage={STAGES[0]}
        battle={makeMockBattle({ playerBlock: 5, playerEnergy: 2 })}
        animState={IDLE_ANIM}
        onPlayCard={vi.fn()}
        onEndTurn={onEndTurn}
      />
    );

    // 12 incoming - 5 block = 7 pierce
    expect(screen.getByText('貫通 -7 HP')).toBeInTheDocument();

    // Hover status tag -> instant tooltip with formula
    const poisonTag = screen.getByText('毒 3');
    fireEvent.mouseEnter(poisonTag);
    expect(screen.getByRole('tooltip')).toHaveTextContent('ターン終了時に 3 ダメージ');
    fireEvent.mouseLeave(poisonTag);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    // Toggle battle log drawer
    fireEvent.click(screen.getByRole('button', { name: /ログ \(1\)/ }));
    expect(screen.getByText('敵に合計 8 ダメージを与えた')).toBeInTheDocument();

    // End Turn guard: 1st click arms warning while playable card remains
    fireEvent.click(screen.getByRole('button', { name: /ターン終了/ }));
    expect(onEndTurn).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: /残エネあり・もう1回で終了/ })).toBeInTheDocument();

    // 2nd click confirms End Turn
    fireEvent.click(screen.getByRole('button', { name: /残エネあり・もう1回で終了/ }));
    expect(onEndTurn).toHaveBeenCalledTimes(1);

    // When fully blocked & 0 energy -> shows 完封! and ends turn on single click
    rerender(
      <BattleScreen
        lang="ja"
        floor={2}
        stage={STAGES[0]}
        battle={makeMockBattle({ playerBlock: 15, playerEnergy: 0 })}
        animState={IDLE_ANIM}
        onPlayCard={vi.fn()}
        onEndTurn={onEndTurn}
      />
    );
    expect(screen.getByText('完封!')).toBeInTheDocument();
    expect(screen.queryByText('威圧 -40%')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /ターン終了/ }));
    expect(onEndTurn).toHaveBeenCalledTimes(2);

    // Boss battle displays Mythos Dread (-40%) badge with hover tooltip
    const bossBattle = makeMockBattle({ playerBlock: 0, playerEnergy: 3 });
    bossBattle.enemy.isBoss = true;
    rerender(
      <BattleScreen
        lang="ja"
        floor={5}
        stage={STAGES[0]}
        battle={bossBattle}
        animState={IDLE_ANIM}
        onPlayCard={vi.fn()}
        onEndTurn={onEndTurn}
      />
    );
    const dreadBadge = screen.getByText('威圧 -40%');
    expect(dreadBadge).toBeInTheDocument();
    fireEvent.mouseEnter(dreadBadge);
    expect(screen.getByRole('tooltip')).toHaveTextContent('神話生物の威圧');
  });
});
