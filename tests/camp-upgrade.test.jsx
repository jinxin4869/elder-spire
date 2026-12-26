import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CampScreen from '../src/components/CampScreen.jsx';
import { createCardInstance } from '../src/engine/deck.js';

function makeCampRun() {
  return {
    floor: 3,
    player: { hp: 30, maxHp: 50, sanity: 80 },
    deck: [
      createCardInstance('strike', true),
      createCardInstance('guard', false),
      createCardInstance('heavy_slash', false),
    ],
  };
}

describe('CampScreen upgrade UX (full deck view & before/after preview)', () => {
  it('shows already-upgraded cards with MAX badge and requires before/after confirmation before upgrading', () => {
    const run = makeCampRun();
    const onUpgrade = vi.fn();

    render(
      <CampScreen
        lang="ja"
        run={run}
        onRest={vi.fn()}
        onUpgrade={onUpgrade}
      />
    );

    // Enter forge mode
    fireEvent.click(screen.getByRole('button', { name: /ルーンを強化する/ }));

    // Already upgraded card remains visible with MAX badge and disabled button
    expect(screen.getByText('強化済み (MAX)')).toBeInTheDocument();
    const upgradedBtn = screen.getByRole('button', { name: /ストライク\+/ });
    expect(upgradedBtn).toBeDisabled();

    // Clicking an un-upgraded card opens before/after preview instead of upgrading immediately
    fireEvent.click(screen.getByRole('button', { name: /ガード/ }));
    expect(onUpgrade).not.toHaveBeenCalled();
    expect(screen.getByText('強化前')).toBeInTheDocument();
    expect(screen.getByText('強化後 (+)')).toBeInTheDocument();
    expect(screen.getByText(/シールド: 5 →/)).toBeInTheDocument();

    // Reselect cancels preview cleanly
    fireEvent.click(screen.getByRole('button', { name: '選び直す' }));
    expect(screen.queryByText('強化後 (+)')).not.toBeInTheDocument();

    // Select Heavy Slash and confirm upgrade
    fireEvent.click(screen.getByRole('button', { name: /ヘビースラッシュ/ }));
    fireEvent.click(screen.getByRole('button', { name: 'このカードを強化する' }));
    expect(onUpgrade).toHaveBeenCalledWith(run.deck[2].uid);
  });
});
