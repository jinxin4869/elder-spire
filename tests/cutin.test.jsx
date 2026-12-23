import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UltimateCutIn from '../src/components/UltimateCutIn.jsx';

describe('UltimateCutIn overlay', () => {
  it('renders nothing when cutIn is null', () => {
    const { container } = render(<UltimateCutIn cutIn={null} lang="ja" />);
    expect(container.firstChild).toBeNull();
  });

  it('displays localized ultimate name and caster for each class', () => {
    render(
      <UltimateCutIn
        lang="ja"
        cutIn={{
          classId: 'occultist',
          sprite: 'occultist',
          colorTheme: 'crimson',
          cardId: 'ult_starfall_rite',
          playerName: 'ランドルフ',
        }}
      />
    );
    expect(screen.getByText('AWAKENING BURST')).toBeInTheDocument();
    expect(screen.getByText('【必殺】星辰の審判')).toBeInTheDocument();
    expect(screen.getByText('ランドルフ')).toBeInTheDocument();
  });
});
