import { describe, expect, it } from 'vitest';
import {
  clearActiveRun,
  loadActiveRun,
  SAVE_STORAGE_KEY,
  saveActiveRun,
} from '../src/engine/persistence.js';
import { createRun } from '../src/engine/run.js';

describe('mid-run persistence', () => {
  it('saves and loads an active run cleanly', () => {
    const run = createRun({ playerName: 'Carter', classId: 'warden', seed: 123 });
    expect(saveActiveRun(run)).toBe(true);

    const loaded = loadActiveRun();
    expect(loaded).not.toBeNull();
    expect(loaded.floor).toBe(1);
    expect(loaded.player.name).toBe('Carter');
    expect(loaded.deck).toHaveLength(10);
  });

  it('ignores finished result runs and clears saved runs on request', () => {
    const run = createRun({ playerName: 'Carter', classId: 'warrior', seed: 456 });
    expect(saveActiveRun({ ...run, screen: 'result' })).toBe(false);
    expect(loadActiveRun()).toBeNull();

    saveActiveRun(run);
    clearActiveRun();
    expect(loadActiveRun()).toBeNull();
  });

  it('returns null safely on corrupt JSON or mismatched schema version', () => {
    window.localStorage.setItem(SAVE_STORAGE_KEY, '{not-valid-json');
    expect(loadActiveRun()).toBeNull();

    window.localStorage.setItem(
      SAVE_STORAGE_KEY,
      JSON.stringify({ version: 999, run: { floor: 2 } })
    );
    expect(loadActiveRun()).toBeNull();
  });
});
