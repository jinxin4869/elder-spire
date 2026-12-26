import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import HeaderBar from '../src/components/HeaderBar.jsx';
import ResultScreen from '../src/components/ResultScreen.jsx';
import { SCENARIO_LIST } from '../src/data/scenarios.js';
import { STAGES } from '../src/data/stages.js';
import {
  ENDING_IDS,
  getEndingCopyKeys,
  isStageOpeningFloor,
  resolveEnding,
} from '../src/engine/ending.js';
import { createRunStats } from '../src/engine/stats.js';
import { t } from '../src/i18n/index.js';

function makeVictoryRun(sanity, classId = 'warrior') {
  return {
    outcome: 'victory',
    floor: 15,
    mode: 'normal',
    player: {
      name: 'カーター',
      classId,
      sprite: classId,
      hp: 34,
      maxHp: 50,
      sanity,
      relics: [],
    },
    stats: createRunStats(),
  };
}

describe('Mythos story chronicles & SAN-tier endings', () => {
  it('resolves the 3 SAN-tier endings across exact threshold boundaries and returns null on defeat', () => {
    expect(resolveEnding({ outcome: 'defeat', sanity: 80, classId: 'warrior' })).toBeNull();

    expect(resolveEnding({ outcome: 'victory', sanity: 100, classId: 'warrior' }).id).toBe(
      'lucid_dawn'
    );
    expect(resolveEnding({ outcome: 'victory', sanity: 60, classId: 'warrior' }).id).toBe(
      'lucid_dawn'
    );
    expect(resolveEnding({ outcome: 'victory', sanity: 59, classId: 'occultist' }).id).toBe(
      'frayed_whisper'
    );
    expect(resolveEnding({ outcome: 'victory', sanity: 30, classId: 'occultist' }).id).toBe(
      'frayed_whisper'
    );

    const secret = resolveEnding({ outcome: 'victory', sanity: 29, classId: 'warden' });
    expect(secret.id).toBe('madness_ascension');
    expect(secret.isSecret).toBe(true);

    expect(isStageOpeningFloor(1)).toBe(true);
    expect(isStageOpeningFloor(6)).toBe(true);
    expect(isStageOpeningFloor(11)).toBe(true);
    expect(isStageOpeningFloor(5)).toBe(false);
  });

  it('has complete JP and EN translations for all endings, class postscripts, chapter notes, and boss logs', () => {
    for (const lang of ['ja', 'en']) {
      for (const sc of SCENARIO_LIST) {
        for (const id of ENDING_IDS) {
          const { titleKey, epilogueKey } = getEndingCopyKeys(sc.id, id);
          expect(t(lang, `endings.${id}.badge`)).not.toBe(`endings.${id}.badge`);
          expect(t(lang, titleKey)).not.toBe(titleKey);
          expect(t(lang, epilogueKey, { name: 'A', sanity: 50 })).not.toBe(epilogueKey);
        }
      }

      for (const cls of ['warrior', 'occultist', 'warden']) {
        for (const tier of ['lucid', 'frayed', 'madness']) {
          const key = `endings.classPostscript.${cls}.${tier}`;
          expect(t(lang, key)).not.toBe(key);
        }
      }

      for (const stage of STAGES) {
        expect(t(lang, `story.chapters.${stage.key}.chapter`)).not.toBe(
          `story.chapters.${stage.key}.chapter`
        );
        expect(t(lang, `story.chapters.${stage.key}.note`)).not.toBe(
          `story.chapters.${stage.key}.note`
        );
      }

      for (const stageId of [1, 2]) {
        expect(t(lang, `story.bossClear.${stageId}.title`)).not.toBe(
          `story.bossClear.${stageId}.title`
        );
        expect(t(lang, `story.bossClear.${stageId}.body`)).not.toBe(
          `story.bossClear.${stageId}.body`
        );
      }
    }
  });

  it('renders dedicated SAN-tier ending badge, epilogue, and class postscript in ResultScreen', () => {
    const { rerender } = render(
      <ResultScreen
        lang="ja"
        run={makeVictoryRun(82, 'warrior')}
        onRetry={vi.fn()}
        onBackToTitle={vi.fn()}
      />
    );

    expect(screen.getByText('END A · 明晰ルート')).toBeInTheDocument();
    expect(screen.getByText('夜明けの水平線')).toBeInTheDocument();
    expect(screen.getByText(/残存SAN 82/)).toBeInTheDocument();
    expect(screen.getByText(/折れぬ剣は確かな生還の証/)).toBeInTheDocument();

    rerender(
      <ResultScreen
        lang="en"
        run={makeVictoryRun(15, 'occultist')}
        onRetry={vi.fn()}
        onBackToTitle={vi.fn()}
      />
    );

    expect(screen.getByText('SECRET END C · MADNESS')).toBeInTheDocument();
    expect(screen.getByText('Watcher of the Abyss')).toBeInTheDocument();
    expect(screen.getByText(/Final SAN 15/)).toBeInTheDocument();
    expect(screen.getByText(/mortal geometry/)).toBeInTheDocument();

    // Scenario-specific ending epilogue for Mountains of Madness
    rerender(
      <ResultScreen
        lang="ja"
        run={{ ...makeVictoryRun(85, 'warrior'), scenarioId: 'mountains_of_madness' }}
        onRetry={vi.fn()}
        onBackToTitle={vi.fn()}
      />
    );
    expect(screen.getByText('狂気の山脈にて')).toBeInTheDocument();
    expect(screen.getByText('極光の帰還便')).toBeInTheDocument();
  });

  it('keeps HeaderBar and ResultScreen SAN/HP in sync even if a stale battle object exists on result screen', () => {
    const victoryRun = {
      ...makeVictoryRun(100, 'warrior'),
      screen: 'result',
      player: {
        ...makeVictoryRun(100, 'warrior').player,
        hp: 52,
        maxHp: 56,
        sanity: 100,
      },
      deck: [],
      battle: {
        player: { hp: 48, sanity: 95 },
      },
    };

    render(
      <>
        <HeaderBar
          lang="ja"
          onToggleLang={vi.fn()}
          muted={false}
          onToggleMute={vi.fn()}
          run={victoryRun}
          onOpenDeck={vi.fn()}
          onOpenSanity={vi.fn()}
          onOpenGuide={vi.fn()}
          onReturnTitle={vi.fn()}
        />
        <ResultScreen
          lang="ja"
          run={victoryRun}
          onRetry={vi.fn()}
          onBackToTitle={vi.fn()}
        />
      </>
    );

    expect(screen.getByText('HP 52/56')).toBeInTheDocument();
    expect(screen.getByText('SAN 100 (明晰)')).toBeInTheDocument();
    expect(screen.getByText(/残存SAN 100/)).toBeInTheDocument();
  });
});
