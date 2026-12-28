import { resolveCard } from '../data/cards.js';
import { ENEMIES } from '../data/enemies.js';
import { CLASSES } from '../data/classes.js';
import {
  clampAbyssDepth,
  getAbyssDepthModifiers,
  isSanZeroDefeatDepth,
} from './ascension.js';
import { createCardInstance, drawCards } from './deck.js';
import {
  computeBattleStartExtraRelicEffects,
  computeBattleStartRelicBonuses,
  computeTurnStartRelicBlock,
  computeZeroCostPlayRelicBlock,
} from './relics.js';
import { shuffle } from './rng.js';
import {
  applySanityHitPenalty,
  consumeSanity,
  getAwakeningPlayBonus,
  getSanityStartStrengthBonus,
  getSanityTier,
  MAX_SANITY,
  restoreSanity,
} from './sanity.js';
import {
  recordCardPlay,
  recordDamageTaken,
  recordTurn,
  recordUltimateTriggered,
} from './stats.js';

export const AWAKENING_MAX = 100;
export const AWAKENING_ON_PLAY = 12;
export const AWAKENING_ON_HIT = 15;
export const BOSS_DREAD_AWAKENING_MULT = 0.6;

/**
 * Computes Awakening gauge gained from playing a non-ultimate card.
 * 0-cost cards grant half charge; Boss fights apply Mythos Dread (60% rate).
 */
export function computeCardAwakeningGain({
  cost = 1,
  sanity = MAX_SANITY,
  isBoss = false,
} = {}) {
  const raw = AWAKENING_ON_PLAY + getAwakeningPlayBonus(sanity);
  const costAdjusted = cost === 0 ? Math.floor(raw / 2) : raw;
  return isBoss ? Math.floor(costAdjusted * BOSS_DREAD_AWAKENING_MULT) : costAdjusted;
}

/**
 * Computes Awakening gauge gained when taking unblocked HP damage.
 */
export function computeHitAwakeningGain({ isBoss = false } = {}) {
  return isBoss ? Math.floor(AWAKENING_ON_HIT * BOSS_DREAD_AWAKENING_MULT) : AWAKENING_ON_HIT;
}

/**
 * Computes explicit card-effect Awakening gain (e.g. Madness Channel) with Boss Dread applied.
 */
export function computeCardEffectAwakeningGain(amount, isBoss = false) {
  const base = Math.max(0, amount || 0);
  return isBoss ? Math.floor(base * BOSS_DREAD_AWAKENING_MULT) : base;
}

// Re-exported from sanity.js for backward-compatible imports
export { MAX_SANITY, getSanityTier, getAwakeningPlayBonus };

export function calculateAttackDamage(baseDamage, attacker, _defender) {
  const withStrength = Math.max(0, baseDamage + (attacker.strength || 0));
  if ((attacker.weak || 0) > 0) {
    return Math.floor(withStrength * 0.75);
  }
  return withStrength;
}

/**
 * Computes real-time damage preview for a card in hand given current player/enemy state.
 */
export function previewCardDamage(cardInstance, player, enemy = {}) {
  const card = resolveCard(cardInstance);
  const { effects } = card;
  if (!effects.damage && !effects.damageFromBlock) {
    return { hasDamage: false, baseDamage: 0, previewDamage: 0, hits: 0, trend: 'normal' };
  }

  const hits = effects.hits || 1;
  const baseDamage = effects.damage || 0;
  const projectedBlock = (player?.block || 0) + (effects.block || 0);
  const rawBase = baseDamage + (effects.damageFromBlock ? projectedBlock : 0);
  const previewDamage = calculateAttackDamage(rawBase, player || {}, enemy);

  let trend = 'normal';
  if (previewDamage > baseDamage) trend = 'buffed';
  else if (previewDamage < baseDamage) trend = 'debuffed';

  return {
    hasDamage: true,
    baseDamage,
    previewDamage,
    hits,
    trend,
  };
}

function applyDamageToTarget(target, amount) {
  const blocked = Math.min(target.block, amount);
  const hpDamage = Math.max(0, amount - blocked);
  return {
    target: {
      ...target,
      block: target.block - blocked,
      hp: Math.max(0, target.hp - hpDamage),
    },
    blocked,
    hpDamage,
    totalDealt: amount,
  };
}

