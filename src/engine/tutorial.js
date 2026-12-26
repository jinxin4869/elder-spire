/**
 * First-run interactive spotlight tutorial definitions, persistence, and guide tabs.
 */

export const TUTORIAL_STORAGE_KEY = 'elder_spire_tutorial_done_v1';

export const GUIDE_TABS = [
  { id: 'basics', icon: 'sword' },
  { id: 'awakening', icon: 'lightning' },
  { id: 'sanity', icon: 'eye' },
  { id: 'controls', icon: 'book' },
];

export const TUTORIAL_STEP_DEFS = [
  {
    id: 'step1',
    targets: ['[data-tutorial-target="enemy-intent"]'],
    tone: 'attack',
    icon: 'sword',
    badges: ['attack', 'defense'],
  },
  {
    id: 'step2',
    targets: ['[data-tutorial-target="energy"]', '[data-tutorial-target="hand"]'],
    tone: 'energy',
    icon: 'cards',
    badges: ['energy', 'attack', 'defense'],
  },
  {
    id: 'step3',
    targets: ['[data-tutorial-target="piles"]'],
    tone: 'defense',
    icon: 'book',
    badges: ['deck'],
  },
  {
    id: 'step4',
    targets: ['[data-tutorial-target="awakening"]'],
    tone: 'awakening',
    icon: 'lightning',
    badges: ['awakening', 'ultimate'],
  },
  {
    id: 'step5',
    targets: ['[data-tutorial-target="end-turn"]'],
    tone: 'attack',
    icon: 'flame',
    badges: ['turn'],
  },
  {
    id: 'step6',
    targets: [
      '[data-tutorial-target="san-btn"]',
      '[data-tutorial-target="deck-btn"]',
      '[data-tutorial-target="guide-btn"]',
    ],
    tone: 'sanity',
    icon: 'eye',
    badges: ['sanity', 'deck', 'guide'],
  },
];

export const TUTORIAL_STEPS = TUTORIAL_STEP_DEFS.map((step) => step.id);

function getDefaultStorage() {
  return typeof window !== 'undefined' ? window.localStorage : null;
}

export function isTutorialCompleted(storage = getDefaultStorage()) {
  if (!storage) return false;
  try {
    return storage.getItem(TUTORIAL_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function markTutorialCompleted(storage = getDefaultStorage()) {
  if (!storage) return false;
  try {
    storage.setItem(TUTORIAL_STORAGE_KEY, '1');
    return true;
  } catch {
    return false;
  }
}

export function resetTutorialCompleted(storage = getDefaultStorage()) {
  if (!storage) return false;
  try {
    storage.removeItem(TUTORIAL_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
