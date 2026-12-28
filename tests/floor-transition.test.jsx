import { act, render, renderHook, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import FloorTransitionOverlay from '../src/components/FloorTransitionOverlay.jsx';
import { useBattleCinematics } from '../src/hooks/useBattleCinematics.js';

describe('FloorTransitionOverlay & floor ascent cinematics (#136)', () => {
  it('renders nothing when transition is null and displays floor ascent details when active', () => {
    vi.useFakeTimers();
    const { container, rerender } = render(
      <FloorTransitionOverlay transition={null} lang="ja" onDone={vi.fn()} />
    );
    expect(container.firstChild).toBeNull();

    const onDone = vi.fn();
    rerender(
      <FloorTransitionOverlay
        lang="ja"
        transition={{
          fromFloor: 2,
          toFloor: 3,
          stageKey: 'drowned_crypt',
          floorType: 'camp',
          sprite: 'detective',
        }}
        onDone={onDone}
      />
    );

    expect(screen.getByText('FL 2')).toBeInTheDocument();
    expect(screen.getByText('FL 3')).toBeInTheDocument();
    expect(screen.getByText('休息キャンプ')).toBeInTheDocument();
    expect(screen.getByText(/沈没墓所/)).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(850);
    });
    expect(onDone).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('triggers floorTransition when floor advances in useBattleCinematics and skips on boss or interlude floors', () => {
    const baseRun = {
      seed: 136,
      scenarioId: 'elder_spire',
      floor: 2,
      screen: 'battle',
      player: { sprite: 'warrior', colorTheme: 'classic' },
      battle: { enemy: { id: 'deep_one', isBoss: false } },
    };

    const { result, rerender } = renderHook(({ run }) => useBattleCinematics(run), {
      initialProps: { run: baseRun },
    });
    expect(result.current.floorTransition).toBeNull();

    // Advance 2F -> 3F (Camp): triggers transition
    rerender({
      run: {
        ...baseRun,
        floor: 3,
        screen: 'camp',
        battle: null,
      },
    });
    expect(result.current.floorTransition).toEqual(
      expect.objectContaining({ fromFloor: 2, toFloor: 3, floorType: 'camp' })
    );

    act(() => result.current.dismissFloorTransition());
    expect(result.current.floorTransition).toBeNull();

    // Advance 3F -> 5F Boss: skipped because BossIntroOverlay owns boss entrance
    rerender({
      run: {
        ...baseRun,
        floor: 5,
        screen: 'battle',
        battle: { enemy: { id: 'dagon_acolyte', sprite: 'dagon_acolyte', isBoss: true } },
      },
    });
    expect(result.current.floorTransition).toBeNull();
  });
});
