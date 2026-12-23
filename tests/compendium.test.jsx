import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CompendiumModal from '../src/components/CompendiumModal.jsx';
import {
  buildCompendiumEntries,
  getCompendiumProgress,
} from '../src/engine/compendium.js';
import { commitRunToLifetime } from '../src/engine/stats.js';

describe('Card Compendium', () => {
  it('tracks discovery progress and filters by class or ultimate pool', () => {
    const lifetime = commitRunToLifetime({
      playerName: 'Seeker',
      classId: 'warrior',
      victory: false,
      floorReached: 4,
      totalDamageDealt: 30,
      deckCardIds: ['strike', 'guard', 'heavy_slash'],
      byCard: {
        strike: { plays: 4, damageDealt: 24, blockGained: 0, healDone: 0 },
      },
    });

    const progress = getCompendiumProgress(lifetime);
    expect(progress.discovered).toBe(3);
    expect(progress.total).toBeGreaterThan(20);

    const ultimates = buildCompendiumEntries(lifetime, 'ultimate');
    expect(ultimates).toHaveLength(3);
    expect(ultimates.every((e) => !e.discovered)).toBe(true);
  });

  it('renders discovered cards with stats, hides locked ones, and toggles "+" preview', () => {
    const lifetime = commitRunToLifetime({
      playerName: 'Seeker',
      classId: 'warrior',
      victory: false,
      floorReached: 2,
      totalDamageDealt: 18,
      deckCardIds: ['strike'],
      byCard: {
        strike: { plays: 3, damageDealt: 18, blockGained: 0, healDone: 0 },
      },
    });

    render(<CompendiumModal lang="ja" lifetimeStats={lifetime} onClose={vi.fn()} />);

    expect(screen.getByText('ストライク')).toBeInTheDocument();
    expect(screen.getByText('DMG 18')).toBeInTheDocument();
    expect(screen.getAllByText('???').length).toBeGreaterThan(5);

    fireEvent.click(screen.getByRole('button', { name: /\+強化版表示/ }));
    expect(screen.getByText('ストライク+')).toBeInTheDocument();
  });
});