function tryGrantUltimate(player, hand, events, stats) {
  if (player.awakening < AWAKENING_MAX) {
    return { player, hand, events, stats };
  }
  const cls = CLASSES[player.classId];
  const ultId = cls.ultimateCardId;
  const alreadyInHand = hand.some((card) => card.cardId === ultId);
  if (alreadyInHand) {
    return {
      player: { ...player, awakening: AWAKENING_MAX },
      hand,
      events,
      stats,
    };
  }

  const ultCard = createCardInstance(ultId, false);
  return {
    player: { ...player, awakening: 0 },
    hand: [...hand, ultCard],
    events: [...events, { type: 'ultimate_granted', cardId: ultId }],
    stats: recordUltimateTriggered(stats),
  };
}

export function createBattleState({
  player,
  deck,
  enemyId,
  rng = Math.random,
  abyssDepth = 0,
}) {
  const enemyDef = ENEMIES[enemyId];
  if (!enemyDef) {
    throw new Error(`Unknown enemyId: ${enemyId}`);
  }

  const resolvedDepth = clampAbyssDepth(abyssDepth);
  const depthMod = getAbyssDepthModifiers(resolvedDepth);
  const scaledEnemyHp = Math.round(enemyDef.maxHp * depthMod.enemyHpMult);
  const enemyStartStr =
    depthMod.enemyStartStr + (enemyDef.isBoss ? depthMod.bossExtraStr : 0);

  const relics = player.relics || [];
  const { startBlock, startDraw, startAwakening, startStrength } =
    computeBattleStartRelicBonuses(relics);
  const { startEnergy, startEnemyWeak, startSanLoss } =
    computeBattleStartExtraRelicEffects(relics);

  const rawSanity = player.sanity ?? MAX_SANITY;
  // Battle-start relic SAN cost (e.g. Original Necronomicon) never drops below 1 before Turn 1
  const sanity = startSanLoss > 0 ? Math.max(1, rawSanity - startSanLoss) : rawSanity;
  const lowSanBlock = computeTurnStartRelicBlock(relics, sanity);
  const totalStartStrength = startStrength + getSanityStartStrengthBonus(sanity);

  const initialDraw = shuffle(deck, rng);
  const piles = drawCards(
    { drawPile: initialDraw, hand: [], discardPile: [] },
    player.handSize + startDraw,
    rng
  );

  return {
    turn: 1,
    status: 'ongoing',
    abyssDepth: resolvedDepth,
    player: {
      ...player,
      relics,
      sanity,
      block: startBlock + lowSanBlock,
      energy: player.maxEnergy + startEnergy,
      strength: totalStartStrength,
      weak: 0,
      poison: 0,
      retainBlockHalf: false,
      awakening: Math.min(AWAKENING_MAX, (player.awakening ?? 0) + startAwakening),
    },
    enemy: {
      id: enemyDef.id,
      sprite: enemyDef.sprite,
      isBoss: enemyDef.isBoss,
      hp: scaledEnemyHp,
      maxHp: scaledEnemyHp,
      block: 0,
      strength: enemyStartStr,
      weak: startEnemyWeak,
      poison: 0,
      pattern: enemyDef.pattern,
      intentIndex: 0,
      intent: enemyDef.pattern[0],
    },
    drawPile: piles.drawPile,
    hand: piles.hand,
    discardPile: piles.discardPile,
    exhaustPile: [],
    events: [],
  };
}

