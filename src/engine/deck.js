import { CLASSES } from '../data/classes.js';
import { CARDS, getDraftPoolForClass } from '../data/cards.js';
import { pickUnique, shuffle } from './rng.js';

let uidSeq = 1;

export const MAX_DECK_SIZE = 18;

export function isDeckFull(deck, maxDeckSize = MAX_DECK_SIZE) {
  return (deck?.length || 0) >= maxDeckSize;
}

export function addOrReplaceDeckCard(
  deck,
  newCardId,
  replaceUid = null,
  maxDeckSize = MAX_DECK_SIZE
) {
  const newInst = createCardInstance(newCardId, false);
  if (replaceUid) {
    const idx = deck.findIndex((c) => c.uid === replaceUid);
    if (idx !== -1) {
      const next = [...deck];
      next[idx] = newInst;
      return next;
    }
  }
  if (deck.length < maxDeckSize) {
    return [...deck, newInst];
  }
  return deck;
}

export function createCardInstance(cardId, upgraded = false) {
  if (!CARDS[cardId]) {
    throw new Error(`Cannot create instance for unknown cardId: ${cardId}`);
  }
  const uid = `card_${uidSeq}`;
  uidSeq += 1;
  return { uid, cardId, upgraded };
}

export function createStarterDeck(classId) {
  const cls = CLASSES[classId];
  if (!cls) {
    throw new Error(`Unknown classId: ${classId}`);
  }
  return cls.starterDeck.map((cardId) => createCardInstance(cardId, false));
}

export function upgradeDeckCard(deck, uid) {
  return deck.map((card) =>
    card.uid === uid && CARDS[card.cardId]?.upgraded
      ? { ...card, upgraded: true }
      : card
  );
}

export function getUpgradableCards(deck) {
  return deck.filter((card) => !card.upgraded && Boolean(CARDS[card.cardId]?.upgraded));
}

/**
 * Draws `count` cards from drawPile into hand, reshuffling discardPile if needed.
 */
export function drawCards({ drawPile, hand, discardPile }, count, rng = Math.random, maxHand = 8) {
  let nextDraw = [...drawPile];
  let nextHand = [...hand];
  let nextDiscard = [...discardPile];

  for (let i = 0; i < count; i += 1) {
    if (nextHand.length >= maxHand) break;
    if (nextDraw.length === 0) {
      if (nextDiscard.length === 0) break;
      nextDraw = shuffle(nextDiscard, rng);
      nextDiscard = [];
    }
    const [top, ...rest] = nextDraw;
    nextDraw = rest;
    nextHand.push(top);
  }

  return {
    drawPile: nextDraw,
    hand: nextHand,
    discardPile: nextDiscard,
  };
}

/**
 * Generates 3 unique card IDs for post-battle draft, favoring at least one class card.
 */
export function generateDraftChoices(classId, rng = Math.random, count = 3) {
  const fullPool = getDraftPoolForClass(classId);
  const classSpecific = fullPool.filter((id) => CARDS[id].classPool === classId);
  const picked = [];

  if (classSpecific.length > 0 && count > 0) {
    const [first] = pickUnique(classSpecific, 1, rng);
    if (first) picked.push(first);
  }

  const remainingPool = fullPool.filter((id) => !picked.includes(id));
  const rest = pickUnique(remainingPool, count - picked.length, rng);
  return shuffle([...picked, ...rest], rng);
}

/**
 * Returns a spoiler-safe sorted copy of the draw pile (by cardId, upgraded, uid)
 * so inspecting the draw pile does not leak upcoming draw order.
 */
export function sortDrawPileForView(cards = []) {
  return [...cards].sort((a, b) => {
    const idCmp = a.cardId.localeCompare(b.cardId);
    if (idCmp !== 0) return idCmp;
    if (Boolean(a.upgraded) !== Boolean(b.upgraded)) {
      return a.upgraded ? -1 : 1;
    }
    return String(a.uid).localeCompare(String(b.uid));
  });
}
