import { act, render, renderHook, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ActionFeedbackToast from '../src/components/ActionFeedbackToast.jsx';
import BattleScreen from '../src/components/BattleScreen.jsx';
import { STAGES } from '../src/data/stages.js';
import { createRun } from '../src/engine/run.js';
import { IDLE_ANIM, useBattleCinematics } from '../src/hooks/useBattleCinematics.js';

describe('Choice feedback toast & staggered hand deal animations (#137)', () => {
  it('renders localized choice feedback for reward, camp rest/upgrade/fuse, and story events', () => {
    const cases = [
      { feedback: { kind: 'reward', cardId: 'silver_dagger' }, expected: /銀の短剣 をデッキに加えた/ },
      { feedback: { kind: 'rest', heal: 20 }, expected: /HP \+20 \/ SAN \+25 回復/ },
      { feedback: { kind: 'upgrade', cardId: 'silver_barrage' }, expected: /銀弾の三連射\+ に強化完了/ },
      { feedback: { kind: 'fuse', cardId: 'silver_barrage' }, expected: /銀弾の三連射 ★ を生成/ },
      {
        feedback: { kind: 'event', eventId: 'drowned_altar', choiceId: 'leave' },
        expected: /静かに立ち去る/,
      },
    ];

    for (const item of cases) {
      const { unmount } = render(<ActionFeedbackToast feedback={item.feedback} lang="ja" />);
      expect(screen.getByText(item.expected)).toBeInTheDocument();
      unmount();
    }
  });

  it('auto-clears actionFeedback in useBattleCinematics and renders staggered hand deal slots in BattleScreen', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useBattleCinematics(null));
    act(() => {
      result.current.triggerActionFeedback({ kind: 'fuse', cardId: 'strike' });
    });
    expect(result.current.actionFeedback?.kind).toBe('fuse');
    act(() => {
      vi.advanceTimersByTime(1700);
    });
    expect(result.current.actionFeedback).toBeNull();
    vi.useRealTimers();

    const run = createRun({ playerName: 'Dealer', classId: 'detective', seed: 137 });
    const { container } = render(
      <BattleScreen
        lang="ja"
        floor={1}
        stage={STAGES[0]}
        battle={run.battle}
        animState={IDLE_ANIM}
        onPlayCard={vi.fn()}
        onEndTurn={vi.fn()}
      />
    );
    const slots = container.querySelectorAll('.hand-card-slot');
    expect(slots.length).toBe(run.battle.hand.length);
    expect(slots[0].style.getPropertyValue('--deal-delay')).toBe('0ms');
    expect(slots[1].style.getPropertyValue('--deal-delay')).toBe('45ms');
  });
});
