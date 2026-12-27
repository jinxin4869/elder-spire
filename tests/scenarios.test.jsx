import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CampScreen from '../src/components/CampScreen.jsx';
import { ENEMIES } from '../src/data/enemies.js';
import { STORY_EVENTS } from '../src/data/events.js';
import {
  DEFAULT_SCENARIO_ID,
  getCampSceneKey,
  getEventIdForScenarioStage,
  getScenario,
  getStageForScenarioFloor,
  SCENARIO_LIST,
} from '../src/data/scenarios.js';
import { createStarterDeck } from '../src/engine/deck.js';
import { createRun } from '../src/engine/run.js';
import { t } from '../src/i18n/index.js';

describe('Scenario selection architecture & story-integrated camp', () => {
  it('validates all registered scenarios, stages, enemies, events, camp scenes, and JP/EN translations', () => {
    expect(getScenario().id).toBe(DEFAULT_SCENARIO_ID);
    expect(getScenario('nonexistent').id).toBe(DEFAULT_SCENARIO_ID);
    expect(SCENARIO_LIST).toHaveLength(5);
    const seenBossIds = new Set();

    for (const sc of SCENARIO_LIST) {
      expect(sc.stages).toHaveLength(3);
      for (const lang of ['ja', 'en']) {
        expect(t(lang, `scenarios.${sc.id}.title`)).not.toBe(`scenarios.${sc.id}.title`);
        expect(t(lang, `scenarios.${sc.id}.summary`)).not.toBe(`scenarios.${sc.id}.summary`);
      }

      for (const stage of sc.stages) {
        expect(ENEMIES[stage.bossId]).toBeDefined();
        expect(seenBossIds.has(stage.bossId), `Duplicate boss ${stage.bossId}`).toBe(false);
        seenBossIds.add(stage.bossId);
        for (const eid of stage.enemyPool) {
          expect(ENEMIES[eid]).toBeDefined();
        }
        const evId = getEventIdForScenarioStage(sc.id, stage.id);
        expect(STORY_EVENTS[evId]).toBeDefined();
        const campKey = getCampSceneKey(sc.id, stage.id);

        for (const lang of ['ja', 'en']) {
          expect(t(lang, `stages.${stage.key}.name`)).not.toBe(`stages.${stage.key}.name`);
          expect(t(lang, `story.chapters.${stage.key}.chapter`)).not.toBe(
            `story.chapters.${stage.key}.chapter`
          );
          expect(t(lang, `campScenes.${campKey}.location`)).not.toBe(
            `campScenes.${campKey}.location`
          );
          expect(t(lang, `bossIntro.bosses.${stage.bossId}.epithet`)).not.toBe(
            `bossIntro.bosses.${stage.bossId}.epithet`
          );
        }
      }
    }

    const mountainsRun = createRun({
      playerName: 'Dyer',
      classId: 'warrior',
      seed: 42,
      scenarioId: 'mountains_of_madness',
    });
    expect(mountainsRun.scenarioId).toBe('mountains_of_madness');
    expect(getStageForScenarioFloor('mountains_of_madness', 15).bossId).toBe('shoggoth_lord');
    expect(getStageForScenarioFloor('dunwich_horror', 15).bossId).toBe('dunwich_horror');
    expect(getStageForScenarioFloor('haunter_of_the_dark', 15).bossId).toBe('haunter_of_the_dark');
    expect(getStageForScenarioFloor('dream_quest_kadath', 15).bossId).toBe('nyarlathotep_chaos');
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
