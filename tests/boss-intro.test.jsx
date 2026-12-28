import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import BossIntroOverlay from '../src/components/BossIntroOverlay.jsx';
import { t } from '../src/i18n/index.js';

describe('BossIntroOverlay', () => {
  it('renders nothing when intro is null', () => {
    const { container } = render(<BossIntroOverlay intro={null} lang="ja" onDone={vi.fn()} />);
    expect(container.firstChild).toBeNull();
  });

  it('displays boss epithet, name, quote, Canvas layer, and allows click/keyboard skip', () => {
    const onDone = vi.fn();
    const { container, unmount } = render(
      <BossIntroOverlay
        lang="ja"
        intro={{ enemyId: 'avatar_of_cthulhu', sprite: 'avatar_of_cthulhu', floor: 15 }}
        onDone={onDone}
      />
    );

    expect(container.querySelector('canvas.boss-intro-canvas')).toBeInTheDocument();
    expect(container.querySelector('.boss-intro-flash')).toBeInTheDocument();
    expect(container.querySelector('.boss-intro-glint')).toBeInTheDocument();
    expect(screen.getByText('旧支配者の影')).toBeInTheDocument();
    expect(screen.getByText('ルルイエの夢見る支配者')).toBeInTheDocument();
    expect(screen.getByText(/永劫の眠りより古き影が目覚める/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('dialog'));
    expect(onDone).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onDone).toHaveBeenCalledTimes(2);

    unmount();
  });

  it('renders HD scenario backdrop, crimson eclipse aura, and slash beam for all 5 final 15F bosses (#119)', () => {
    const finalBosses = [
      { enemyId: 'avatar_of_cthulhu', scenarioId: 'elder_spire' },
      { enemyId: 'shoggoth_lord', scenarioId: 'mountains_of_madness' },
      { enemyId: 'dunwich_horror', scenarioId: 'dunwich_horror' },
      { enemyId: 'haunter_of_the_dark', scenarioId: 'haunter_of_the_dark' },
      { enemyId: 'nyarlathotep_chaos', scenarioId: 'dream_quest_kadath' },
    ];

    for (const boss of finalBosses) {
      const { container, unmount } = render(
        <BossIntroOverlay
          lang="ja"
          intro={{
            enemyId: boss.enemyId,
            sprite: boss.enemyId,
            floor: 15,
            scenarioId: boss.scenarioId,
            isFinalBoss: true,
          }}
          onDone={vi.fn()}
        />
      );

      expect(container.querySelector('.boss-intro-overlay.is-final-boss')).toBeInTheDocument();
      const backdropImg = container.querySelector('img.boss-intro-backdrop-img');
      expect(backdropImg).toBeInTheDocument();
      expect(backdropImg.getAttribute('src')).toMatch(/^\/images\/openings\/.+\.webp$/);
      expect(container.querySelector('.boss-intro-aura')).toBeInTheDocument();
      expect(container.querySelector('.boss-intro-slash-beam')).toBeInTheDocument();
      unmount();
    }
  });

  it('has JP and EN epithets and quotes for all 3 stage bosses', () => {
    const bosses = ['dagon_acolyte', 'formless_spawn', 'avatar_of_cthulhu'];
    for (const id of bosses) {
      for (const lang of ['ja', 'en']) {
        expect(t(lang, `bossIntro.bosses.${id}.epithet`)).not.toBe(
          `bossIntro.bosses.${id}.epithet`
        );
        expect(t(lang, `bossIntro.bosses.${id}.quote`)).not.toBe(
          `bossIntro.bosses.${id}.quote`
        );
      }
    }
  });
});
