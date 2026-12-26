import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RewardScreen from '../src/components/RewardScreen.jsx';
import {
  addOrReplaceDeckCard,
  createCardInstance,
  isDeckFull,
  MAX_DECK_SIZE,
} from '../src/engine/deck.js';
import { resolveStoryEventChoice } from '../src/engine/events.js';
import { createRng } from '../src/engine/rng.js';
import { createRun, pickRewardCard } from '../src/engine/run.js';

function makeFullDeck(size = MAX_DECK_SIZE) {
  return Array.from({ length: size }, (_, i) =>
    createCardInstance(i % 2 === 0 ? 'strike' : 'guard', false)
  );
}

describe('Deck cap (MAX_DECK_SIZE = 18) & swap mechanics', () => {
  it('enforces MAX_DECK_SIZE when adding cards and supports replacing an existing card', () => {
    const fullDeck = makeFullDeck();
    expect(isDeckFull(fullDeck)).toBe(true);

    // Without replaceUid on a full deck, deck does not exceed MAX_DECK_SIZE
    const unchanged = addOrReplaceDeckCard(fullDeck, 'heavy_slash');
    expect(unchanged).toHaveLength(MAX_DECK_SIZE);

    // With replaceUid, swaps target card while keeping length at MAX_DECK_SIZE
    const targetUid = fullDeck[0].uid;
    const swapped = addOrReplaceDeckCard(fullDeck, 'heavy_slash', targetUid);
    expect(swapped).toHaveLength(MAX_DECK_SIZE);
    expect(swapped[0].cardId).toBe('heavy_slash');

    // pickRewardCard respects replaceUid
    const run = createRun({ playerName: 'CapTest', classId: 'warrior', seed: 12 });
    const fullRun = { ...run, deck: fullDeck };
    const afterPick = pickRewardCard(fullRun, 'heavy_slash', createRng(13), targetUid);
    expect(afterPick.deck).toHaveLength(MAX_DECK_SIZE);
    expect(afterPick.deck[0].cardId).toBe('heavy_slash');

    // Story event grantRare never exceeds MAX_DECK_SIZE
    const afterEvent = resolveStoryEventChoice(fullRun, 'drowned_altar', 'pray', createRng(14));
    expect(afterEvent.run.deck).toHaveLength(MAX_DECK_SIZE);
  });

  it('opens swap picker in RewardScreen when deck is full and passes replaceUid on selection', () => {
    const fullDeck = makeFullDeck();
    const onPickCard = vi.fn();

    render(
      <RewardScreen
        lang="ja"
        floor={4}
        stageId={1}
        stageClearHeal={0}
        deck={fullDeck}
        rewardChoices={['heavy_slash', 'twin_strike', 'pommel_blow']}
        onPickCard={onPickCard}
      />
    );

    expect(screen.getByText(`現在のデッキ枚数: ${MAX_DECK_SIZE} / ${MAX_DECK_SIZE}枚`)).toBeInTheDocument();

    // Selecting a reward card opens swap mode instead of calling onPickCard immediately
    fireEvent.click(screen.getByRole('button', { name: /ヘビースラッシュ/ }));
    expect(onPickCard).not.toHaveBeenCalled();
    expect(screen.getByText('入れ替える既存カードを選択')).toBeInTheDocument();

    // Clicking first existing card confirms swap with (newCardId, existingUid)
    const deckButtons = screen.getAllByRole('button', { name: /ストライク/ });
    fireEvent.click(deckButtons[0]);
    expect(onPickCard).toHaveBeenCalledWith('heavy_slash', fullDeck[0].uid);
  });
});
