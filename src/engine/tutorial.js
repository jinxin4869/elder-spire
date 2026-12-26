/**
 * First-run tutorial persistence and guide tab metadata.
 */

export const TUTORIAL_STORAGE_KEY = 'elder_spire_tutorial_done_v1';

export const GUIDE_TABS = [
  { id: 'basics', icon: 'sword' },
  { id: 'awakening', icon: 'lightning' },
  { id: 'sanity', icon: 'eye' },
  { id: 'controls', icon: 'book' },
];

export const TUTORIAL_STEPS = ['step1', 'step2', 'step3'];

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
