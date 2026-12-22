import { describe, expect, it } from 'vitest';
import { CARDS } from '../src/data/cards.js';
import {
  createStarterDeck,
  drawCards,
  generateDraftChoices,
  upgradeDeckCard,
} from '../src/engine/deck.js';
import { createRng } from '../src/engine/rng.js';

describe('deck engine', () => {
  it('builds a 10-card starter deck for each class', () => {
    expect(createStarterDeck('warrior')).toHaveLength(10);
    expect(createStarterDeck('occultist')).toHaveLength(10);
    expect(createStarterDeck('warden')).toHaveLength(10);
  });

  it('reshuffles discard pile when draw pile runs out', () => {
    const deck = createStarterDeck('warrior');
    const result = drawCards(
      {
        drawPile: deck.slice(0, 2),
        hand: [],
        discardPile: deck.slice(2, 6),
      },
      5,
      createRng(7)
    );
    expect(result.hand).toHaveLength(5);
    expect(result.drawPile).toHaveLength(1);
    expect(result.discardPile).toHaveLength(0);
  });

  it('upgrades a specific card instance without mutating original deck', () => {
    const deck = createStarterDeck('warden');
    const target = deck[0];
    const upgradedDeck = upgradeDeckCard(deck, target.uid);
    expect(deck[0].upgraded).toBe(false);
    expect(upgradedDeck[0].upgraded).toBe(true);
  });

  it('drafts 3 unique cards with at least one class-specific card', () => {
    const choices = generateDraftChoices('occultist', createRng(2026), 3);
    expect(choices).toHaveLength(3);
    expect(new Set(choices).size).toBe(3);
    expect(choices.some((id) => CARDS[id].classPool === 'occultist')).toBe(true);
  });
});
