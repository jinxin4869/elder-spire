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
  mountains_of_madness: {
    id: 'mountains_of_madness',
    icon: 'gem',
    difficulty: 2,
    accent: '#38bdf8',
    stages: [
      {
        id: 1,
        key: 'antarctic_base',
        floors: [1, 2, 3, 4, 5],
        theme: {
          bgTop: '#081826',
          bgBottom: '#102a42',
          accent: '#38bdf8',
          particleColor: 'rgba(224, 242, 254, 0.72)',
          particleMode: 'blizzard',
        },
        enemyPool: ['giant_penguin', 'mi_go', 'cultist'],
        bossId: 'dagon_acolyte',
      },
      {
        id: 2,
        key: 'elder_city',
        floors: [6, 7, 8, 9, 10],
        theme: {
          bgTop: '#0b1e33',
          bgBottom: '#1c2b4a',
          accent: '#67e8f9',
          particleColor: 'rgba(186, 230, 253, 0.65)',
          particleMode: 'blizzard',
        },
        enemyPool: ['shoggoth', 'nightgaunt', 'star_vampire'],
        bossId: 'formless_spawn',
      },
      {
        id: 3,
        key: 'tekeli_abyss',
        floors: [11, 12, 13, 14, 15],
        theme: {
          bgTop: '#07131e',
          bgBottom: '#0f2b2e',
          accent: '#4ade80',
          particleColor: 'rgba(125, 211, 252, 0.75)',
          particleMode: 'blizzard',
        },
        enemyPool: ['elder_thing', 'star_spawn', 'hound_of_tindalos'],
        bossId: 'shoggoth_lord',
      },
    ],
    eventsByStage: {
      1: 'elder_murals',
      2: 'necronomicon_fragment',
      3: 'whispering_stars',
    },
    campScenes: {
      1: 'antarctic_tent',
      2: 'mural_chamber',
      3: 'glacial_fissure',
    },
  },
  dunwich_horror: {
    id: 'dunwich_horror',
    icon: 'scroll',
    difficulty: 2,
    accent: '#a855f7',
    stages: [
      {
        id: 1,
        key: 'dunwich_village',
        floors: [1, 2, 3, 4, 5],
        theme: {
          bgTop: '#14111d',
          bgBottom: '#211c2e',
          accent: '#c084fc',
          particleColor: 'rgba(216, 180, 254, 0.5)',
          particleMode: 'storm',
        },
        enemyPool: ['whateley_acolyte', 'cultist', 'mi_go'],
        bossId: 'dagon_acolyte',
      },
      {
        id: 2,
        key: 'whateley_house',
        floors: [6, 7, 8, 9, 10],
        theme: {
          bgTop: '#1a1026',
          bgBottom: '#2d1838',
          accent: '#f472b6',
          particleColor: 'rgba(233, 213, 255, 0.55)',
          particleMode: 'storm',
        },
        enemyPool: ['nightgaunt', 'star_vampire', 'shoggoth'],
        bossId: 'formless_spawn',
      },
      {
        id: 3,
        key: 'sentinel_hill',
        floors: [11, 12, 13, 14, 15],
        theme: {
          bgTop: '#120a1f',
          bgBottom: '#2c1730',
          accent: '#fde047',
          particleColor: 'rgba(253, 224, 71, 0.52)',
          particleMode: 'storm',
        },
        enemyPool: ['hound_of_tindalos', 'star_spawn', 'elder_thing'],
        bossId: 'dunwich_horror',
      },
    ],
    eventsByStage: {
      1: 'whateley_diary',
      2: 'necronomicon_fragment',
      3: 'whispering_stars',
    },
    campScenes: {
      1: 'armitage_camp',
      2: 'whateley_attic',
      3: 'sentinel_stones',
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
