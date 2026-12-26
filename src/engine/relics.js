/**
 * Cthulhu Mythos passive relic effect calculators for battle start and victory.
 */

import { RELICS } from '../data/relics.js';
import { restoreSanity } from './sanity.js';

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
