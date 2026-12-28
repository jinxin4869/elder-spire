import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import MyPageModal from '../src/components/MyPageModal.jsx';
import {
  calculateRunXp,
  computeProgressionModifiers,
  getClassRank,
  MAX_CLASS_RANK,
  TRUTH_MAX_CLASS_RANK,
} from '../src/engine/progression.js';
import { createRun } from '../src/engine/run.js';
import {
  commitRunToLifetime,
  createEmptyLifetimeStats,
  loadLifetimeStats,
  updateClassLoadout,
} from '../src/engine/stats.js';

describe('My Page meta-progression, class ranks, loadouts & ending gallery', () => {
  it('computes class XP, rank thresholds, and applies progression perks to runs', () => {
    expect(calculateRunXp({ floorReached: 5, victory: false, totalDamageDealt: 100 })).toBe(80);
    expect(getClassRank(0).rank).toBe(1);
    expect(getClassRank(80).rank).toBe(2);
    expect(getClassRank(620).rank).toBe(MAX_CLASS_RANK);

    let stats = createEmptyLifetimeStats();
    stats.classXp.warrior = 650; // Rank 5 -> all perks + swap + relic unlocked
    stats = updateClassLoadout(
      stats,
      'warrior',
      { starterSwapCardId: 'twin_strike', startingRelicId: 'silver_key' },
      null
    );

    const mods = computeProgressionModifiers('warrior', stats);
    expect(mods.rank).toBe(5);
    expect(mods.bonusMaxHp).toBe(8);
    expect(mods.bonusAwakening).toBe(15);
    expect(mods.starterSwapCardId).toBe('twin_strike');
    expect(mods.startingRelicId).toBe('silver_key');

    // Run applies rank HP, awakening, starter swap, and starting relic
    const normalRun = createRun({
      playerName: 'Veteran',
      classId: 'warrior',
      seed: 100,
      progression: mods,
    });
    expect(normalRun.player.maxHp).toBe(56 + 8);
    expect(normalRun.player.relics).toContain('silver_key');
    expect(normalRun.deck.some((c) => c.cardId === 'twin_strike')).toBe(true);
  });

  it('commits earned XP and stores unlocked endings independently per scenario with legacy migration', () => {
    window.localStorage.clear();
    // Simulate legacy save before scenarioEndings existed
    window.localStorage.setItem(
      'elder_spire_stats_v1',
      JSON.stringify({ unlockedEndings: ['lucid_dawn'] })
    );
    const migrated = loadLifetimeStats();
    expect(migrated.scenarioEndings.elder_spire).toEqual(['lucid_dawn']);
    expect(migrated.scenarioEndings.mountains_of_madness).toEqual([]);

    const updated = commitRunToLifetime({
      playerName: 'Seeker',
      classId: 'occultist',
      scenarioId: 'mountains_of_madness',
      victory: true,
      endingId: 'madness_ascension',
      floorReached: 15,
      totalDamageDealt: 320,
      byCard: {},
      deckCardIds: ['eldritch_bolt'],
    });
    expect(updated.classXp.occultist).toBeGreaterThan(200);
    expect(updated.unlockedEndings).toContain('madness_ascension');
    expect(updated.scenarioEndings.mountains_of_madness).toEqual(['madness_ascension']);
    expect(updated.scenarioEndings.elder_spire).toEqual(['lucid_dawn']);
    expect(updated.scenarioEndings.dunwich_horror).toEqual([]);
  });

  it('renders MyPageModal class ranks, loadout controls, and per-scenario ending gallery tabs', () => {
    const stats = createEmptyLifetimeStats();
    stats.classXp.warrior = 240; // Rank 3 -> swap unlocked
    stats.scenarioEndings.elder_spire = ['lucid_dawn'];
    stats.scenarioEndings.mountains_of_madness = ['madness_ascension'];
    const onUpdateLoadout = vi.fn();

    render(
      <MyPageModal
        lang="ja"
        lifetimeStats={stats}
        onUpdateLoadout={onUpdateLoadout}
        onUpdateProfileName={vi.fn()}
        onOpenAnalytics={vi.fn()}
        onOpenCompendium={vi.fn()}
        onOpenTitles={vi.fn()}
        onClose={vi.fn()}
      />
    );

    expect(screen.getByText('マイページ（探索者拠点）')).toBeInTheDocument();
    expect(screen.getByText(/戦士 · Rank 3/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '二連斬り' }));
    expect(onUpdateLoadout).toHaveBeenCalledWith('warrior', { starterSwapCardId: 'twin_strike' });

    fireEvent.click(screen.getByRole('tab', { name: /エンディング図鑑 \(2\/15\)/ }));
    // Default selected scenario is elder_spire (1/3 unlocked)
    expect(screen.getByText('夜明けの水平線')).toBeInTheDocument();
    expect(screen.getAllByText('???')).toHaveLength(2);

    // Switch to Mountains of Madness (1/3 unlocked: Secret End C)
    fireEvent.click(screen.getByRole('tab', { name: /狂気の山脈にて/ }));
    expect(screen.getByText('星型都市の新たな主')).toBeInTheDocument();
    expect(screen.getAllByText('???')).toHaveLength(2);

    // Switch to Dunwich Horror (0/3 unlocked)
    fireEvent.click(screen.getByRole('tab', { name: /ダニッチの怪/ }));
    expect(screen.getAllByText('???')).toHaveLength(3);
  });

  it('shows instant hover tooltip with relic and starter-card effects in MyPageModal', () => {
    const stats = createEmptyLifetimeStats();
    stats.classXp.warrior = 650; // Rank 5 -> both swap & relic unlocked

    render(
      <MyPageModal
        lang="ja"
        lifetimeStats={stats}
        onUpdateLoadout={vi.fn()}
        onUpdateProfileName={vi.fn()}
        onOpenAnalytics={vi.fn()}
        onOpenCompendium={vi.fn()}
        onOpenTitles={vi.fn()}
        onClose={vi.fn()}
      />
    );

    const lanternBtn = screen.getByRole('button', { name: /ミスカトニックの提灯/ });
    fireEvent.mouseEnter(lanternBtn);
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveTextContent('ミスカトニックの提灯');
    expect(tooltip).toHaveTextContent('戦闘勝利時に HP +4・SAN +8 を回復する。');

    fireEvent.mouseLeave(lanternBtn);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    // Starter swap card also shows formatted effect on hover
    const twinBtn = screen.getByRole('button', { name: '二連斬り' });
    fireEvent.mouseEnter(twinBtn);
    expect(screen.getByRole('tooltip')).toHaveTextContent('4ダメージを2回与える。');
  });

  it('unlocks 2 starting relic slots, Original Necronomicon, and Class Rank 6 pre-upgraded starter card upon Depth Lv5 clear (#132)', () => {
    let stats = createEmptyLifetimeStats();
    stats.classXp.warrior = 960;
    stats.totalClears = 2;

    // Before Depth Lv5 clear: Rank caps at 5, 1 relic slot, Necronomicon locked
    const beforeTruth = computeProgressionModifiers('warrior', stats);
    expect(beforeTruth.rank).toBe(MAX_CLASS_RANK);
    expect(beforeTruth.maxRelicSlots).toBe(1);
    expect(beforeTruth.starterUpgradeBonus).toBe(false);

    // After Depth Lv5 clear: Rank 6 unlocked, 2 distinct relic slots, Necronomicon selectable
    stats.maxAbyssDepthCleared = 5;
    stats.scenarioMaxAbyssDepth.elder_spire = 5;
    stats = updateClassLoadout(
      stats,
      'warrior',
      {
        starterSwapCardId: 'twin_strike',
        startingRelicIds: ['necronomicon_codex', 'miskatonic_lantern', 'necronomicon_codex'],
      },
      null
    );

    const afterTruth = computeProgressionModifiers('warrior', stats);
    expect(afterTruth.rank).toBe(TRUTH_MAX_CLASS_RANK);
    expect(afterTruth.maxRelicSlots).toBe(2);
    expect(afterTruth.starterUpgradeBonus).toBe(true);
    expect(afterTruth.startingRelicIds).toEqual(['necronomicon_codex', 'miskatonic_lantern']);

    const truthRun = createRun({
      playerName: 'Ascended',
      classId: 'warrior',
      seed: 132,
      progression: afterTruth,
    });
    expect(truthRun.player.relics).toEqual(['necronomicon_codex', 'miskatonic_lantern']);
    expect(truthRun.deck.some((c) => c.cardId === 'twin_strike' && c.upgraded)).toBe(true);
    // Battle starts with Necronomicon bonus (+1 Energy, +15 Awakening, -5 SAN)
    expect(truthRun.battle.player.energy).toBe(4);
    expect(truthRun.battle.player.awakening).toBe(30); // Rank 4 (+15) + Necronomicon (+15)
    expect(truthRun.battle.player.sanity).toBe(95);

    const onUpdateLoadout = vi.fn();
    render(
      <MyPageModal
        lang="ja"
        lifetimeStats={stats}
        onUpdateLoadout={onUpdateLoadout}
        onUpdateProfileName={vi.fn()}
        onOpenAnalytics={vi.fn()}
        onOpenCompendium={vi.fn()}
        onOpenTitles={vi.fn()}
        onClose={vi.fn()}
      />
    );
    expect(screen.getByText(/戦士 · Rank 6/)).toBeInTheDocument();
    expect(screen.getByText('2/2 枠')).toBeInTheDocument();

    // Clicking a 3rd relic replaces the oldest slot (max 2 distinct)
    fireEvent.click(screen.getByRole('button', { name: /銀の鍵/ }));
    expect(onUpdateLoadout).toHaveBeenCalledWith('warrior', {
      startingRelicId: 'miskatonic_lantern',
      startingRelicIds: ['miskatonic_lantern', 'silver_key'],
    });
  });
});