export function playCard(battle, cardUid, runStats, rng = Math.random) {
  if (battle.status !== 'ongoing') {
    return { battle, stats: runStats };
  }

  const cardIndex = battle.hand.findIndex((c) => c.uid === cardUid);
  if (cardIndex === -1) {
    return { battle, stats: runStats };
  }

  const cardInstance = battle.hand[cardIndex];
  const card = resolveCard(cardInstance);

  if (battle.player.energy < card.cost) {
    return { battle, stats: runStats };
  }

  let nextPlayer = {
    ...battle.player,
    energy: battle.player.energy - card.cost,
  };
  let nextEnemy = { ...battle.enemy };
  let nextHand = battle.hand.filter((c) => c.uid !== cardUid);
  let nextDraw = [...battle.drawPile];
  let nextDiscard = [...battle.discardPile];
  let nextExhaust = [...battle.exhaustPile];
  let events = [];

  if (card.exhaust) {
    nextExhaust.push(cardInstance);
  } else {
    nextDiscard.push(cardInstance);
  }

  const { effects } = card;
  let totalDamageDealt = 0;
  let totalBlockGained = 0;
  let totalHealDone = 0;

  // 1. Block first (so block-scaling attacks benefit immediately; includes 0-cost relic synergy)
  const zeroCostBonus = card.cost === 0 ? computeZeroCostPlayRelicBlock(nextPlayer.relics) : 0;
  const totalCardBlock = (effects.block || 0) + zeroCostBonus;
  if (totalCardBlock > 0) {
    nextPlayer.block += totalCardBlock;
    totalBlockGained += totalCardBlock;
    events.push({ type: 'player_block', amount: totalCardBlock });
  }

  // 2. Attack damage (standard or block-based)
  if (effects.damage || effects.damageFromBlock) {
    const base = (effects.damage || 0) + (effects.damageFromBlock ? nextPlayer.block : 0);
    const hits = effects.hits || 1;
    const perHit = calculateAttackDamage(base, nextPlayer, nextEnemy);

    for (let h = 0; h < hits; h += 1) {
      const outcome = applyDamageToTarget(nextEnemy, perHit);
      nextEnemy = outcome.target;
      totalDamageDealt += perHit;
      events.push({
        type: 'enemy_damaged',
        amount: perHit,
        hpDamage: outcome.hpDamage,
        blocked: outcome.blocked,
      });
    }
  }

  // 3. Buffs / Debuffs / Healing / Resource manipulation
  if (effects.strength) {
    nextPlayer.strength += effects.strength;
    events.push({ type: 'player_buff', stat: 'strength', amount: effects.strength });
  }
  if (effects.weak) {
    nextEnemy.weak += effects.weak;
    events.push({ type: 'enemy_debuff', stat: 'weak', amount: effects.weak });
  }
  if (effects.poison) {
    nextEnemy.poison += effects.poison;
    events.push({ type: 'enemy_debuff', stat: 'poison', amount: effects.poison });
  }
  if (effects.poisonMultiplier && nextEnemy.poison > 0) {
    const addedPoison = nextEnemy.poison * (effects.poisonMultiplier - 1);
    nextEnemy.poison += addedPoison;
    events.push({ type: 'enemy_debuff', stat: 'poison', amount: addedPoison });
  }
  if (effects.retainBlockHalf) {
    nextPlayer.retainBlockHalf = true;
    events.push({ type: 'player_buff', stat: 'retainBlock', amount: 1 });
  }
  if (effects.heal) {
    const before = nextPlayer.hp;
    nextPlayer.hp = Math.min(nextPlayer.maxHp, nextPlayer.hp + effects.heal);
    totalHealDone = nextPlayer.hp - before;
    if (card.id === 'sanity_tonic') {
      nextPlayer.sanity = restoreSanity(nextPlayer.sanity, 15);
    }
    if (totalHealDone > 0) {
      events.push({ type: 'player_heal', amount: totalHealDone });
    }
  }
  if (effects.energy) {
    nextPlayer.energy += effects.energy;
  }
  if (effects.sanCost) {
    nextPlayer.sanity = consumeSanity(nextPlayer.sanity, effects.sanCost);
    events.push({ type: 'player_san_loss', amount: effects.sanCost });
  }
  if (effects.sanRestore) {
    nextPlayer.sanity = restoreSanity(nextPlayer.sanity, effects.sanRestore);
  }
  if (effects.awakening) {
    const effectGain = computeCardEffectAwakeningGain(effects.awakening, nextEnemy.isBoss);
    nextPlayer.awakening = Math.min(AWAKENING_MAX, nextPlayer.awakening + effectGain);
  }
  if (effects.draw) {
    const drawn = drawCards(
      { drawPile: nextDraw, hand: nextHand, discardPile: nextDiscard },
      effects.draw,
      rng
    );
    nextDraw = drawn.drawPile;
    nextHand = drawn.hand;
    nextDiscard = drawn.discardPile;
  }

  let nextStats = recordCardPlay(runStats, card.id, {
    damageDealt: totalDamageDealt,
    blockGained: totalBlockGained,
    healDone: totalHealDone,
    currentBlock: nextPlayer.block,
  });

  // 4. Victory check
  if (nextEnemy.hp <= 0) {
    return {
      battle: {
        ...battle,
        status: 'victory',
        player: nextPlayer,
        enemy: nextEnemy,
        drawPile: nextDraw,
        hand: nextHand,
        discardPile: nextDiscard,
        exhaustPile: nextExhaust,
        events,
      },
      stats: nextStats,
    };
  }

  // 4b. High-depth (Lv3+) Madness Loss check when card SAN cost hits 0
  if (isSanZeroDefeatDepth(battle.abyssDepth || 0) && (nextPlayer.sanity ?? MAX_SANITY) <= 0) {
    return {
      battle: {
        ...battle,
        status: 'defeat',
        defeatReason: 'madness',
        player: nextPlayer,
        enemy: nextEnemy,
        drawPile: nextDraw,
        hand: nextHand,
        discardPile: nextDiscard,
        exhaustPile: nextExhaust,
        events,
      },
      stats: nextStats,
    };
  }

  // 5. Charge Awakening Gauge on non-ultimate plays (half for 0-cost, slowed by Boss Dread)
  if (card.type !== 'ultimate') {
    const gain = computeCardAwakeningGain({
      cost: card.cost,
      sanity: nextPlayer.sanity,
      isBoss: nextEnemy.isBoss,
    });
    nextPlayer = {
      ...nextPlayer,
      awakening: Math.min(AWAKENING_MAX, nextPlayer.awakening + gain),
    };
    const ultResult = tryGrantUltimate(nextPlayer, nextHand, events, nextStats);
    nextPlayer = ultResult.player;
    nextHand = ultResult.hand;
    events = ultResult.events;
    nextStats = ultResult.stats;
  }

  return {
    battle: {
      ...battle,
      player: nextPlayer,
      enemy: nextEnemy,
      drawPile: nextDraw,
      hand: nextHand,
      discardPile: nextDiscard,
      exhaustPile: nextExhaust,
      events,
    },
    stats: nextStats,
  };
}

