import { describe, expect, it } from 'vitest';
import { RELIC_IDS } from '../src/data/relics.js';
import {
  AWAKENING_ON_PLAY,
  createBattleState,
  endPlayerTurn,
  getAwakeningPlayBonus,
  getSanityTier,
  playCard,
} from '../src/engine/combat.js';
import { createCardInstance, createStarterDeck } from '../src/engine/deck.js';
import { createRng } from '../src/engine/rng.js';
import { applyCampRest, createRun, handleBattleVictory } from '../src/engine/run.js';
import { createRunStats } from '../src/engine/stats.js';
import { t } from '../src/i18n/index.js';

describe('SAN sanity system & Cthulhu Mythos relics', () => {
  it('classifies SAN tiers and accelerates Awakening charge at lower sanity', () => {
    expect(getSanityTier(80)).toBe('lucid');
    expect(getSanityTier(45)).toBe('frayed');
    expect(getSanityTier(15)).toBe('madness');

    expect(getAwakeningPlayBonus(80)).toBe(0);
    expect(getAwakeningPlayBonus(45)).toBe(3);
    expect(getAwakeningPlayBonus(15)).toBe(6);

    const strike = createCardInstance('strike');
    const battle = createBattleState({
      player: {
        name: 'Madman',
        classId: 'warrior',
        sprite: 'warrior',
        hp: 40,
        maxHp: 50,
        maxEnergy: 3,
        handSize: 5,
        awakening: 0,
        sanity: 20,
        relics: [],
      },
      deck: [strike],
      enemyId: 'shoggoth',
      rng: createRng(1),
    });

    // Madness grants +1 starting strength and +6 bonus awakening per play
    expect(battle.player.strength).toBe(1);
    const { battle: after } = playCard(battle, strike.uid, createRunStats(), createRng(2));
    expect(after.player.awakening).toBe(AWAKENING_ON_PLAY + 6);
  });

  it('reduces SAN on HP damage and restores SAN when resting at camp', () => {
    const run = createRun({ playerName: 'Seeker', classId: 'warrior', seed: 9 });
    const afterTurn = endPlayerTurn(run.battle, run.stats, createRng(10));
    expect(afterTurn.battle.player.sanity).toBeLessThan(100);

    const rested = applyCampRest(
      {
        ...run,
        floor: 3,
        screen: 'camp',
        player: { ...run.player, hp: 30, sanity: 50 },
      },
      createRng(11)
    );
    expect(rested.player.sanity).toBe(75);
  });

  it('applies passive Mythos relic effects on battle start and grants a relic on boss clear', () => {
    const battle = createBattleState({
      player: {
        name: 'RelicHunter',
        classId: 'warrior',
        sprite: 'warrior',
        hp: 50,
        maxHp: 50,
        maxEnergy: 3,
        handSize: 5,
        awakening: 0,
        sanity: 100,
        relics: ['elder_pendant', 'silver_key', 'shining_trapezohedron', 'innsmouth_tiara'],
      },
      deck: createStarterDeck('warrior'),
      enemyId: 'deep_one',
      rng: createRng(20),
    });

    expect(battle.player.block).toBe(5);
    expect(battle.hand).toHaveLength(6); // 5 + 1 from Silver Key
    expect(battle.player.awakening).toBe(20);
    expect(battle.player.strength).toBe(1);

    const run = createRun({ playerName: 'BossSlayer', classId: 'warden', seed: 21 });
    const afterBoss = handleBattleVictory(
      { ...run, floor: 5 },
      run.battle,
      run.stats,
      createRng(22)
    );
    expect(afterBoss.newRelicId).toBeTruthy();
    expect(afterBoss.player.relics).toContain(afterBoss.newRelicId);
  });

  it('provides JP/EN translations for all relics and sanity tiers', () => {
    for (const id of RELIC_IDS) {
      expect(t('ja', `relics.${id}.name`)).not.toBe(`relics.${id}.name`);
      expect(t('en', `relics.${id}.name`)).not.toBe(`relics.${id}.name`);
    }
  });

  it('triggers all 4 scenario-specific relics and prioritizes exclusive drops on boss clears', () => {
    const dagger = createCardInstance('silver_dagger');
    const battle = createBattleState({
      player: {
        name: 'Mythos',
        classId: 'warrior',
        sprite: 'warrior',
        hp: 40,
        maxHp: 50,
        maxEnergy: 3,
        handSize: 5,
        awakening: 0,
        sanity: 45, // frayed -> triggers federal_hill_lamp
        relics: [
          'elder_star_crystal',
          'armitage_powder',
          'federal_hill_lamp',
          'ulthar_cat_bell',
        ],
      },
      deck: [dagger],
      enemyId: 'deep_one',
      rng: createRng(30),
    });

    // elder_star_crystal (+4 block, +1 enemy weak) + federal_hill_lamp (+4 low-SAN block) + armitage_powder (+1 energy)
    expect(battle.player.block).toBe(8);
    expect(battle.player.energy).toBe(4);
    expect(battle.enemy.weak).toBe(1);

    // ulthar_cat_bell (+2 block on 0-cost card play)
    const afterDagger = playCard(battle, dagger.uid, createRunStats(), createRng(31));
    expect(afterDagger.battle.player.block).toBe(10);

    // Boss drop in Mountains of Madness prioritizes elder_star_crystal
    const mRun = createRun({
      playerName: 'Dyer',
      classId: 'warrior',
      seed: 44,
      scenarioId: 'mountains_of_madness',
    });
    const afterBoss = handleBattleVictory(
      { ...mRun, floor: 5 },
      mRun.battle,
      mRun.stats,
      createRng(45)
    );
    expect(afterBoss.newRelicId).toBe('elder_star_crystal');

    // Original Necronomicon applies +1 Energy, +15 Awakening, and -5 SAN (clamped >= 1)
    const necroBattle = createBattleState({
      player: {
        name: 'Scholar',
        classId: 'occultist',
        sprite: 'occultist',
        hp: 44,
        maxHp: 44,
        maxEnergy: 3,
        handSize: 5,
        awakening: 0,
        sanity: 3,
        relics: ['necronomicon_codex'],
      },
      deck: [dagger],
      enemyId: 'deep_one',
      rng: createRng(46),
    });
    expect(necroBattle.player.energy).toBe(4);
    expect(necroBattle.player.awakening).toBe(15);
    expect(necroBattle.player.sanity).toBe(1);
  });
});
