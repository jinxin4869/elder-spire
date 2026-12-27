import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CinematicSceneOverlay from '../src/components/CinematicSceneOverlay.jsx';
import ResultScreen from '../src/components/ResultScreen.jsx';
import { SCENARIO_LIST } from '../src/data/scenarios.js';
import { createRunStats } from '../src/engine/stats.js';
import { t } from '../src/i18n/index.js';

describe('Cinematic Opening & Ending location scenes', () => {
  it('provides JP/EN opening location titles and 2-page prologues for all 5 scenarios', () => {
    for (const sc of SCENARIO_LIST) {
      for (const lang of ['ja', 'en']) {
        expect(t(lang, `cinema.openings.${sc.id}.location`)).not.toBe(
          `cinema.openings.${sc.id}.location`
        );
        expect(t(lang, `cinema.openings.${sc.id}.p1`)).not.toBe(`cinema.openings.${sc.id}.p1`);
        expect(t(lang, `cinema.openings.${sc.id}.p2`)).not.toBe(`cinema.openings.${sc.id}.p2`);
      }
    }
  });

  it('advances pages and supports instant 1-click skip in CinematicSceneOverlay', () => {
    const onComplete = vi.fn();
    render(
      <CinematicSceneOverlay
        lang="ja"
        scenarioId="mountains_of_madness"
        mood="opening"
        kicker="PROLOGUE"
        locationTitle="南極ベースキャンプ"
        pages={['ページ1の本文', 'ページ2の本文']}
        finishLabel="探索を開始する"
        onComplete={onComplete}
      />
    );

    expect(screen.getByText('南極ベースキャンプ')).toBeInTheDocument();
    expect(screen.getByText('ページ1の本文')).toBeInTheDocument();
    expect(screen.getByText('1 / 2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '次へ' }));
    expect(screen.getByText('ページ2の本文')).toBeInTheDocument();
    expect(screen.getByText('2 / 2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '探索を開始する' }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('embeds live pixel location canvas inside ResultScreen on 15F victory', () => {
    const { container } = render(
      <ResultScreen
        lang="ja"
        run={{
          outcome: 'victory',
          floor: 15,
          scenarioId: 'dream_quest_kadath',
          player: {
            name: 'カーター',
            classId: 'occultist',
            sprite: 'occultist',
            hp: 40,
            maxHp: 44,
            sanity: 20,
            relics: [],
          },
          stats: createRunStats(),
        }}
        onRetry={vi.fn()}
        onBackToTitle={vi.fn()}
      />
    );

    expect(container.querySelector('.ending-cinema-canvas')).toBeInTheDocument();
    expect(screen.getByText('カダス玉座の夢想王')).toBeInTheDocument();
  });
});
