import { describe, expect, it } from 'vitest';
import {
  AWAKENING_MAX,
  AWAKENING_ON_HIT,
  AWAKENING_ON_PLAY,
  calculateAttackDamage,
  createBattleState,
  endPlayerTurn,
  playCard,
  previewCardDamage,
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

  it('prevents playing a card when energy is insufficient', () => {
    const heavy = createCardInstance('heavy_slash'); // cost 2
    const battle = createBattleState({
      player: makePlayer('warrior', { maxEnergy: 1 }),
      deck: [heavy],
      enemyId: 'deep_one',
      rng: createRng(12),
    });

    const { battle: next, stats } = playCard(battle, heavy.uid, createRunStats(), createRng(13));
    expect(next).toBe(battle);
    expect(stats.cardsPlayed).toBe(0);
  });

  it('applies strength and weak (0.75x floored) accurately to attack damage', () => {
    expect(calculateAttackDamage(10, { strength: 2, weak: 0 }, {})).toBe(12);
    expect(calculateAttackDamage(10, { strength: 0, weak: 1 }, {})).toBe(7);
    expect(calculateAttackDamage(10, { strength: 2, weak: 2 }, {})).toBe(9);
  });

  it('resolves multi-hit attacks, exhaust piles, and HP heal caps', () => {
    const twin = createCardInstance('twin_strike'); // 4 x 2
    const tonic = createCardInstance('sanity_tonic'); // heal 8, block 5, exhaust
    const battle = createBattleState({
      player: makePlayer('warrior', { hp: 46, maxHp: 50 }),
      deck: [twin, tonic],
      enemyId: 'shoggoth',
      rng: createRng(21),
    });

    const afterTwin = playCard(battle, twin.uid, createRunStats(), createRng(22));
    expect(afterTwin.battle.enemy.hp).toBe(battle.enemy.maxHp - 8);
    expect(afterTwin.battle.events.filter((e) => e.type === 'enemy_damaged')).toHaveLength(2);

    const afterTonic = playCard(afterTwin.battle, tonic.uid, afterTwin.stats, createRng(23));
    expect(afterTonic.battle.player.hp).toBe(50); // capped at maxHp
    expect(afterTonic.battle.player.block).toBe(5);
    expect(afterTonic.battle.exhaustPile.some((c) => c.uid === tonic.uid)).toBe(true);
    expect(afterTonic.battle.discardPile.some((c) => c.uid === tonic.uid)).toBe(false);
  });

  it('grants the class Ultimate card immediately when Awakening hits 100% from card play', () => {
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

  it('grants the class Ultimate card when taking HP damage pushes Awakening to 100%', () => {
    const battle = createBattleState({
      player: makePlayer('warrior', { awakening: AWAKENING_MAX - AWAKENING_ON_HIT }),
      deck: createStarterDeck('warrior'),
      enemyId: 'deep_one', // turn 1 intent deals 6 damage
      rng: createRng(30),
    });

    const { battle: next, stats } = endPlayerTurn(battle, createRunStats(), createRng(31));
    expect(next.player.hp).toBe(44);
    expect(next.player.awakening).toBe(0);
    expect(next.hand.some((c) => c.cardId === 'ult_eldritch_cleave')).toBe(true);
    expect(stats.ultimatesTriggered).toBe(1);
    expect(stats.totalDamageTaken).toBe(6);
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

    expect(afterEnd.battle.enemy.hp).toBe(battle.enemy.maxHp - 3);
    expect(afterEnd.battle.enemy.poison).toBe(2);
    expect(afterEnd.battle.player.hp).toBe(49);
    expect(afterEnd.battle.turn).toBe(2);
    expect(afterEnd.battle.hand.some((c) => c.uid === ult.uid)).toBe(true);
  });

  it('triggers victory when enemy dies from poison tick before attacking', () => {
    const battle = createBattleState({
      player: makePlayer('occultist'),
      deck: createStarterDeck('occultist'),
      enemyId: 'deep_one',
      rng: createRng(40),
    });
    battle.enemy.hp = 3;
    battle.enemy.poison = 4;

    const { battle: next } = endPlayerTurn(battle, createRunStats(), createRng(41));
    expect(next.status).toBe('victory');
    expect(next.player.hp).toBe(50);
  });

  it('previews dynamic damage reflecting strength, weak, and current block', () => {
    const strike = createCardInstance('strike');
    const bash = createCardInstance('shield_bash');
    const guard = createCardInstance('guard');

    const buffed = previewCardDamage(strike, { strength: 3, weak: 0, block: 0 });
    expect(buffed.previewDamage).toBe(9);
    expect(buffed.trend).toBe('buffed');

    const debuffed = previewCardDamage(strike, { strength: 0, weak: 2, block: 0 });
    expect(debuffed.previewDamage).toBe(4);
    expect(debuffed.trend).toBe('debuffed');

    const blockScaled = previewCardDamage(bash, { strength: 0, weak: 0, block: 12 });
    expect(blockScaled.previewDamage).toBe(14);
    expect(blockScaled.trend).toBe('buffed');

    const nonAttack = previewCardDamage(guard, { strength: 5, weak: 0, block: 10 });
    expect(nonAttack.hasDamage).toBe(false);
  });

  it('triggers defeat when player HP drops to 0 on enemy turn', () => {
    const battle = createBattleState({
      player: makePlayer('warrior', { hp: 4 }),
      deck: createStarterDeck('warrior'),
      enemyId: 'deep_one',
      rng: createRng(50),
    });

    const { battle: next } = endPlayerTurn(battle, createRunStats(), createRng(51));
    expect(next.status).toBe('defeat');
    expect(next.player.hp).toBe(0);
  });
});