export function endPlayerTurn(battle, runStats, rng = Math.random) {
  if (battle.status !== 'ongoing') {
    return { battle, stats: runStats };
  }

  let nextPlayer = { ...battle.player };
  let nextEnemy = { ...battle.enemy };
  let nextStats = runStats;
  let events = [];

  // Retain unused Ultimate cards in hand; discard all others
  const retainedHand = [];
  const toDiscard = [];
  for (const card of battle.hand) {
    if (resolveCard(card).type === 'ultimate') {
      retainedHand.push(card);
    } else {
      toDiscard.push(card);
    }
  }
  let nextDiscard = [...battle.discardPile, ...toDiscard];
  let nextDraw = [...battle.drawPile];

  // 1. Enemy poison tick before enemy acts
  if (nextEnemy.poison > 0) {
    const poisonDmg = nextEnemy.poison;
    nextEnemy.hp = Math.max(0, nextEnemy.hp - poisonDmg);
    nextEnemy.poison = Math.max(0, nextEnemy.poison - 1);
    events.push({ type: 'enemy_poison', amount: poisonDmg });

    if (nextEnemy.hp <= 0) {
      return {
        battle: {
          ...battle,
          status: 'victory',
          player: nextPlayer,
          enemy: nextEnemy,
          drawPile: nextDraw,
          hand: retainedHand,
          discardPile: nextDiscard,
          events,
        },
        stats: nextStats,
      };
    }
  }

  // 2. Enemy executes its telegraphed intent
  nextEnemy.block = 0;
  const intent = nextEnemy.intent;

  if (intent.block) {
    nextEnemy.block += intent.block;
    events.push({ type: 'enemy_block', amount: intent.block });
  }
  if (intent.strength) {
    nextEnemy.strength += intent.strength;
    events.push({ type: 'enemy_buff', stat: 'strength', amount: intent.strength });
  }
  if (intent.damage) {
    const hits = intent.hits || 1;
    const perHit = calculateAttackDamage(intent.damage, nextEnemy, nextPlayer);
    for (let h = 0; h < hits; h += 1) {
      const outcome = applyDamageToTarget(nextPlayer, perHit);
      nextPlayer = outcome.target;
      if (outcome.hpDamage > 0) {
        nextStats = recordDamageTaken(nextStats, outcome.hpDamage);
        const hitGain = computeHitAwakeningGain({ isBoss: nextEnemy.isBoss });
        nextPlayer.awakening = Math.min(AWAKENING_MAX, nextPlayer.awakening + hitGain);
        const sanityPenalty = applySanityHitPenalty(nextPlayer, nextEnemy.isBoss);
        nextPlayer = sanityPenalty.player;
        const depthMod = getAbyssDepthModifiers(battle.abyssDepth || 0);
        if (depthMod.extraSanLoss > 0) {
          nextPlayer = {
            ...nextPlayer,
            sanity: Math.max(0, (nextPlayer.sanity ?? MAX_SANITY) - depthMod.extraSanLoss),
          };
        }
        if (sanityPenalty.recoilDamage > 0) {
          nextStats = recordDamageTaken(nextStats, sanityPenalty.recoilDamage);
        }
      }
      events.push({
        type: 'player_damaged',
        amount: perHit,
        hpDamage: outcome.hpDamage,
        blocked: outcome.blocked,
      });
    }
  }
  if (intent.heal && nextEnemy.hp > 0) {
    nextEnemy.hp = Math.min(nextEnemy.maxHp, nextEnemy.hp + intent.heal);
    events.push({ type: 'enemy_heal', amount: intent.heal });
  }
  if (intent.weak) {
    nextPlayer.weak += intent.weak;
  }
  if (intent.poison) {
    nextPlayer.poison += intent.poison;
  }

  // 3. Player poison tick
  if (nextPlayer.hp > 0 && nextPlayer.poison > 0) {
    const pDmg = nextPlayer.poison;
    nextPlayer.hp = Math.max(0, nextPlayer.hp - pDmg);
    nextPlayer.poison = Math.max(0, nextPlayer.poison - 1);
    nextStats = recordDamageTaken(nextStats, pDmg);
    events.push({ type: 'player_poison', amount: pDmg });
  }

  // 4. Defeat check (HP <= 0, or SAN <= 0 on Abyss Depth Lv3+)
  const lostByHp = nextPlayer.hp <= 0;
  const lostByMadness =
    !lostByHp &&
    isSanZeroDefeatDepth(battle.abyssDepth || 0) &&
    (nextPlayer.sanity ?? MAX_SANITY) <= 0;
  if (lostByHp || lostByMadness) {
    return {
      battle: {
        ...battle,
        status: 'defeat',
        defeatReason: lostByMadness ? 'madness' : 'hp',
        player: nextPlayer,
        enemy: nextEnemy,
        drawPile: nextDraw,
        hand: retainedHand,
        discardPile: nextDiscard,
        events,
      },
      stats: nextStats,
    };
  }

  // 5. End-of-round decay & start next player turn
  nextPlayer.weak = Math.max(0, nextPlayer.weak - 1);
  nextEnemy.weak = Math.max(0, nextEnemy.weak - 1);
  const retainedBlock = nextPlayer.retainBlockHalf ? Math.floor(nextPlayer.block / 2) : 0;
  const turnStartRelicBlock = computeTurnStartRelicBlock(nextPlayer.relics, nextPlayer.sanity);
  nextPlayer.block = retainedBlock + turnStartRelicBlock;
  nextPlayer.retainBlockHalf = false;
  nextPlayer.energy = nextPlayer.maxEnergy;

  const nextIntentIndex = (nextEnemy.intentIndex + 1) % nextEnemy.pattern.length;
  nextEnemy.intentIndex = nextIntentIndex;
  nextEnemy.intent = nextEnemy.pattern[nextIntentIndex];

  const drawn = drawCards(
    { drawPile: nextDraw, hand: retainedHand, discardPile: nextDiscard },
    nextPlayer.handSize,
    rng
  );
  nextDraw = drawn.drawPile;
  let nextHand = drawn.hand;
  nextDiscard = drawn.discardPile;

  // Check if taking damage filled Awakening Gauge to 100%
  const ultResult = tryGrantUltimate(nextPlayer, nextHand, events, nextStats);
  nextPlayer = ultResult.player;
  nextHand = ultResult.hand;
  events = ultResult.events;
  nextStats = ultResult.stats;

  nextStats = recordTurn(nextStats);

  return {
    battle: {
      ...battle,
      turn: battle.turn + 1,
      player: nextPlayer,
      enemy: nextEnemy,
      drawPile: nextDraw,
      hand: nextHand,
      discardPile: nextDiscard,
      events,
    },
    stats: nextStats,
  };
}
