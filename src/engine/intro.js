/**
 * First-launch Grand Opening persistence helper.
 * Shows the Miskatonic Library prologue & investigator ledger signing once
 * for brand-new players, and allows replaying anytime from Title or My Page.
 */

const GRAND_INTRO_STORAGE_KEY = 'elder_spire_grand_intro_v1';

export function isGrandIntroCompleted(
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  if (!storage) return false;
  try {
    return storage.getItem(GRAND_INTRO_STORAGE_KEY) === 'done';
  } catch {
    return false;
  }
}

export function markGrandIntroCompleted(
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  if (!storage) return;
  try {
    storage.setItem(GRAND_INTRO_STORAGE_KEY, 'done');
  } catch {
    // Ignore storage quota issues
  }
}

export function resetGrandIntroCompleted(
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  if (!storage) return;
  try {
    storage.removeItem(GRAND_INTRO_STORAGE_KEY);
  } catch {
    // Ignore storage issues
  }
}

export function shouldAutoShowGrandIntro({
  savedRun = null,
  lifetimeStats = null,
  storage = typeof window !== 'undefined' ? window.localStorage : null,
} = {}) {
  if (isGrandIntroCompleted(storage)) return false;
  if (savedRun) return false;
  if ((lifetimeStats?.totalRuns || 0) > 0) return false;
  if (lifetimeStats?.profileName) return false;
  return true;
}
