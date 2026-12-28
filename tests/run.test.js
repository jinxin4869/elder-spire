import { describe, expect, it } from 'vitest';
import {
  applyCampRest,
  applyCampUpgrade,
  createRun,
  handleBattleDefeat,
  handleBattleVictory,
  pickRewardCard,
} from '../src/engine/run.js';
import { createRng } from '../src/engine/rng.js';
import { TOTAL_FLOORS } from '../src/data/stages.js';

describe('tower run progression', () => {
  it('starts at floor 1 with player name, class, and active battle', () => {
    const run = createRun({ playerName: 'Lovecraft', classId: 'occultist', seed: 777 });
    expect(run.floor).toBe(1);
    expect(run.screen).toBe('battle');
    expect(run.player.name).toBe('Lovecraft');
    expect(run.battle.enemy).toBeDefined();
  });

  it('enters reward draft after floor 1 win, then reaches camp at floor 3', () => {
    const rng = createRng(101);
    let run = createRun({ playerName: 'Tester', classId: 'warrior', seed: 101 });

    run = handleBattleVictory(run, run.battle, run.stats, rng);
    expect(run.screen).toBe('reward');
    expect(run.rewardChoices).toHaveLength(3);

    const chosen = run.rewardChoices[0];
    run = pickRewardCard(run, chosen, rng);
    expect(run.floor).toBe(2);
    expect(run.screen).toBe('battle');
    expect(run.deck).toHaveLength(11);

    run = handleBattleVictory(run, run.battle, run.stats, rng);
    run = pickRewardCard(run, null, rng);
    expect(run.floor).toBe(3);
    expect(run.screen).toBe('camp');

    run.player.hp = 20;
    run = applyCampRest(run, rng);
    expect(run.floor).toBe(4);
    expect(run.screen).toBe('battle');
    expect(run.player.hp).toBeGreaterThan(20);
  });

  it('restores 25% max HP when clearing a Stage Boss (5F / 10F)', () => {
    const rng = createRng(303);
    const run = createRun({ playerName: 'Seeker', classId: 'warrior', seed: 303 });
    const woundedBattle = {
      ...run.battle,
      player: { ...run.battle.player, hp: 20 },
    };

    const afterBoss = handleBattleVictory(
      { ...run, floor: 5 },
      woundedBattle,
      run.stats,
      rng
    );
    expect(afterBoss.screen).toBe('reward');
    expect(afterBoss.stageClearHeal).toBe(Math.round(run.player.maxHp * 0.25));
    expect(afterBoss.player.hp).toBe(20 + afterBoss.stageClearHeal);
  });

  it('upgrades a deck card at camp and advances to next floor', () => {
    const rng = createRng(55);
    const run = createRun({ playerName: 'Tank', classId: 'warden', seed: 55 });
    const targetUid = run.deck[0].uid;
    const afterUpgrade = applyCampUpgrade({ ...run, floor: 3, screen: 'camp' }, targetUid, rng);
    expect(afterUpgrade.floor).toBe(4);
    expect(afterUpgrade.deck[0].upgraded).toBe(true);
  });

  it('triggers victory screen when clearing the final floor (15F) and clears stale battle state', () => {
    const rng = createRng(999);
    const run = createRun({ playerName: 'Hero', classId: 'warrior', seed: 999 });
    const lanternBattle = {
      ...run.battle,
      player: {
        ...run.battle.player,
        hp: 44,
        sanity: 95,
        relics: ['miskatonic_lantern'],
      },
    };
    const finalWin = handleBattleVictory(
      { ...run, floor: TOTAL_FLOORS },
      lanternBattle,
      run.stats,
      rng
    );
    expect(finalWin.screen).toBe('result');
    expect(finalWin.outcome).toBe('victory');
    expect(finalWin.battle).toBeNull();
    expect(finalWin.player.hp).toBe(48);
    expect(finalWin.player.sanity).toBe(100);
  });

  it('transitions to defeat result screen on battle loss', () => {
    const run = createRun({ playerName: 'Fallen', classId: 'occultist', seed: 404 });
    const deadBattle = {
      ...run.battle,
      status: 'defeat',
      player: { ...run.battle.player, hp: 0 },
    };
    const defeated = handleBattleDefeat({ ...run, floor: 7 }, deadBattle, run.stats);
    expect(defeated.screen).toBe('result');
    expect(defeated.outcome).toBe('defeat');
    expect(defeated.player.hp).toBe(0);
  });

  it('carries over half of remaining Awakening gauge between battles (#103)', () => {
    const rng = createRng(808);
    const run = createRun({ playerName: 'DreadTest', classId: 'warrior', seed: 808 });
    const highAwakeningBattle = {
      ...run.battle,
      player: { ...run.battle.player, awakening: 81 },
    };

    const afterWin = handleBattleVictory(run, highAwakeningBattle, run.stats, rng);
    expect(afterWin.screen).toBe('reward');
    expect(afterWin.player.awakening).toBe(40);
  });
});
