import { describe, expect, it } from 'vitest';
import {
  applyCampRest,
  applyCampUpgrade,
  createRun,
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

    // Win 1F -> Reward
    run = handleBattleVictory(run, run.battle, run.stats, rng);
    expect(run.screen).toBe('reward');
    expect(run.rewardChoices).toHaveLength(3);

    // Pick card -> 2F battle
    const chosen = run.rewardChoices[0];
    run = pickRewardCard(run, chosen, rng);
    expect(run.floor).toBe(2);
    expect(run.screen).toBe('battle');
    expect(run.deck).toHaveLength(11);

    // Win 2F -> Reward -> Skip -> 3F Camp
    run = handleBattleVictory(run, run.battle, run.stats, rng);
    run = pickRewardCard(run, null, rng);
    expect(run.floor).toBe(3);
    expect(run.screen).toBe('camp');

    // Camp rest heals and advances to 4F
    run.player.hp = 20;
    run = applyCampRest(run, rng);
    expect(run.floor).toBe(4);
    expect(run.screen).toBe('battle');
    expect(run.player.hp).toBeGreaterThan(20);
  });

  it('upgrades a deck card at camp and advances to next floor', () => {
    const rng = createRng(55);
    const run = createRun({ playerName: 'Tank', classId: 'warden', seed: 55 });
    const targetUid = run.deck[0].uid;
    const afterUpgrade = applyCampUpgrade({ ...run, floor: 3, screen: 'camp' }, targetUid, rng);
    expect(afterUpgrade.floor).toBe(4);
    expect(afterUpgrade.deck[0].upgraded).toBe(true);
  });

  it('triggers victory screen when clearing the final floor (15F)', () => {
    const rng = createRng(999);
    const run = createRun({ playerName: 'Hero', classId: 'warrior', seed: 999 });
    const finalWin = handleBattleVictory(
      { ...run, floor: TOTAL_FLOORS },
      run.battle,
      run.stats,
      rng
    );
    expect(finalWin.screen).toBe('result');
    expect(finalWin.outcome).toBe('victory');
  });
});
