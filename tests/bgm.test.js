import { describe, expect, it } from 'vitest';
import {
  BGM_STORAGE_KEY,
  BGM_TRACKS,
  isBgmMuted,
  resolveBgmTrack,
  setBgmMuted,
  setBgmTrack,
  stopBgm,
} from '../src/audio/bgm.js';

describe('Web Audio 8-bit BGM synthesizer', () => {
  it('defines 3 distinct looping chiptune tracks with matched melody and bass lengths', () => {
    expect(Object.keys(BGM_TRACKS)).toEqual(['title', 'battle', 'boss']);
    for (const track of Object.values(BGM_TRACKS)) {
      expect(track.lead.length).toBeGreaterThanOrEqual(16);
      expect(track.bass.length).toBe(track.lead.length);
      expect(track.stepMs).toBeGreaterThan(80);
    }
  });

  it('resolves the appropriate track based on game screen and boss status', () => {
    expect(resolveBgmTrack(null)).toBe('title');
    expect(resolveBgmTrack({ screen: 'camp' })).toBe('title');
    expect(resolveBgmTrack({ screen: 'result' })).toBe('title');
    expect(resolveBgmTrack({ screen: 'battle', battle: { enemy: { isBoss: false } } })).toBe(
      'battle'
    );
    expect(resolveBgmTrack({ screen: 'battle', battle: { enemy: { isBoss: true } } })).toBe(
      'boss'
    );
  });

  it('persists mute state cleanly in localStorage and fails safely without AudioContext', () => {
    window.localStorage.clear();
    setBgmMuted(true);
    expect(isBgmMuted()).toBe(true);
    expect(window.localStorage.getItem(BGM_STORAGE_KEY)).toBe('1');

    setBgmMuted(false);
    expect(isBgmMuted()).toBe(false);
    expect(window.localStorage.getItem(BGM_STORAGE_KEY)).toBe('0');

    expect(() => setBgmTrack('boss')).not.toThrow();
    expect(() => stopBgm()).not.toThrow();
  });
});
