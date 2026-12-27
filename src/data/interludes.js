/**
 * Inter-stage (5F -> 6F and 10F -> 11F) Scenario NPC Dialogue definitions.
 * Each of the 5 Lovecraft scenarios has 2 unique NPC encounters offering
 * narrative continuity and a small tactical aid choice at the end.
 */

import { DEFAULT_SCENARIO_ID } from './scenarios.js';

const STAGE1_CHOICES = [
  { id: 'aid_ward', hpDelta: 6, sanDelta: 8, awakeningDelta: 0 },
  { id: 'aid_insight', hpDelta: 0, sanDelta: 0, awakeningDelta: 20 },
];

const STAGE2_CHOICES = [
  { id: 'aid_ward', hpDelta: 8, sanDelta: 10, awakeningDelta: 0 },
  { id: 'aid_insight', hpDelta: 0, sanDelta: 0, awakeningDelta: 25 },
];

export const SCENARIO_INTERLUDES = {
  elder_spire: {
    after_stage1: {
      id: 'elder_spire_after_stage1',
      npcSprite: 'npc_zadok',
      mood: 'opening',
      choices: STAGE1_CHOICES,
    },
    after_stage2: {
      id: 'elder_spire_after_stage2',
      npcSprite: 'npc_investigator',
      mood: 'frayed',
      choices: STAGE2_CHOICES,
    },
  },
  mountains_of_madness: {
    after_stage1: {
      id: 'mountains_of_madness_after_stage1',
      npcSprite: 'npc_dyer',
      mood: 'opening',
      choices: STAGE1_CHOICES,
    },
    after_stage2: {
      id: 'mountains_of_madness_after_stage2',
      npcSprite: 'npc_danforth',
      mood: 'frayed',
      choices: STAGE2_CHOICES,
    },
  },
  dunwich_horror: {
    after_stage1: {
      id: 'dunwich_horror_after_stage1',
      npcSprite: 'npc_armitage',
      mood: 'opening',
      choices: STAGE1_CHOICES,
    },
    after_stage2: {
      id: 'dunwich_horror_after_stage2',
      npcSprite: 'npc_rice',
      mood: 'frayed',
      choices: STAGE2_CHOICES,
    },
  },
  haunter_of_the_dark: {
    after_stage1: {
      id: 'haunter_of_the_dark_after_stage1',
      npcSprite: 'npc_blake',
      mood: 'opening',
      choices: STAGE1_CHOICES,
    },
    after_stage2: {
      id: 'haunter_of_the_dark_after_stage2',
      npcSprite: 'npc_ambrose',
      mood: 'frayed',
      choices: STAGE2_CHOICES,
    },
  },
  dream_quest_kadath: {
    after_stage1: {
      id: 'dream_quest_kadath_after_stage1',
      npcSprite: 'npc_ulthar_cat',
      mood: 'opening',
      choices: STAGE1_CHOICES,
    },
    after_stage2: {
      id: 'dream_quest_kadath_after_stage2',
      npcSprite: 'npc_carter',
      mood: 'frayed',
      choices: STAGE2_CHOICES,
    },
  },
};

export function getInterlude(scenarioId, slot) {
  if (!slot) return null;
  const group = SCENARIO_INTERLUDES[scenarioId] || SCENARIO_INTERLUDES[DEFAULT_SCENARIO_ID];
  return group?.[slot] || null;
}
