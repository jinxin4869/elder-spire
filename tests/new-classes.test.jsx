import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MyPageModal from '../src/components/MyPageModal.jsx';
import TitleScreen from '../src/components/TitleScreen.jsx';
import { getDraftPoolForClass, resolveCard } from '../src/data/cards.js';
import { CLASS_LIST, CLASSES } from '../src/data/classes.js';
import { createBattleState, playCard } from '../src/engine/combat.js';
import { createCardInstance } from '../src/engine/deck.js';
import { computeProgressionModifiers } from '../src/engine/progression.js';
import { createRng } from '../src/engine/rng.js';
import { createRun } from '../src/engine/run.js';
import { createEmptyLifetimeStats, createRunStats } from '../src/engine/stats.js';
import { resolveCardVfx } from '../src/engine/vfx.js';
import { t } from '../src/i18n/index.js';

afterEach(() => {
  cleanup();
});

describe('5-class expansion: Heretic Priest & Private Detective (#105)', () => {
  it('registers 5 playable classes with complete starter decks, draft pools, and progression perks', () => {
    expect(CLASS_LIST).toHaveLength(5);
    expect(CLASSES.heretic).toBeDefined();
    expect(CLASSES.detective).toBeDefined();

    for (const classId of ['heretic', 'detective']) {
      const run = createRun({ playerName: 'Tester', classId, seed: 105 });
      expect(run.player.classId).toBe(classId);
      expect(run.deck).toHaveLength(10);
      expect(getDraftPoolForClass(classId).length).toBeGreaterThanOrEqual(10);

      const mods = computeProgressionModifiers(classId, {
        ...createEmptyLifetimeStats(),
        classXp: { [classId]: 620 },
        totalClears: 2,
      });
      expect(mods.rank).toBe(5);
      expect(mods.swapUnlocked).toBe(true);
      expect(mods.relicSlotUnlocked).toBe(true);

      for (const lang of ['ja', 'en']) {
        for (const tier of ['lucid', 'frayed', 'madness']) {
          const key = `endings.classPostscript.${classId}.${tier}`;
          expect(t(lang, key)).not.toBe(key);
        }
      }
    }
  });

  it('resolves Heretic SAN-sacrifice, Absolution Vow SAN restore, and dedicated Ultimate VFX', () => {
    const offering = createCardInstance('blood_offering');
    const vow = createCardInstance('absolution_vow');
    const choir = createCardInstance('ult_abyssal_choir');

    const battle = createBattleState({
      player: {
        name: 'Heretic',
        classId: 'heretic',
        sprite: 'heretic',
        hp: 30,
        maxHp: 48,
        maxEnergy: 3,
        handSize: 5,
        awakening: 0,
        sanity: 60,
      },
      deck: [offering, vow, choir],
      enemyId: 'shoggoth',
      rng: createRng(11),
    });

    const afterOffering = playCard(battle, offering.uid, createRunStats(), createRng(12));
    expect(afterOffering.battle.player.sanity).toBe(52); // 60 - 8
    expect(afterOffering.battle.enemy.hp).toBe(battle.enemy.maxHp - 13);

    const afterVow = playCard(afterOffering.battle, vow.uid, afterOffering.stats, createRng(13));
    expect(afterVow.battle.player.sanity).toBe(67); // 52 + 15
    expect(afterVow.battle.player.hp).toBe(36); // 30 + 6
    expect(afterVow.battle.player.block).toBe(10);
    expect(afterVow.battle.exhaustPile.some((c) => c.uid === vow.uid)).toBe(true);

    const afterChoir = playCard(afterVow.battle, choir.uid, afterVow.stats, createRng(14));
    expect(afterChoir.battle.enemy.hp).toBe(afterVow.battle.enemy.hp - 26);
    expect(afterChoir.battle.player.hp).toBe(44); // 36 + 8
    expect(afterChoir.battle.player.sanity).toBe(82); // 67 + 15
    expect(afterChoir.battle.player.strength).toBe(0);
    expect(afterChoir.battle.exhaustPile.some((c) => c.uid === choir.uid)).toBe(true);

    const choirVfx = resolveCardVfx({ card: resolveCard(choir), classId: 'heretic' });
    expect(choirVfx[0].kind).toBe('ult_choir');
  });

  it('resolves Detective 0-cost draw combos, Case Breakthrough fusion guard, and Grand Deduction VFX', () => {
    const flash = createCardInstance('flash_deduction');
    const clue = createCardInstance('quick_clue');
    const deduction = createCardInstance('ult_grand_deduction');

    const battle = createBattleState({
      player: {
        name: 'Holmes',
        classId: 'detective',
        sprite: 'detective',
        hp: 52,
        maxHp: 52,
        maxEnergy: 3,
        handSize: 5,
        awakening: 0,
        sanity: 100,
      },
      deck: [flash, clue, deduction],
      enemyId: 'shoggoth',
      rng: createRng(21),
    });

    const afterFlash = playCard(battle, flash.uid, createRunStats(), createRng(22));
    expect(afterFlash.battle.player.energy).toBe(3); // 0 cost
    expect(afterFlash.battle.enemy.hp).toBe(battle.enemy.maxHp - 4);

    // Case Breakthrough fusion guard gives +4 Block instead of 0-cost infinite loop
    const fusedBreakthrough = resolveCard({
      uid: 'cb',
      cardId: 'case_breakthrough',
      upgraded: false,
      fused: true,
    });
    expect(fusedBreakthrough.cost).toBe(1);
    expect(fusedBreakthrough.effects.block).toBe(4);

    const dedVfx = resolveCardVfx({ card: resolveCard(deduction), classId: 'detective' });
    expect(dedVfx[0].kind).toBe('ult_deduction');
  });

  it('renders all 5 classes on TitleScreen and MyPageModal', () => {
    const onStart = vi.fn();
    render(
      <TitleScreen lang="ja" lifetimeStats={createEmptyLifetimeStats()} onStart={onStart} />
    );

    expect(screen.getByText('異端の司祭')).toBeInTheDocument();
    expect(screen.getByText('私立探偵')).toBeInTheDocument();

    fireEvent.click(screen.getByText('私立探偵'));
    fireEvent.click(screen.getByRole('button', { name: '尖塔へ挑む' }));
    expect(onStart).toHaveBeenCalledWith(expect.objectContaining({ classId: 'detective' }));

    cleanup();
    render(
      <MyPageModal
        lang="ja"
        lifetimeStats={createEmptyLifetimeStats()}
        onUpdateLoadout={vi.fn()}
        onUpdateProfileName={vi.fn()}
        onOpenAnalytics={vi.fn()}
        onOpenCompendium={vi.fn()}
        onOpenTitles={vi.fn()}
        onClose={vi.fn()}
      />
    );
    expect(screen.getByText('異端の司祭')).toBeInTheDocument();
    expect(screen.getByText('私立探偵')).toBeInTheDocument();
  });
});
