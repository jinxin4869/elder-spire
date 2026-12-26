import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CampScreen from '../src/components/CampScreen.jsx';
import {
  DEFAULT_SCENARIO_ID,
  getCampSceneKey,
  getEventIdForScenarioStage,
  getScenario,
  getStageForScenarioFloor,
} from '../src/data/scenarios.js';
import { createStarterDeck } from '../src/engine/deck.js';
import { createRun } from '../src/engine/run.js';

describe('Scenario selection architecture & story-integrated camp', () => {
  it('resolves stages, events, and story camp scenes for scenarios with safe default fallback', () => {
    expect(getScenario().id).toBe(DEFAULT_SCENARIO_ID);
    expect(getScenario('nonexistent').id).toBe(DEFAULT_SCENARIO_ID);

    expect(getStageForScenarioFloor('elder_spire', 8).id).toBe(2);
    expect(getEventIdForScenarioStage('elder_spire', 2)).toBe('necronomicon_fragment');
    expect(getCampSceneKey('elder_spire', 1)).toBe('innsmouth_chapel');
    expect(getCampSceneKey('elder_spire', 2)).toBe('archive_study');
    expect(getCampSceneKey('elder_spire', 3)).toBe('rlyeh_alcove');

    const run = createRun({
      playerName: 'StoryTester',
      classId: 'warrior',
      seed: 42,
      scenarioId: 'elder_spire',
    });
    expect(run.scenarioId).toBe('elder_spire');
  });

  it('renders scenario- and chapter-specific story narrative scenes in CampScreen', () => {
    const baseRun = {
      scenarioId: 'elder_spire',
      floor: 8,
      player: { hp: 32, maxHp: 50, sanity: 70 },
      deck: createStarterDeck('warrior'),
    };

    const { rerender } = render(
      <CampScreen lang="ja" run={baseRun} onRest={vi.fn()} onUpgrade={vi.fn()} />
    );

    expect(screen.getByText(/禁書庫の隠し書斎/)).toBeInTheDocument();
    expect(screen.getByText(/ミスカトニック大学の探索隊/)).toBeInTheDocument();

    rerender(
      <CampScreen
        lang="en"
        run={{ ...baseRun, floor: 13 }}
        onRest={vi.fn()}
        onUpgrade={vi.fn()}
      />
    );
    expect(screen.getByText(/Quiet Hollow of R’lyeh/)).toBeInTheDocument();
  });
});
