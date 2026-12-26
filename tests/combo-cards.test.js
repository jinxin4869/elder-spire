import { describe, expect, it } from 'vitest';
import { CARDS, resolveCard } from '../src/data/cards.js';
import { createBattleState, endPlayerTurn, playCard } from '../src/engine/combat.js';
import { createCardInstance } from '../src/engine/deck.js';
import { createRng } from '../src/engine/rng.js';
import { createRunStats } from '../src/engine/stats.js';
import { resolveCardVfx } from '../src/engine/vfx.js';

function makePlayer(classId, overrides = {}) {
  return {
    name: 'ComboTester',
    classId,
    sprite: classId,
    hp: 50,
    maxHp: 50,
    maxEnergy: 3,
    handSize: 5,
    awakening: 0,
    sanity: 100,
    relics: [],
    ...overrides,
  };
}

describe('Class combo cards & extended combat effects', () => {
  it('executes Warrior Strength + 3-hit flurry combo (blood_war_cry + furious_flurry)', () => {
    const cry = createCardInstance('blood_war_cry', false);
    const flurry = createCardInstance('furious_flurry', false);
    const extra = createCardInstance('strike', false);
    const battle = createBattleState({
      player: makePlayer('warrior', { handSize: 2 }),
      deck: [cry, flurry, extra],
      enemyId: 'shoggoth',
      rng: createRng(1),
    });

    // Ensure both combo cards are in hand
    battle.hand = [cry, flurry];
    battle.drawPile = [extra];

    const afterCry = playCard(battle, cry.uid, createRunStats(), createRng(2));
    expect(afterCry.battle.player.strength).toBe(2);
    expect(afterCry.battle.hand.some((c) => c.uid === extra.uid)).toBe(true);

    // Furious Flurry: (3 + 2 STR) * 3 hits = 15 damage
    const afterFlurry = playCard(afterCry.battle, flurry.uid, afterCry.stats, createRng(3));
    expect(afterFlurry.battle.enemy.hp).toBe(battle.enemy.maxHp - 15);
    expect(afterFlurry.battle.events.filter((e) => e.type === 'enemy_damaged')).toHaveLength(3);
  });

  it('executes Occultist poison amplification combo (forbidden_chant + miasma_surge / upgraded 3x)', () => {
    const chant = createCardInstance('forbidden_chant', false); // 0 cost, +1 draw, +2 poison
    const surge = createCardInstance('miasma_surge', false); // 2x poison, exhaust
    const surgePlus = createCardInstance('miasma_surge', true); // 3x poison, exhaust
    const filler = createCardInstance('ward', false);

    const battle = createBattleState({
      player: makePlayer('occultist'),
      deck: [chant, surge, surgePlus, filler],
      enemyId: 'shoggoth',
      rng: createRng(10),
    });
    battle.hand = [chant, surge, surgePlus];
    battle.drawPile = [filler];

    // Miasma surge on 0 poison stays 0 (verify safety first on a clone)
    const zeroCheck = playCard(
      { ...battle, hand: [surge] },
      surge.uid,
      createRunStats(),
      createRng(11)
    );
    expect(zeroCheck.battle.enemy.poison).toBe(0);

    // 0-cost Forbidden Chant draws 1 card and applies 2 poison
    const afterChant = playCard(battle, chant.uid, createRunStats(), createRng(12));
    expect(afterChant.battle.player.energy).toBe(3);
    expect(afterChant.battle.enemy.poison).toBe(2);
    expect(afterChant.battle.hand.some((c) => c.uid === filler.uid)).toBe(true);

    // Miasma Surge doubles 2 -> 4 and exhausts
    const afterSurge = playCard(afterChant.battle, surge.uid, afterChant.stats, createRng(13));
    expect(afterSurge.battle.enemy.poison).toBe(4);
    expect(afterSurge.battle.exhaustPile.some((c) => c.uid === surge.uid)).toBe(true);

    // Upgraded Miasma Surge+ triples 4 -> 12
    const afterSurgePlus = playCard(
      afterSurge.battle,
      surgePlus.uid,
      afterSurge.stats,
      createRng(14)
    );
    expect(afterSurgePlus.battle.enemy.poison).toBe(12);
    expect(resolveCardVfx({ card: resolveCard(surge), classId: 'occultist' })[0].kind).toBe(
      'miasma'
    );
  });

  it('retains half of remaining Block into next turn via Warden enduring_ward and resets flag afterward', () => {
    const ward = createCardInstance('enduring_ward', true); // +12 block, retain half
    const hammer = createCardInstance('sigil_hammer', false); // 5 dmg, +5 block, 1 weak

    const battle = createBattleState({
      player: makePlayer('warden'),
      deck: [ward, hammer, createCardInstance('elder_ward'), createCardInstance('elder_ward')],
      enemyId: 'deep_one', // turn 1 intent deals 6 damage -> reduced by weak to 4
      rng: createRng(20),
    });
    battle.hand = [ward, hammer];

    const afterWard = playCard(battle, ward.uid, createRunStats(), createRng(21));
    expect(afterWard.battle.player.block).toBe(12);
    expect(afterWard.battle.player.retainBlockHalf).toBe(true);

    const afterHammer = playCard(afterWard.battle, hammer.uid, afterWard.stats, createRng(22));
    expect(afterHammer.battle.player.block).toBe(17);
    expect(afterHammer.battle.enemy.weak).toBe(1);

    // Enemy attacks for floor(6 * 0.75) = 4 damage -> 17 - 4 = 13 remaining -> floor(13 / 2) = 6 carried over!
    const afterTurn1 = endPlayerTurn(afterHammer.battle, afterHammer.stats, createRng(23));
    expect(afterTurn1.battle.player.hp).toBe(50);
    expect(afterTurn1.battle.player.block).toBe(6);
    expect(afterTurn1.battle.player.retainBlockHalf).toBe(false);

    // Next turn without playing enduring_ward resets block back to 0
    const afterTurn2 = endPlayerTurn(afterTurn1.battle, afterTurn1.stats, createRng(24));
    expect(afterTurn2.battle.player.block).toBe(0);

    // Verify all 6 new combo cards exist with upgraded definitions
    for (const id of [
      'blood_war_cry',
      'furious_flurry',
      'miasma_surge',
      'forbidden_chant',
      'enduring_ward',
      'sigil_hammer',
    ]) {
      expect(CARDS[id]).toBeDefined();
      expect(CARDS[id].upgraded).toBeDefined();
    }
  });
});
