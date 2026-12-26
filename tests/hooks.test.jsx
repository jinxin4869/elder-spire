import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { IDLE_ANIM, useBattleCinematics } from '../src/hooks/useBattleCinematics.js';
import { useModals } from '../src/hooks/useModals.js';

describe('custom hooks', () => {
  it('useModals ensures only one modal is active at a time', () => {
    const { result } = renderHook(() => useModals());

    expect(result.current.activeModal).toBeNull();
    act(() => result.current.openModal('analytics'));
    expect(result.current.isOpen('analytics')).toBe(true);
    expect(result.current.isOpen('deck')).toBe(false);

    act(() => result.current.openModal('compendium'));
    expect(result.current.isOpen('compendium')).toBe(true);
    expect(result.current.isOpen('analytics')).toBe(false);

    act(() => result.current.closeModal());
    expect(result.current.activeModal).toBeNull();
  });

  it('useBattleCinematics resets animation state after duration and cleans up timers on unmount', () => {
    vi.useFakeTimers();
    const { result, unmount } = renderHook(() => useBattleCinematics(null));

    act(() => {
      result.current.flashAnim({ playerAnim: 'attack', shake: true }, 400);
    });
    expect(result.current.animState.playerAnim).toBe('attack');
    expect(result.current.animState.shake).toBe(true);

    act(() => {
      vi.advanceTimersByTime(420);
    });
    expect(result.current.animState).toEqual(IDLE_ANIM);

    const onDone = vi.fn();
    act(() => {
      result.current.startBossFinisher({
        enemyId: 'dagon_acolyte',
        damage: 20,
        floor: 5,
        delayMs: 500,
        onComplete: onDone,
      });
    });

    unmount();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(onDone).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});
