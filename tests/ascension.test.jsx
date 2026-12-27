import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import TitleScreen from '../src/components/TitleScreen.jsx';
import {
  getAbyssDepthModifiers,
  getMaxUnlockedAbyssDepth,
  MAX_ABYSS_DEPTH,
} from '../src/engine/ascension.js';
import { endPlayerTurn } from '../src/engine/combat.js';
import { calculateRunXp } from '../src/engine/progression.js';
import { createRng } from '../src/engine/rng.js';
import { createRun } from '../src/engine/run.js';
import { commitRunToLifetime, createEmptyLifetimeStats } from '../src/engine/stats.js';

describe('Abyss Depth (Ascension Lv0-Lv5) high-difficulty system', () => {
  it('unlocks Depth 1 after first clear, progresses step-by-step up to Lv5, and scales combat & XP', () => {
    expect(getMaxUnlockedAbyssDepth(createEmptyLifetimeStats())).toBe(0);
    expect(getMaxUnlockedAbyssDepth({ totalClears: 1, maxAbyssDepthCleared: 0 })).toBe(1);
    expect(getMaxUnlockedAbyssDepth({ totalClears: 2, maxAbyssDepthCleared: 2 })).toBe(3);
    expect(getMaxUnlockedAbyssDepth({ totalClears: 6, maxAbyssDepthCleared: 5 })).toBe(
      MAX_ABYSS_DEPTH
    );

    const normalRun = createRun({
      playerName: 'Base',
      classId: 'warrior',
      seed: 500,
      abyssDepth: 0,
    });
    const depth5Run = createRun({
      playerName: 'Ascended',
      classId: 'warrior',
      seed: 500,
      abyssDepth: 5,
    });
    expect(depth5Run.battle.enemy.maxHp).toBeGreaterThan(normalRun.battle.enemy.maxHp);
    expect(depth5Run.battle.enemy.strength).toBe(2);

    // Extra SAN loss on HP hit at Depth 5 vs Depth 0
    const afterNormalTurn = endPlayerTurn(normalRun.battle, normalRun.stats, createRng(10));
    const afterDepth5Turn = endPlayerTurn(depth5Run.battle, depth5Run.stats, createRng(10));
    expect(afterDepth5Turn.battle.player.sanity).toBeLessThan(
      afterNormalTurn.battle.player.sanity
    );

    // Daily Abyss forces depth 0 for leaderboard fairness
    const dailyRun = createRun({
      playerName: 'Daily',
      classId: 'warrior',
      seed: 500,
      mode: 'daily',
      abyssDepth: 5,
    });
    expect(dailyRun.abyssDepth).toBe(0);
    expect(dailyRun.battle.enemy.strength).toBe(0);

    // XP bonus doubles at Depth 5
    const baseXp = calculateRunXp({ floorReached: 15, victory: true, totalDamageDealt: 200, abyssDepth: 0 });
    const depth5Xp = calculateRunXp({ floorReached: 15, victory: true, totalDamageDealt: 200, abyssDepth: 5 });
    expect(depth5Xp).toBe(baseXp * 2);
    expect(getAbyssDepthModifiers(5).xpBonusPct).toBe(100);
  });

  it('persists maxAbyssDepthCleared on victory and allows selecting unlocked depth on TitleScreen', () => {
    window.localStorage.clear();
    const saved = commitRunToLifetime({
      playerName: 'Delver',
      classId: 'warden',
      scenarioId: 'elder_spire',
      abyssDepth: 2,
      victory: true,
      endingId: 'lucid_dawn',
      floorReached: 15,
      totalDamageDealt: 240,
      byCard: {},
      deckCardIds: ['guard'],
    });
    expect(saved.maxAbyssDepthCleared).toBe(2);

    const onStart = vi.fn();
    render(<TitleScreen lang="ja" lifetimeStats={saved} onStart={onStart} />);

    // Depth 0..3 unlocked; Depth 4 & 5 disabled
    expect(screen.getByRole('radio', { name: /Lv 3/ })).not.toBeDisabled();
    expect(screen.getByRole('radio', { name: /Lv 4/ })).toBeDisabled();

    fireEvent.click(screen.getByRole('radio', { name: /Lv 3/ }));
    fireEvent.click(screen.getByRole('button', { name: '尖塔へ挑む' }));

    expect(onStart).toHaveBeenCalledWith(expect.objectContaining({ abyssDepth: 3 }));
  });
});
