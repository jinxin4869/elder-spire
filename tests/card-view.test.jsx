import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CardView from '../src/components/CardView.jsx';
import { CARDS } from '../src/data/cards.js';
import { PIXEL_ICONS } from '../src/data/icons.js';
import { resolveCardArtIcon, tokenizeCardDescription } from '../src/engine/cardText.js';
import { createCardInstance } from '../src/engine/deck.js';

describe('CardView UI & keyword highlighting', () => {
  it('resolves a valid 8x8 pixel icon for every card in CARDS', () => {
    for (const card of Object.values(CARDS)) {
      const iconKey = resolveCardArtIcon(card);
      expect(PIXEL_ICONS[iconKey], `${card.id} -> ${iconKey}`).toBeDefined();
    }

    expect(resolveCardArtIcon(CARDS.strike)).toBe('sword');
    expect(resolveCardArtIcon(CARDS.guard)).toBe('shield');
    expect(resolveCardArtIcon(CARDS.miasma_curse)).toBe('skull');
    expect(resolveCardArtIcon(CARDS.sanity_tonic)).toBe('potion');
    expect(resolveCardArtIcon(CARDS.ult_starfall_rite)).toBe('sparkle');
  });

  it('tokenizes Japanese and English gameplay keywords with semantic tones', () => {
    const jaTokens = tokenizeCardDescription('HPを8回復しシールド5。（使い捨て）');
    expect(jaTokens.filter((s) => s.tone)).toEqual([
      { text: 'HP', tone: 'heal' },
      { text: '回復', tone: 'heal' },
      { text: 'シールド', tone: 'block' },
      { text: '使い捨て', tone: 'exhaust' },
    ]);

    const enTokens = tokenizeCardDescription('Deal 16 damage. Apply 3 Poison and 2 Weak.');
    expect(enTokens.filter((s) => s.tone)).toEqual([
      { text: 'damage', tone: 'damage' },
      { text: 'Poison', tone: 'poison' },
      { text: 'Weak', tone: 'weak' },
    ]);
  });

  it('renders pixel art emblem, rarity frame class, and highlighted keywords in JP and EN', () => {
    const { container, rerender } = render(
      <CardView
        cardInstance={createCardInstance('abyssal_flame', false)}
        lang="ja"
        shortcut={1}
        battleContext={{
          player: { strength: 2, weak: 0, block: 0 },
          enemy: {},
        }}
      />
    );

    const btn = screen.getByRole('button');
    expect(btn).toHaveClass('type-attack', 'rarity-rare');
    expect(container.querySelector('.card-art-frame svg[data-icon="flame"]')).toBeInTheDocument();
    expect(container.querySelector('.kw-damage')).toHaveTextContent('ダメージ');
    expect(container.querySelector('.kw-poison')).toHaveTextContent('毒');
    expect(container.querySelector('.card-dmg-preview')).toHaveClass('trend-buffed');

    rerender(
      <CardView
        cardInstance={createCardInstance('ult_elder_aegis', false)}
        lang="en"
      />
    );

    const ultBtn = screen.getByRole('button');
    expect(ultBtn).toHaveClass('type-ultimate', 'rarity-ultimate');
    expect(container.querySelector('.card-art-frame svg[data-icon="sparkle"]')).toBeInTheDocument();
    expect(container.querySelector('.kw-block')).toHaveTextContent('Block');
  });
});
