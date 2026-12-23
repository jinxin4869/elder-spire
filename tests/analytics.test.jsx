import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AnalyticsModal from '../src/components/AnalyticsModal.jsx';
import { commitRunToLifetime } from '../src/engine/stats.js';

describe('AnalyticsModal', () => {
  it('displays class win rates, lifetime damage ranking, and recent runs', () => {
    const lifetime = commitRunToLifetime({
      playerName: 'ドクター',
      classId: 'occultist',
      victory: true,
      floorReached: 15,
      totalDamageDealt: 210,
      topCardId: 'abyssal_flame',
      byCard: {
        abyssal_flame: { plays: 5, damageDealt: 150, blockGained: 0, healDone: 0 },
        eldritch_bolt: { plays: 6, damageDealt: 60, blockGained: 0, healDone: 0 },
      },
      deckCardIds: ['abyssal_flame', 'eldritch_bolt'],
    });

    render(<AnalyticsModal lang="ja" lifetimeStats={lifetime} onClose={vi.fn()} />);

    expect(screen.getByText(/戦績 & ダメージソース分析/)).toBeInTheDocument();
    expect(screen.getByText('ドクター')).toBeInTheDocument();
    expect(screen.getByText('制覇')).toBeInTheDocument();
    expect(screen.getByText('深淵の蒼炎')).toBeInTheDocument();
    expect(screen.getByText(/100%/)).toBeInTheDocument();
  });
});
