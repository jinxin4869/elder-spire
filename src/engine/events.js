import { CARDS, getDraftPoolForClass } from '../data/cards.js';
import { STORY_EVENTS } from '../data/events.js';
import { isSanZeroDefeatDepth } from './ascension.js';
import { AWAKENING_MAX } from './combat.js';
import {
  addOrReplaceDeckCard,
  getUpgradableCards,
  isDeckFull,
  upgradeDeckCard,
} from './deck.js';
import { pickRandom } from './rng.js';
import { consumeSanity, MAX_SANITY, restoreSanity } from './sanity.js';

/**
 * Pure-JS resolution engine for Cthulhu Mythos story events.
 * Applies HP changes, rare card grants, deck compression, upgrades, and awakening boosts.
 */
export function resolveStoryEventChoice(run, eventId, choiceId, rng = Math.random) {
  const eventDef = STORY_EVENTS[eventId];
  if (!eventDef) {
    throw new Error(`Unknown eventId: ${eventId}`);
  }
  const choice = eventDef.choices.find((c) => c.id === choiceId);
  if (!choice) {
    throw new Error(`Unknown choiceId: ${choiceId} for event ${eventId}`);
  }

  let nextPlayer = { ...run.player };
  let nextDeck = [...run.deck];
  const summary = {
    hpDelta: 0,
    sanDelta: 0,
    addedCardId: null,
    upgradedCardId: null,
    removedCardId: null,
    awakeningDelta: 0,
  };

  if (choice.hpDelta) {
    const before = nextPlayer.hp;
    // Event HP cost never drops player below 1 HP
    const target =
      choice.hpDelta < 0
        ? Math.max(1, nextPlayer.hp + choice.hpDelta)
        : Math.min(nextPlayer.maxHp, nextPlayer.hp + choice.hpDelta);
    nextPlayer.hp = target;
    summary.hpDelta = target - before;
  }

  if (choice.sanDelta) {
    const beforeSan = nextPlayer.sanity ?? MAX_SANITY;
    const rawNextSan =
      choice.sanDelta < 0
        ? consumeSanity(beforeSan, Math.abs(choice.sanDelta))
        : restoreSanity(beforeSan, choice.sanDelta);
    // On Depth Lv3+, event SAN loss never drops below 1 to prevent sudden non-combat loss
    const nextSan =
      choice.sanDelta < 0 && isSanZeroDefeatDepth(run.abyssDepth || 0)
        ? Math.max(1, rawNextSan)
        : rawNextSan;
    nextPlayer.sanity = nextSan;
    summary.sanDelta = nextSan - beforeSan;
  }

  if (choice.awakeningDelta) {
    const before = nextPlayer.awakening || 0;
    const nextAwakening = Math.min(AWAKENING_MAX, before + choice.awakeningDelta);
    nextPlayer.awakening = nextAwakening;
    summary.awakeningDelta = nextAwakening - before;
  }

  if (choice.grantRare) {
    const pool = getDraftPoolForClass(nextPlayer.classId);
    const rares = pool.filter((id) => CARDS[id]?.rarity === 'rare');
    const chosenId = pickRandom(rares.length ? rares : pool, rng);
    if (chosenId) {
      let replaceUid = null;
      if (isDeckFull(nextDeck)) {
        const starter = nextDeck.find((c) => CARDS[c.cardId]?.rarity === 'starter');
        replaceUid = (starter || nextDeck[0])?.uid || null;
      }
      nextDeck = addOrReplaceDeckCard(nextDeck, chosenId, replaceUid);
      summary.addedCardId = chosenId;
    }
  }

  if (choice.upgradeRandom) {
    const upgradable = getUpgradableCards(nextDeck);
    const targetCard = pickRandom(upgradable, rng);
    if (targetCard) {
      nextDeck = upgradeDeckCard(nextDeck, targetCard.uid);
      summary.upgradedCardId = targetCard.cardId;
    }
  }

  if (choice.removeStarter && nextDeck.length > 5) {
    const starterIdx = nextDeck.findIndex((c) => CARDS[c.cardId]?.rarity === 'starter');
    const removeIdx = starterIdx !== -1 ? starterIdx : 0;
    const [removed] = nextDeck.splice(removeIdx, 1);
    summary.removedCardId = removed.cardId;
  }

  return {
    run: {
      ...run,
      player: nextPlayer,
      deck: nextDeck,
    },
    summary,
  };
}
