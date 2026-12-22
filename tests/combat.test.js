import { describe, expect, it } from 'vitest';
import {
  AWAKENING_MAX,
  AWAKENING_ON_PLAY,
  createBattleState,
  endPlayerTurn,
  playCard,
} from '../src/engine/combat.js';
import { createCardInstance, createStarterDeck } from '../src/engine/deck.js';
import { createRng } from '../src/engine/rng.js';
import { createRunStats } from '../src/engine/stats.js';

function makePlayer(classId = 'warrior', overrides = {}) {
  return {
    name: 'Arthur',
    classId,
    sprite: classId,
    hp: 50,
    maxHp: 50,
    maxEnergy: 3,
    handSize: 5,
    awakening: 0,
    ...overrides,
  };
}

describe('combat engine', () => {
  it('deals damage, deducts energy, and records card damage stats', () => {
    const deck = createStarterDeck('warrior');
    const battle = createBattleState({
      player: makePlayer('warrior'),
      deck,
      enemyId: 'deep_one',
      rng: createRng(1),
    });

    const strike = battle.hand.find((c) => c.cardId === 'strike');
    expect(strike).toBeDefined();

    const { battle: next, stats } = playCard(battle, strike.uid, createRunStats(), createRng(2));
    expect(next.player.energy).toBe(2);
    expect(next.enemy.hp).toBe(battle.enemy.maxHp - 6);
    expect(next.player.awakening).toBe(AWAKENING_ON_PLAY);
    expect(stats.totalDamageDealt).toBe(6);
    expect(stats.byCard.strike.damageDealt).toBe(6);
  });

  it('grants the class Ultimate card immediately when Awakening hits 100%', () => {
    const card = createCardInstance('strike');
    const battle = createBattleState({
      player: makePlayer('occultist', { awakening: AWAKENING_MAX - AWAKENING_ON_PLAY }),
      deck: [card, createCardInstance('ward'), createCardInstance('ward')],
      enemyId: 'shoggoth',
      rng: createRng(10),
    });

    const { battle: next, stats } = playCard(battle, card.uid, createRunStats(), createRng(11));
    expect(next.player.awakening).toBe(0);
    expect(next.hand.some((c) => c.cardId === 'ult_starfall_rite')).toBe(true);
    expect(next.events.some((e) => e.type === 'ultimate_granted')).toBe(true);
    expect(stats.ultimatesTriggered).toBe(1);
  });

  it('scales block-based attacks using current player block (Warden Shield Bash)', () => {
    const ward = createCardInstance('elder_ward');
    const bash = createCardInstance('shield_bash');
    const battle = createBattleState({
      player: makePlayer('warden'),
      deck: [ward, bash],
      enemyId: 'shoggoth',
      rng: createRng(3),
    });

    let res = playCard(battle, ward.uid, createRunStats(), createRng(4));
    expect(res.battle.player.block).toBe(6);

    res = playCard(res.battle, bash.uid, res.stats, createRng(5));
    // 6 block + 2 base damage = 8 damage
    expect(res.battle.enemy.hp).toBe(battle.enemy.maxHp - 8);
  });

  it('processes enemy turn, poison tick, block absorption, and retains unused Ultimate', () => {
    const ult = createCardInstance('ult_eldritch_cleave');
    const guard = createCardInstance('guard');
    const battle = createBattleState({
      player: makePlayer('warrior'),
      deck: [guard, createCardInstance('strike'), createCardInstance('strike')],
      enemyId: 'deep_one',
      rng: createRng(8),
    });

    battle.hand.push(ult);
    battle.enemy.poison = 3;

    const afterGuard = playCard(battle, guard.uid, createRunStats(), createRng(9));
    const afterEnd = endPlayerTurn(afterGuard.battle, afterGuard.stats, createRng(10));

    // Poison dealt 3 damage before enemy attacked (Deep One deals 6, 5 blocked => 1 HP damage)
    expect(afterEnd.battle.enemy.hp).toBe(battle.enemy.maxHp - 3);
    expect(afterEnd.battle.enemy.poison).toBe(2);
    expect(afterEnd.battle.player.hp).toBe(49);
    expect(afterEnd.battle.turn).toBe(2);
    expect(afterEnd.battle.hand.some((c) => c.uid === ult.uid)).toBe(true);
  });
});
