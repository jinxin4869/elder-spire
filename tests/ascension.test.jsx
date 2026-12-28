import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MyPageModal from '../src/components/MyPageModal.jsx';
import ResultScreen from '../src/components/ResultScreen.jsx';
import TitleScreen from '../src/components/TitleScreen.jsx';
import {
  ABYSS_TRUTH_LEVELS,
  getAbyssDepthModifiers,
  getMaxUnlockedAbyssDepth,
  getNewlyUnlockedTruthLevels,
  getUnlockedTruthFragments,
  isTrueArchiveUnlocked,
  MAX_ABYSS_DEPTH,
} from '../src/engine/ascension.js';
import { endPlayerTurn } from '../src/engine/combat.js';
import { calculateRunXp } from '../src/engine/progression.js';
import { createRng } from '../src/engine/rng.js';
import { createRun } from '../src/engine/run.js';
import { commitRunToLifetime, createEmptyLifetimeStats } from '../src/engine/stats.js';
import { t } from '../src/i18n/index.js';

afterEach(() => {
  cleanup();
});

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
    expect(screen.getByText(/星辰の逆行/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '尖塔へ挑む' }));

    expect(onStart).toHaveBeenCalledWith(expect.objectContaining({ abyssDepth: 3 }));
  });

  it('unlocks Truth Archive fragments Lv1-Lv5, renders MyPage Truth tab, and exposes Lv5 True Archive cinema (#104)', () => {
    expect(getUnlockedTruthFragments(createEmptyLifetimeStats())).toEqual([]);
    expect(getUnlockedTruthFragments({ maxAbyssDepthCleared: 3 })).toEqual([1, 2, 3]);
    expect(getNewlyUnlockedTruthLevels(1, 3)).toEqual([2, 3]);
    expect(getNewlyUnlockedTruthLevels(3, 2)).toEqual([]);
    expect(isTrueArchiveUnlocked({ maxAbyssDepthCleared: 4 })).toBe(false);
    expect(isTrueArchiveUnlocked({ maxAbyssDepthCleared: 5 })).toBe(true);

    // Verify complete JP & EN localization for all depth lore, fragments, and True Archive cinema
    for (const lang of ['ja', 'en']) {
      for (let lv = 0; lv <= MAX_ABYSS_DEPTH; lv += 1) {
        expect(t(lang, `ascension.lore.${lv}.title`)).not.toBe(`ascension.lore.${lv}.title`);
        expect(t(lang, `ascension.lore.${lv}.body`)).not.toBe(`ascension.lore.${lv}.body`);
      }
      for (const lv of ABYSS_TRUTH_LEVELS) {
        expect(t(lang, `truthArchive.fragments.${lv}.title`)).not.toBe(
          `truthArchive.fragments.${lv}.title`
        );
        expect(t(lang, `truthArchive.fragments.${lv}.body`)).not.toBe(
          `truthArchive.fragments.${lv}.body`
        );
      }
      for (const key of ['kicker', 'location', 'p1', 'p2', 'p3']) {
        expect(t(lang, `truthArchive.cinema.${key}`)).not.toBe(`truthArchive.cinema.${key}`);
      }
    }

    // MyPage Truth tab renders unlocked fragments and True Archive replay button at Lv5
    const onReplayTrueArchive = vi.fn();
    render(
      <MyPageModal
        lang="ja"
        lifetimeStats={{ ...createEmptyLifetimeStats(), maxAbyssDepthCleared: 5, totalClears: 6 }}
        onUpdateLoadout={vi.fn()}
        onUpdateProfileName={vi.fn()}
        onReplayTrueArchive={onReplayTrueArchive}
        onOpenAnalytics={vi.fn()}
        onOpenCompendium={vi.fn()}
        onOpenTitles={vi.fn()}
        onClose={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: /深淵の真実 \(5\/5\)/ }));
    expect(screen.getByText(/断片 I · 五つの同時多発現象/)).toBeInTheDocument();
    expect(screen.getByText(/断片 V · 尖塔を逆転させる者/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '真の深淵手記を再生する' }));
    expect(onReplayTrueArchive).toHaveBeenCalledTimes(1);

    // ResultScreen highlights newly unlocked Lv5 fragment & watch button
    cleanup();
    const onOpenTrueArchive = vi.fn();
    const victoryRun = {
      ...createRun({ playerName: 'TruthSeeker', classId: 'warrior', seed: 104, abyssDepth: 5 }),
      screen: 'result',
      outcome: 'victory',
      floor: 15,
      battle: null,
    };
    render(
      <ResultScreen
        lang="ja"
        run={victoryRun}
        newlyUnlockedTruthLevels={[5]}
        onOpenTrueArchive={onOpenTrueArchive}
        onRetry={vi.fn()}
        onBackToTitle={vi.fn()}
      />
    );
    expect(screen.getByText('深淵の真実アーカイブを新たに解放！')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '真の深淵手記を再生する' }));
    expect(onOpenTrueArchive).toHaveBeenCalledTimes(1);
  });
});
