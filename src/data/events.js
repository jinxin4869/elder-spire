/**
 * Cthulhu Mythos narrative encounters across the 3 stages of Elder Spire.
 */

export const STORY_EVENTS = {
  drowned_altar: {
    id: 'drowned_altar',
    stage: 1,
    icon: 'wave',
    choices: [
      { id: 'pray', hpDelta: -6, sanDelta: -18, grantRare: true },
      { id: 'meditate', sanDelta: -10, awakeningDelta: 40 },
      { id: 'leave', hpDelta: 6, sanDelta: 10 },
    ],
  },
  necronomicon_fragment: {
    id: 'necronomicon_fragment',
    stage: 2,
    icon: 'scroll',
    choices: [
      { id: 'decipher', hpDelta: -8, sanDelta: -22, upgradeRandom: true, grantRare: true },
      { id: 'seal', hpDelta: 12, sanDelta: 12 },
      { id: 'burn', removeStarter: true },
    ],
  },
  whispering_stars: {
    id: 'whispering_stars',
    stage: 3,
    icon: 'stars',
    choices: [
      { id: 'embrace', hpDelta: -6, sanDelta: -25, awakeningDelta: 60 },
      { id: 'purge', removeStarter: true, hpDelta: 8, sanDelta: 12 },
      { id: 'fortify', upgradeRandom: true },
    ],
  },
  elder_murals: {
    id: 'elder_murals',
    stage: 1,
    icon: 'scroll',
    choices: [
      { id: 'study', hpDelta: -6, sanDelta: -20, upgradeRandom: true, grantRare: true },
      { id: 'sketch', hpDelta: 8, sanDelta: 10 },
      { id: 'shatter', removeStarter: true },
    ],
  },
  whateley_diary: {
    id: 'whateley_diary',
    stage: 2,
    icon: 'book',
    choices: [
      { id: 'invoke', hpDelta: -8, sanDelta: -22, awakeningDelta: 50, grantRare: true },
      { id: 'bless', hpDelta: 10, sanDelta: 12 },
      { id: 'burn_pages', removeStarter: true, upgradeRandom: true },
    ],
  },
  trapezohedron_spire: {
    id: 'trapezohedron_spire',
    stage: 1,
    icon: 'eye',
    choices: [
      { id: 'gaze', hpDelta: -6, sanDelta: -24, upgradeRandom: true, grantRare: true },
      { id: 'extinguish', hpDelta: 10, sanDelta: 12 },
      { id: 'seal_box', removeStarter: true, awakeningDelta: 40 },
    ],
  },
  kadath_gate: {
    id: 'kadath_gate',
    stage: 1,
    icon: 'stars',
    choices: [
      { id: 'bargain', hpDelta: -6, sanDelta: -18, awakeningDelta: 55, grantRare: true },
      { id: 'ulthar_rest', hpDelta: 12, sanDelta: 14 },
      { id: 'shed_dream', removeStarter: true, upgradeRandom: true },
    ],
  },
};

export function getEventForStage(stageId) {
  return (
    Object.values(STORY_EVENTS).find((ev) => ev.stage === stageId) ||
    STORY_EVENTS.drowned_altar
  );
}
