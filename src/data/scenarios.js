/**
 * Playable Cthulhu Mythos scenario registry.
 * Each scenario defines its 3 stages (15F), stage events, story-integrated camp scenes,
 * and stage boss progression.
 */

import { STAGES } from './stages.js';

export const DEFAULT_SCENARIO_ID = 'elder_spire';

export const SCENARIOS = {
  elder_spire: {
    id: 'elder_spire',
    icon: 'wave',
    difficulty: 1,
    accent: '#4cd6b5',
    stages: STAGES,
    eventsByStage: {
      1: 'drowned_altar',
      2: 'necronomicon_fragment',
      3: 'whispering_stars',
    },
    campScenes: {
      1: 'innsmouth_chapel',
      2: 'archive_study',
      3: 'rlyeh_alcove',
    },
  },
};

export const SCENARIO_LIST = Object.values(SCENARIOS);

export function getScenario(scenarioId = DEFAULT_SCENARIO_ID) {
  return SCENARIOS[scenarioId] || SCENARIOS[DEFAULT_SCENARIO_ID];
}

export function getStagesForScenario(scenarioId = DEFAULT_SCENARIO_ID) {
  return getScenario(scenarioId).stages;
}

export function getStageForScenarioFloor(scenarioId = DEFAULT_SCENARIO_ID, floor = 1) {
  const stages = getStagesForScenario(scenarioId);
  return stages.find((stage) => stage.floors.includes(floor)) || stages[0];
}

export function getEventIdForScenarioStage(scenarioId = DEFAULT_SCENARIO_ID, stageId = 1) {
  const scenario = getScenario(scenarioId);
  return scenario.eventsByStage?.[stageId] || 'drowned_altar';
}

export function getCampSceneKey(scenarioId = DEFAULT_SCENARIO_ID, stageId = 1) {
  const scenario = getScenario(scenarioId);
  return scenario.campScenes?.[stageId] || 'innsmouth_chapel';
}
