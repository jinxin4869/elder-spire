import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import BossFinisherOverlay from '../src/components/BossFinisherOverlay.jsx';

describe('BossFinisherOverlay', () => {
  it('renders nothing when finisher is null', () => {
    const { container } = render(
      <BossFinisherOverlay finisher={null} lang="ja" onDone={vi.fn()} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('displays slow-motion FINISH banner and last damage for stage boss and skips on click', () => {
    const onDone = vi.fn();
    render(
      <BossFinisherOverlay
        lang="ja"
        finisher={{ enemyId: 'dagon_acolyte', damage: 24, floor: 5, isFinalBoss: false }}
        onDone={onDone}
      />
    );

    expect(screen.getByText('FINISH!! ボス撃破！')).toBeInTheDocument();
    expect(screen.getByText('-24')).toBeInTheDocument();
    expect(screen.getByText('ダゴンの使徒')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('status'));
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('shows special final summit headline, shatter canvas, and boss dissolve echo for 15F Avatar of Cthulhu (#119)', () => {
    const { container } = render(
      <BossFinisherOverlay
        lang="en"
        finisher={{
          enemyId: 'avatar_of_cthulhu',
          sprite: 'avatar_of_cthulhu',
          scenarioId: 'elder_spire',
          damage: 30,
          floor: 15,
          isFinalBoss: true,
        }}
        onDone={vi.fn()}
      />
    );

    expect(container.querySelector('.boss-finisher-overlay.is-final-boss')).toBeInTheDocument();
    expect(container.querySelector('canvas.boss-finisher-canvas')).toBeInTheDocument();
    expect(container.querySelector('.finisher-boss-echo')).toBeInTheDocument();
    expect(screen.getByText('ABYSS CONQUERED!!')).toBeInTheDocument();
    expect(screen.getByText('Avatar of Cthulhu')).toBeInTheDocument();
  });
});
