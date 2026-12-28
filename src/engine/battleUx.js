/**
 * Pure battle UX helpers:
 * - Incoming damage penetration forecast against current player block & HP
 * - Playable-card check for End-Turn misclick guard
 * - Structured battle log summarization from combat event streams
 */

import { resolveCard } from '../data/cards.js';
import { calculateAttackDamage, previewCardDamage } from './combat.js';

const ATTACK_INTENT_KINDS = new Set([
  'attack',
  'defend_attack',
  'drain',
  'attack_poison',
  'attack_debuff',
]);

/**
 * Computes how much incoming enemy damage will be blocked vs penetrate into player HP.
 * Returns null when the enemy's next intent does not deal direct attack damage.
 */
export function calculateIncomingDamageForecast(enemy, player) {
  const intent = enemy?.intent;
  if (!intent || !ATTACK_INTENT_KINDS.has(intent.kind) || !intent.damage) {
    return null;
  }

  const perHit = calculateAttackDamage(intent.damage, enemy, player);
  const hits = intent.hits || 1;
  const totalIncoming = perHit * hits;
  const currentBlock = Math.max(0, player?.block || 0);
  const blocked = Math.min(currentBlock, totalIncoming);
  const unblocked = Math.max(0, totalIncoming - blocked);
  const currentHp = Math.max(0, player?.hp || 0);

  return {
    perHit,
    hits,
    totalIncoming,
    blocked,
    unblocked,
    isFullyBlocked: unblocked === 0,
    isLethal: unblocked > 0 && unblocked >= currentHp,
  };
}

/**
 * Computes projected enemy HP/block reduction when hovering or focusing an attack card in hand.
 * Returns null when the card deals no direct damage or enemy is already defeated.
 */
export function calculateEnemyHpPreview(cardInstance, player, enemy) {
  if (!cardInstance || !enemy || (enemy.hp || 0) <= 0) {
    return null;
  }

  const preview = previewCardDamage(cardInstance, player, enemy);
  if (!preview.hasDamage) {
    return null;
  }

  const hits = preview.hits || 1;
  const totalDamage = preview.previewDamage * hits;
  if (totalDamage <= 0) {
    return null;
  }

  const enemyBlock = Math.max(0, enemy.block || 0);
  const blocked = Math.min(enemyBlock, totalDamage);
  const remainingBlock = Math.max(0, enemyBlock - blocked);
  const hpDamage = Math.max(0, totalDamage - blocked);
  const projectedHp = Math.max(0, enemy.hp - hpDamage);
  const isLethal = enemy.hp > 0 && projectedHp === 0;

  return {
    totalDamage,
    perHit: preview.previewDamage,
    hits,
    blocked,
    remainingBlock,
    hpDamage,
    projectedHp,
    isLethal,
  };
}

/**
 * Returns true if the player has at least one playable card in hand for their current energy.
 */
export function hasPlayableCardInHand(hand = [], energy = 0) {
  return hand.some((cardInst) => resolveCard(cardInst).cost <= energy);
}

/**
 * Converts a battle turn's event list into compact structured entries for the battle log drawer.
 */
export function summarizeBattleEvents(events = [], turn = 1) {
  if (!Array.isArray(events) || events.length === 0) return [];

  const entries = [];
  let enemyDmgTotal = 0;
  let playerIncomingTotal = 0;
  let playerHpLostTotal = 0;

  for (const ev of events) {
    if (ev.type === 'enemy_damaged') {
      enemyDmgTotal += ev.amount || 0;
    } else if (ev.type === 'player_damaged') {
      playerIncomingTotal += ev.amount || 0;
      playerHpLostTotal += ev.hpDamage || 0;
    } else if (ev.type === 'player_block' && ev.amount > 0) {
      entries.push({ turn, kind: 'block', key: 'battle.log.playerBlock', params: { amount: ev.amount } });
    } else if (ev.type === 'player_heal' && ev.amount > 0) {
      entries.push({ turn, kind: 'heal', key: 'battle.log.playerHeal', params: { amount: ev.amount } });
    } else if (ev.type === 'player_san_loss' && ev.amount > 0) {
      entries.push({ turn, kind: 'san', key: 'battle.log.playerSanLoss', params: { amount: ev.amount } });
    } else if (ev.type === 'enemy_poison' && ev.amount > 0) {
      entries.push({ turn, kind: 'poison', key: 'battle.log.enemyPoison', params: { amount: ev.amount } });
    } else if (ev.type === 'player_poison' && ev.amount > 0) {
      entries.push({ turn, kind: 'danger', key: 'battle.log.playerPoison', params: { amount: ev.amount } });
    } else if (ev.type === 'ultimate_granted') {
      entries.push({ turn, kind: 'ult', key: 'battle.log.ultimate', params: { cardId: ev.cardId } });
    }
  }

  if (enemyDmgTotal > 0) {
    entries.unshift({
      turn,
      kind: 'attack',
      key: 'battle.log.enemyDamaged',
      params: { amount: enemyDmgTotal },
    });
  }

  if (playerIncomingTotal > 0) {
    entries.push(
      playerHpLostTotal > 0
        ? {
            turn,
            kind: 'danger',
            key: 'battle.log.playerHit',
            params: { hpLost: playerHpLostTotal, total: playerIncomingTotal },
          }
        : {
            turn,
            kind: 'block',
            key: 'battle.log.playerBlockedAll',
            params: { total: playerIncomingTotal },
          }
    );
  }

  return entries;
}
