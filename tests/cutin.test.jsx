import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UltimateCutIn from '../src/components/UltimateCutIn.jsx';
import { CLASS_LIST } from '../src/data/classes.js';
import { t } from '../src/i18n/index.js';

describe('UltimateCutIn overlay', () => {
  it('renders nothing when cutIn is null', () => {
    const { container } = render(<UltimateCutIn cutIn={null} lang="ja" />);
    expect(container.firstChild).toBeNull();
  });

  it('displays localized ultimate name, flash, and class-specific Canvas FX for all 5 classes (#120)', () => {
    for (const cls of CLASS_LIST) {
      const { container, unmount } = render(
        <UltimateCutIn
          lang="ja"
          cutIn={{
            classId: cls.id,
            sprite: cls.sprite,
            colorTheme: 'crimson',
            cardId: cls.ultimateCardId,
            playerName: 'ランドルフ',
          }}
        />
      );

      expect(screen.getByText('AWAKENING BURST')).toBeInTheDocument();
      expect(screen.getByText(t('ja', `cards.${cls.ultimateCardId}.name`))).toBeInTheDocument();
      expect(screen.getByText('ランドルフ')).toBeInTheDocument();
      expect(container.querySelector('.ultimate-cutin-flash')).toBeInTheDocument();
      const canvas = container.querySelector('canvas.ultimate-fx-canvas');
      expect(canvas).toBeInTheDocument();
      expect(canvas.getAttribute('data-class-fx')).toBe(cls.id);
      unmount();
    }
  });
});
