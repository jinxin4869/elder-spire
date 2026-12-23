/**
 * Mid-run auto-save and resume persistence backed by localStorage.
 * Uses an explicit schema version for safe forward-compatibility.
 */

export const SAVE_STORAGE_KEY = 'elder_spire_active_run_v1';
export const SAVE_SCHEMA_VERSION = 1;

function getDefaultStorage() {
  return typeof window !== 'undefined' ? window.localStorage : null;
}

export function saveActiveRun(run, storage = getDefaultStorage()) {
  if (!storage || !run || run.screen === 'result') return false;
  try {
    const payload = {
      version: SAVE_SCHEMA_VERSION,
      savedAt: Date.now(),
      run,
    };
    storage.setItem(SAVE_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function loadActiveRun(storage = getDefaultStorage()) {
  if (!storage) return null;
  try {
    const raw = storage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      parsed.version !== SAVE_SCHEMA_VERSION ||
      !parsed.run ||
      typeof parsed.run.floor !== 'number' ||
      !parsed.run.player ||
      !Array.isArray(parsed.run.deck) ||
      parsed.run.screen === 'result'
    ) {
      return null;
    }
    return parsed.run;
  } catch {
    return null;
  }
}

export function clearActiveRun(storage = getDefaultStorage()) {
  if (!storage) return;
  try {
    storage.removeItem(SAVE_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}
