/**
 * Cthulhu Mythos narrative encounters across the 3 stages of Elder Spire.
 */

export const STORY_EVENTS = {
  drowned_altar: {
    id: 'drowned_altar',
    stage: 1,
    icon: 'wave',
    choices: [
      { id: 'pray', hpDelta: -6, grantRare: true },
      { id: 'meditate', awakeningDelta: 40 },
      { id: 'leave', hpDelta: 6 },
    ],
  },
  necronomicon_fragment: {
    id: 'necronomicon_fragment',
    stage: 2,
    icon: 'scroll',
    choices: [
      { id: 'decipher', hpDelta: -8, upgradeRandom: true, grantRare: true },
      { id: 'seal', hpDelta: 12 },
      { id: 'burn', removeStarter: true },
    ],
  },
  whispering_stars: {
    id: 'whispering_stars',
    stage: 3,
    icon: 'stars',
    choices: [
      { id: 'embrace', hpDelta: -6, awakeningDelta: 60 },
      { id: 'purge', removeStarter: true, hpDelta: 8 },
      { id: 'fortify', upgradeRandom: true },
    ],
  },
};

export function getEventForStage(stageId) {
  return (
    Object.values(STORY_EVENTS).find((ev) => ev.stage === stageId) ||
    STORY_EVENTS.drowned_altar
  );
}
