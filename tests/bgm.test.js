import { describe, expect, it } from 'vitest';
import {
  BGM_STORAGE_KEY,
  BGM_TRACKS,
  getBgmSanityTier,
  isBgmMuted,
  resolveBgmTrack,
  resolveSanityAudioProfile,
  setBgmMuted,
  setBgmSanityTier,
  setBgmTrack,
  stopBgm,
} from '../src/audio/bgm.js';

describe('Tone.js Gothic 6-track BGM synthesizer (#148)', () => {
  it('defines 6 distinct 64-step 4-voice gothic tracks with matched lengths', () => {
    expect(Object.keys(BGM_TRACKS)).toEqual([
      'title',
      'camp',
      'battle',
      'boss',
      'final_boss',
      'victory',
    ]);
    for (const track of Object.values(BGM_TRACKS)) {
      expect(track.lead.length).toBe(64);
      expect(track.harmony.length).toBe(64);
      expect(track.bass.length).toBe(64);
      expect(track.perc.length).toBe(64);
      expect(track.bpm).toBeGreaterThanOrEqual(60);
    }
  });

  it('resolves the appropriate track across title, camp, battle, mid-boss, 15F final boss, and victory', () => {
    expect(resolveBgmTrack(null)).toBe('title');
    expect(resolveBgmTrack({ screen: 'camp' })).toBe('camp');
    expect(resolveBgmTrack({ screen: 'event' })).toBe('camp');
    expect(resolveBgmTrack({ screen: 'reward' })).toBe('camp');
    expect(resolveBgmTrack({ screen: 'result', outcome: 'victory' })).toBe('victory');
    expect(resolveBgmTrack({ screen: 'result', outcome: 'defeat' })).toBe('title');
    expect(resolveBgmTrack({ screen: 'battle', floor: 2, battle: { enemy: { isBoss: false } } })).toBe(
      'battle'
    );
    expect(resolveBgmTrack({ screen: 'battle', floor: 5, battle: { enemy: { isBoss: true } } })).toBe(
      'boss'
    );
    expect(resolveBgmTrack({ screen: 'battle', floor: 15, battle: { enemy: { isBoss: true } } })).toBe(
      'final_boss'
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

  it('modulates audio profile progressively across lucid, frayed, and madness SAN tiers (#147)', () => {
    const lucid = resolveSanityAudioProfile('lucid');
    const frayed = resolveSanityAudioProfile('frayed');
    const madness = resolveSanityAudioProfile('madness');

    expect(lucid.detuneCents).toBe(0);
    expect(frayed.filterHz).toBeLessThan(lucid.filterHz);
    expect(madness.filterHz).toBeLessThan(frayed.filterHz);
    expect(madness.detuneCents).toBeLessThan(frayed.detuneCents);
    expect(madness.vibratoWet).toBeGreaterThan(frayed.vibratoWet);

    expect(setBgmSanityTier('madness')).toBe('madness');
    expect(getBgmSanityTier()).toBe('madness');
    expect(setBgmSanityTier('unknown')).toBe('lucid');
  });
});
