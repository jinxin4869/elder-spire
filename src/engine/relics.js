/**
 * Cthulhu Mythos passive relic effect calculators for battle start, turns, card plays, victory, and drops.
 */

import { RELIC_IDS, RELICS } from '../data/relics.js';
import { pickRandom } from './rng.js';
import { getSanityTier, restoreSanity } from './sanity.js';

export function computeBattleStartRelicBonuses(relicIds = []) {
  let startBlock = 0;
  let startDraw = 0;
  let startAwakening = 0;
  let startStrength = 0;

  for (const relicId of relicIds) {
    const relic = RELICS[relicId];
    if (!relic) continue;
    startBlock += relic.startBlock || 0;
    startDraw += relic.startDraw || 0;
    startAwakening += relic.startAwakening || 0;
    startStrength += relic.startStrength || 0;
  }

  return {
    startBlock,
    startDraw,
    startAwakening,
    startStrength,
  };
}

export function computeBattleStartExtraRelicEffects(relicIds = []) {
  let startEnergy = 0;
  let startEnemyWeak = 0;
  let startSanLoss = 0;

  for (const relicId of relicIds) {
    const relic = RELICS[relicId];
    if (!relic) continue;
    startEnergy += relic.startEnergy || 0;
    startEnemyWeak += relic.startEnemyWeak || 0;
    startSanLoss += relic.startSanLoss || 0;
  }

  return { startEnergy, startEnemyWeak, startSanLoss };
}

export function computeTurnStartRelicBlock(relicIds = [], sanity = 100) {
  const tier = getSanityTier(sanity);
  if (tier === 'lucid') return 0;

  let bonusBlock = 0;
  for (const relicId of relicIds) {
    const relic = RELICS[relicId];
    if (!relic) continue;
    bonusBlock += relic.lowSanTurnBlock || 0;
  }
  return bonusBlock;
}

export function computeZeroCostPlayRelicBlock(relicIds = []) {
  let bonusBlock = 0;
  for (const relicId of relicIds) {
    const relic = RELICS[relicId];
    if (!relic) continue;
    bonusBlock += relic.zeroCostPlayBlock || 0;
  }
  return bonusBlock;
}

export function pickBossDropRelic(ownedRelics = [], scenarioId = 'elder_spire', rng = Math.random) {
  const owned = new Set(ownedRelics || []);
  const available = RELIC_IDS.filter(
    (id) => !owned.has(id) && !RELICS[id]?.requiresTruthClear
  );
  if (!available.length) return null;

  const scenarioExclusive = available.filter(
    (id) => RELICS[id]?.scenarioId && RELICS[id].scenarioId === scenarioId
  );
  if (scenarioExclusive.length > 0) {
    return pickRandom(scenarioExclusive, rng);
  }

  // Prefer shared relics or any remaining relic
  const sharedOrOther = available.filter((id) => !RELICS[id]?.scenarioId);
  return pickRandom(sharedOrOther.length > 0 ? sharedOrOther : available, rng);
}

export function applyVictoryRelics(player) {
  let updatedPlayer = player;

  for (const relicId of updatedPlayer.relics || []) {
    const relic = RELICS[relicId];
    if (!relic) continue;

    if (relic.victoryHeal) {
      updatedPlayer = {
        ...updatedPlayer,
        hp: Math.min(updatedPlayer.maxHp, updatedPlayer.hp + relic.victoryHeal),
      };
    }

    if (relic.victorySanity) {
      updatedPlayer = {
        ...updatedPlayer,
        sanity: restoreSanity(updatedPlayer.sanity, relic.victorySanity),
      };
    }
  }

  return updatedPlayer;
}
