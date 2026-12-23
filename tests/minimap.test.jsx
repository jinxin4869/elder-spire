import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TowerProgressBar from '../src/components/TowerProgressBar.jsx';

describe('TowerProgressBar', () => {
  it('renders all 15 floors with cleared, current, and upcoming states', () => {
    const { container } = render(<TowerProgressBar currentFloor={6} lang="ja" />);
    const nodes = container.querySelectorAll('.minimap-node');
    expect(nodes).toHaveLength(15);
    expect(container.querySelectorAll('.state-cleared')).toHaveLength(5);
    expect(container.querySelectorAll('.state-current')).toHaveLength(1);
    expect(screen.getByLabelText('6F · 戦闘')).toHaveAttribute('aria-current', 'step');
    expect(screen.getByLabelText('8F · 休憩キャンプ')).toBeInTheDocument();
    expect(screen.getByLabelText('15F · ステージボス')).toBeInTheDocument();
  });

  it('localizes tooltips in English', () => {
    render(<TowerProgressBar currentFloor={3} lang="en" />);
    expect(screen.getByLabelText('3F · Sanctuary Camp')).toHaveAttribute('aria-current', 'step');
  });
});
