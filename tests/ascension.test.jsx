import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import CardView from '../src/components/CardView.jsx';
import MyPageModal from '../src/components/MyPageModal.jsx';
import ResultScreen from '../src/components/ResultScreen.jsx';
import TitleScreen from '../src/components/TitleScreen.jsx';
import { SCENARIO_LIST } from '../src/data/scenarios.js';
import {
  ABYSS_TRUTH_LEVELS,
  getAbyssDepthModifiers,
  getMaxUnlockedAbyssDepth,
  getNewlyUnlockedTruthLevels,
  getScenarioMaxAbyssDepth,
  getScenarioTruthProgress,
  getTruthFragmentCopyKeys,
  getUnlockedTruthFragments,
  isSanZeroDefeatDepth,
  isTrueArchiveUnlocked,
  MAX_ABYSS_DEPTH,
} from '../src/engine/ascension.js';
import { createBattleState, endPlayerTurn, playCard } from '../src/engine/combat.js';
import { createCardInstance } from '../src/engine/deck.js';
import { resolveStoryEventChoice } from '../src/engine/events.js';
import { calculateRunXp } from '../src/engine/progression.js';
import { createRng } from '../src/engine/rng.js';
import { createRun } from '../src/engine/run.js';
import {
  commitRunToLifetime,
  createEmptyLifetimeStats,
  createRunStats,
  loadLifetimeStats,
} from '../src/engine/stats.js';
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

  it('tracks Truth Archive fragments independently per scenario (5x5 = 25), migrates legacy saves, and renders MyPage scenario tabs (#104/#115)', () => {
    window.localStorage.clear();
    // Legacy save migration: global maxAbyssDepthCleared migrates to elder_spire only
    window.localStorage.setItem(
      'elder_spire_stats_v1',
      JSON.stringify({ maxAbyssDepthCleared: 3, totalClears: 4 })
    );
    const migrated = loadLifetimeStats();
    expect(getScenarioMaxAbyssDepth(migrated, 'elder_spire')).toBe(3);
    expect(getScenarioMaxAbyssDepth(migrated, 'dunwich_horror')).toBe(0);
    expect(getUnlockedTruthFragments(migrated, 'elder_spire')).toEqual([1, 2, 3]);
    expect(getUnlockedTruthFragments(migrated, 'dunwich_horror')).toEqual([]);

    // Clearing Dunwich Horror at Depth 2 unlocks Dunwich fragments 1-2 without affecting Mountains of Madness
    const afterDunwich = commitRunToLifetime({
      playerName: 'Armitage',
      classId: 'detective',
      scenarioId: 'dunwich_horror',
      abyssDepth: 2,
      victory: true,
      endingId: 'lucid_dawn',
      floorReached: 15,
      totalDamageDealt: 280,
      byCard: {},
      deckCardIds: ['revolver_shot'],
    });
    expect(getScenarioMaxAbyssDepth(afterDunwich, 'dunwich_horror')).toBe(2);
    expect(getScenarioMaxAbyssDepth(afterDunwich, 'mountains_of_madness')).toBe(0);
    const progress = getScenarioTruthProgress(afterDunwich);
    expect(progress.totalUnlocked).toBe(5); // 3 elder_spire + 2 dunwich_horror
    expect(progress.totalPossible).toBe(25);

    expect(getNewlyUnlockedTruthLevels(1, 3)).toEqual([2, 3]);
    expect(getNewlyUnlockedTruthLevels(3, 2)).toEqual([]);
    expect(isTrueArchiveUnlocked({ maxAbyssDepthCleared: 4 })).toBe(false);
    expect(isTrueArchiveUnlocked({ maxAbyssDepthCleared: 5 })).toBe(true);

    // Verify complete JP & EN localization for all depth lore, all 25 per-scenario fragments, and True Archive cinema
    for (const lang of ['ja', 'en']) {
      for (let lv = 0; lv <= MAX_ABYSS_DEPTH; lv += 1) {
        expect(t(lang, `ascension.lore.${lv}.title`)).not.toBe(`ascension.lore.${lv}.title`);
        expect(t(lang, `ascension.lore.${lv}.body`)).not.toBe(`ascension.lore.${lv}.body`);
      }
      for (const sc of SCENARIO_LIST) {
        for (const lv of ABYSS_TRUTH_LEVELS) {
          const { titleKey, bodyKey } = getTruthFragmentCopyKeys(sc.id, lv);
          expect(t(lang, titleKey), `${lang}:${titleKey}`).not.toBe(titleKey);
          expect(t(lang, bodyKey), `${lang}:${bodyKey}`).not.toBe(bodyKey);
        }
      }
      for (const key of ['kicker', 'location', 'p1', 'p2', 'p3']) {
        expect(t(lang, `truthArchive.cinema.${key}`)).not.toBe(`truthArchive.cinema.${key}`);
      }
    }

    // MyPage Truth tab renders per-scenario 5-tab gallery and True Archive replay button at Lv5
    const onReplayTrueArchive = vi.fn();
    const richStats = {
      ...createEmptyLifetimeStats(),
      maxAbyssDepthCleared: 5,
      totalClears: 6,
      scenarioMaxAbyssDepth: {
        elder_spire: 5,
        mountains_of_madness: 2,
        dunwich_horror: 0,
        haunter_of_the_dark: 0,
        dream_quest_kadath: 0,
      },
    };
    render(
      <MyPageModal
        lang="ja"
        lifetimeStats={richStats}
        onUpdateLoadout={vi.fn()}
        onUpdateProfileName={vi.fn()}
        onReplayTrueArchive={onReplayTrueArchive}
        onOpenAnalytics={vi.fn()}
        onOpenCompendium={vi.fn()}
        onOpenTitles={vi.fn()}
        onClose={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: /深淵の真実 \(7\/25\)/ }));
    // Default scenario: elder_spire (5/5 unlocked)
    expect(screen.getByText(/断片 I · マーシュ家の海底交易台帳/)).toBeInTheDocument();
    expect(screen.getByText(/断片 V · 海底の鏡を逆転させた探索者/)).toBeInTheDocument();

    // Switch to Mountains of Madness (2/5 unlocked, 3 locked)
    fireEvent.click(screen.getByRole('tab', { name: /狂気の山脈にて/ }));
    expect(screen.getByText(/断片 I · レイク隊の解剖記録と星型記号/)).toBeInTheDocument();
    expect(screen.getAllByText('???')).toHaveLength(3);

    fireEvent.click(screen.getByRole('button', { name: '真の深淵手記を再生する' }));
    expect(onReplayTrueArchive).toHaveBeenCalledTimes(1);

    // ResultScreen highlights newly unlocked scenario-specific Lv5 fragment & watch button
    cleanup();
    const onOpenTrueArchive = vi.fn();
    const victoryRun = {
      ...createRun({
        playerName: 'TruthSeeker',
        classId: 'warrior',
        scenarioId: 'dream_quest_kadath',
        seed: 104,
        abyssDepth: 5,
      }),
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
    expect(screen.getByText(/深淵の真実アーカイブを新たに解放/)).toBeInTheDocument();
    expect(screen.getByText(/設計者の玉座を覆す夢見人/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '真の深淵手記を再生する' }));
    expect(onOpenTrueArchive).toHaveBeenCalledTimes(1);
  });

  it('triggers Madness Loss at SAN 0 only on Abyss Depth Lv3+, warns on lethal SAN cards, and clamps story events at SAN 1 (#131)', () => {
    expect(isSanZeroDefeatDepth(2)).toBe(false);
    expect(isSanZeroDefeatDepth(3)).toBe(true);
    expect(isSanZeroDefeatDepth(5)).toBe(true);

    const pact = createCardInstance('eldritch_pact'); // sanCost: 12

    // Depth Lv2: hitting SAN 0 via card does NOT cause defeat
    const lv2Battle = createBattleState({
      player: {
        name: 'Lv2',
        classId: 'heretic',
        sprite: 'heretic',
        hp: 40,
        maxHp: 48,
        maxEnergy: 3,
        handSize: 5,
        awakening: 0,
        sanity: 8,
      },
      deck: [pact],
      enemyId: 'shoggoth',
      rng: createRng(131),
      abyssDepth: 2,
    });
    const afterLv2Card = playCard(lv2Battle, pact.uid, createRunStats(), createRng(132));
    expect(afterLv2Card.battle.player.sanity).toBe(0);
    expect(afterLv2Card.battle.status).toBe('ongoing');

    // Depth Lv3: hitting SAN 0 via card causes immediate Madness defeat
    const lv3CardBattle = createBattleState({
      player: {
        name: 'Lv3Card',
        classId: 'heretic',
        sprite: 'heretic',
        hp: 40,
        maxHp: 48,
        maxEnergy: 3,
        handSize: 5,
        awakening: 0,
        sanity: 8,
      },
      deck: [pact],
      enemyId: 'shoggoth',
      rng: createRng(133),
      abyssDepth: 3,
    });
    const afterLv3Card = playCard(lv3CardBattle, pact.uid, createRunStats(), createRng(134));
    expect(afterLv3Card.battle.player.sanity).toBe(0);
    expect(afterLv3Card.battle.status).toBe('defeat');
    expect(afterLv3Card.battle.defeatReason).toBe('madness');

    // Depth Lv3: hitting SAN 0 via enemy attack causes Madness defeat while HP > 0
    const lv3HitBattle = createBattleState({
      player: {
        name: 'Lv3Hit',
        classId: 'warrior',
        sprite: 'warrior',
        hp: 50,
        maxHp: 56,
        maxEnergy: 3,
        handSize: 5,
        awakening: 0,
        sanity: 4,
      },
      deck: [createCardInstance('strike')],
      enemyId: 'deep_one',
      rng: createRng(135),
      abyssDepth: 3,
    });
    const afterLv3Hit = endPlayerTurn(lv3HitBattle, createRunStats(), createRng(136));
    expect(afterLv3Hit.battle.player.hp).toBeGreaterThan(0);
    expect(afterLv3Hit.battle.player.sanity).toBe(0);
    expect(afterLv3Hit.battle.status).toBe('defeat');
    expect(afterLv3Hit.battle.defeatReason).toBe('madness');

    // Story event SAN loss clamps at 1 on Depth Lv3+ (no surprise non-combat death)
    const lv3EventRun = {
      ...createRun({ playerName: 'EventTest', classId: 'warrior', seed: 137, abyssDepth: 3 }),
      player: {
        ...createRun({ playerName: 'EventTest', classId: 'warrior', seed: 137, abyssDepth: 3 }).player,
        sanity: 5,
      },
    };
    const eventOutcome = resolveStoryEventChoice(lv3EventRun, 'drowned_altar', 'pray', createRng(138));
    expect(eventOutcome.run.player.sanity).toBe(1);

    // CardView shows SAN 0 warning badge on Depth Lv3+
    render(
      <CardView
        cardInstance={pact}
        lang="ja"
        battleContext={{
          player: { sanity: 8, strength: 0, weak: 0, block: 0 },
          enemy: {},
          abyssDepth: 3,
        }}
      />
    );
    expect(screen.getByText('⚠ 使用でSAN0発狂')).toBeInTheDocument();

    // ResultScreen renders dedicated Madness Loss title
    cleanup();
    const madnessRun = {
      ...createRun({ playerName: 'LostOne', classId: 'heretic', seed: 139, abyssDepth: 3 }),
      screen: 'result',
      outcome: 'defeat',
      defeatReason: 'madness',
      floor: 9,
      battle: null,
    };
    render(
      <ResultScreen
        lang="ja"
        run={madnessRun}
        onRetry={vi.fn()}
        onBackToTitle={vi.fn()}
      />
    );
    expect(screen.getByText(/発狂・探索不能/)).toBeInTheDocument();
  });
});
