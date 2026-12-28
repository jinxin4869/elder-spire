import { describe, expect, it, vi } from 'vitest';
import {
  BGM_STORAGE_KEY,
  BGM_TRACKS,
  SCENARIO_BATTLE_TRACKS,
  SCENARIO_TITLE_TRACKS,
  getBgmSanityTier,
  isBgmMuted,
  resolveBgmTrack,
  resolveSanityAudioProfile,
  setBgmMuted,
  setBgmSanityTier,
  setBgmTrack,
  stopBgm,
} from '../src/audio/bgm.js';

describe('Tone.js Gothic 14-track BGM synthesizer (#148, #153, #155, #166)', () => {
  it('defines 14 distinct 64-step 4-voice tracks (5 scenario titles + 5 scenario battles + 4 shared) with distinct lead voices', () => {
    expect(Object.keys(BGM_TRACKS)).toEqual([
      'title',
      'title_antarctica',
      'title_dunwich',
      'title_haunter',
      'title_kadath',
      'camp',
      'battle',
      'battle_antarctica',
      'battle_dunwich',
      'battle_haunter',
      'battle_kadath',
      'boss',
      'final_boss',
      'victory',
    ]);
    expect(Object.keys(SCENARIO_TITLE_TRACKS)).toEqual([
      'elder_spire',
      'mountains_of_madness',
      'dunwich_horror',
      'haunter_of_the_dark',
      'dream_quest_kadath',
    ]);
    expect(Object.keys(SCENARIO_BATTLE_TRACKS)).toEqual([
      'elder_spire',
      'mountains_of_madness',
      'dunwich_horror',
      'haunter_of_the_dark',
      'dream_quest_kadath',
    ]);
    // All 5 scenario title tracks use 5 distinct signature lead instruments
    const titleVoices = Object.values(SCENARIO_TITLE_TRACKS).map((id) => BGM_TRACKS[id].leadVoice);
    expect(new Set(titleVoices).size).toBe(5);
    // All 5 scenario battle tracks use 5 distinct signature lead instruments
    const battleVoices = Object.values(SCENARIO_BATTLE_TRACKS).map((id) => BGM_TRACKS[id].leadVoice);
    expect(new Set(battleVoices).size).toBe(5);
    const validNoteRe = /^[A-G][#b]?[0-8]$/;
    for (const track of Object.values(BGM_TRACKS)) {
      expect(track.lead.length).toBe(64);
      expect(track.harmony.length).toBe(64);
      expect(track.bass.length).toBe(64);
      expect(track.perc.length).toBe(64);
      expect(track.bpm).toBeGreaterThanOrEqual(60);

      // Every note must use Tone.js-compliant pitch notation (# / b, never "Fs4" or "Cs4")
      for (const note of [...track.lead, ...track.bass]) {
        if (note !== null) {
          expect(note, `Invalid note "${note}" in ${track.id}`).toMatch(validNoteRe);
        }
      }
      for (const harm of track.harmony) {
        if (harm === null) continue;
        const notes = Array.isArray(harm) ? harm : [harm];
        for (const note of notes) {
          expect(note, `Invalid harmony note "${note}" in ${track.id}`).toMatch(validNoteRe);
        }
      }
    }
  });

  it('resolves the appropriate track across all 5 title scenarios, camp, battle, mid-boss, 15F final boss, and victory', () => {
    expect(resolveBgmTrack(null)).toBe('title');
    expect(resolveBgmTrack(null, 'elder_spire')).toBe('title');
    expect(resolveBgmTrack(null, 'mountains_of_madness')).toBe('title_antarctica');
    expect(resolveBgmTrack(null, 'dunwich_horror')).toBe('title_dunwich');
    expect(resolveBgmTrack(null, 'haunter_of_the_dark')).toBe('title_haunter');
    expect(resolveBgmTrack(null, 'dream_quest_kadath')).toBe('title_kadath');
    expect(resolveBgmTrack({ screen: 'camp' })).toBe('camp');
    expect(resolveBgmTrack({ screen: 'event' })).toBe('camp');
    expect(resolveBgmTrack({ screen: 'reward' })).toBe('camp');
    expect(resolveBgmTrack({ screen: 'result', outcome: 'victory' })).toBe('victory');
    expect(resolveBgmTrack({ screen: 'result', outcome: 'defeat' })).toBe('title');
    expect(
      resolveBgmTrack({ screen: 'result', outcome: 'defeat', scenarioId: 'dunwich_horror' })
    ).toBe('title_dunwich');
    expect(resolveBgmTrack({ screen: 'battle', floor: 2, battle: { enemy: { isBoss: false } } })).toBe(
      'battle'
    );
    expect(
      resolveBgmTrack({
        screen: 'battle',
        floor: 2,
        scenarioId: 'mountains_of_madness',
        battle: { enemy: { isBoss: false } },
      })
    ).toBe('battle_antarctica');
    expect(
      resolveBgmTrack({
        screen: 'battle',
        floor: 2,
        scenarioId: 'dunwich_horror',
        battle: { enemy: { isBoss: false } },
      })
    ).toBe('battle_dunwich');
    expect(
      resolveBgmTrack({
        screen: 'battle',
        floor: 2,
        scenarioId: 'haunter_of_the_dark',
        battle: { enemy: { isBoss: false } },
      })
    ).toBe('battle_haunter');
    expect(
      resolveBgmTrack({
        screen: 'battle',
        floor: 2,
        scenarioId: 'dream_quest_kadath',
        battle: { enemy: { isBoss: false } },
      })
    ).toBe('battle_kadath');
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

  it('never overlaps battle and boss BGM tracks across rapid switches or out-of-order Tone.start (#153)', async () => {
    vi.resetModules();

    let nextEventId = 1;
    const scheduled = new Map();
    const startResolvers = [];
    const triggeredNotes = [];

    const transport = {
      bpm: { value: 120 },
      position: 0,
      scheduleRepeat: vi.fn((cb, subdivision) => {
        const id = nextEventId++;
        scheduled.set(id, { cb, subdivision, bpm: transport.bpm.value });
        return id;
      }),
      clear: vi.fn((id) => {
        scheduled.delete(id);
      }),
      cancel: vi.fn(() => {
        scheduled.clear();
      }),
      stop: vi.fn(),
      start: vi.fn(),
      pause: vi.fn(),
    };

    const makeSynth = (name) => ({
      detune: { rampTo: vi.fn() },
      connect() {
        return this;
      },
      triggerAttackRelease: vi.fn((note) => {
        triggeredNotes.push({ name, note });
      }),
      triggerRelease: vi.fn(),
      releaseAll: vi.fn(),
    });

    vi.doMock('tone', () => ({
      Gain: function Gain() {
        this.gain = { rampTo: vi.fn() };
        this.toDestination = () => this;
      },
      Filter: function Filter() {
        this.frequency = { rampTo: vi.fn() };
        this.connect = () => this;
      },
      Vibrato: function Vibrato() {
        this.wet = { rampTo: vi.fn() };
        this.connect = () => this;
      },
      Reverb: function Reverb() {
        this.wet = { value: 0.36 };
        this.connect = () => this;
      },
      FeedbackDelay: function FeedbackDelay() {
        this.wet = { value: 0.18 };
        this.connect = () => this;
      },
      FMSynth: function FMSynth() {
        return makeSynth('fm');
      },
      Synth: function Synth() {
        return makeSynth('synth');
      },
      MonoSynth: function MonoSynth() {
        return makeSynth('mono');
      },
      PolySynth: function PolySynth() {
        return makeSynth('poly');
      },
      MembraneSynth: function MembraneSynth() {
        return makeSynth('kick');
      },
      NoiseSynth: function NoiseSynth() {
        return makeSynth('noise');
      },
      MetalSynth: function MetalSynth() {
        return makeSynth('bell');
      },
      start: vi.fn(
        () =>
          new Promise((resolve) => {
            startResolvers.push(resolve);
          })
      ),
      getTransport: () => transport,
    }));

    const originalAudioContext = window.AudioContext;
    window.AudioContext = function FakeAudioContext() {};
    const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

    try {
      const bgm = await import('../src/audio/bgm.js');
      bgm.setBgmMuted(false);
      bgm.unlockBgmPlayback();

      // Start battle track -> suspends at Tone.start()
      bgm.setBgmTrack('battle');
      await flush();
      expect(startResolvers.length).toBe(1);

      // Before battle's Tone.start() resolves, transition to boss track!
      bgm.setBgmTrack('boss');
      await flush();
      expect(startResolvers.length).toBe(2);

      // Resolve boss FIRST, then stale battle SECOND (out-of-order async race!)
      startResolvers[1]();
      await flush();
      expect(scheduled.size).toBe(1);
      expect(transport.bpm.value).toBe(BGM_TRACKS.boss.bpm);

      startResolvers[0]();
      await flush();

      // Still strictly 1 active event (boss only, never battle overlapping)
      expect(scheduled.size).toBe(1);
      expect(transport.bpm.value).toBe(BGM_TRACKS.boss.bpm);

      // Firing the single scheduled callback plays boss step 0 (C#4), never battle step 0 (D4)
      const [bossEntry] = [...scheduled.values()];
      bossEntry.cb(0);
      expect(triggeredNotes.some((n) => n.note === 'C#4')).toBe(true);
      expect(triggeredNotes.some((n) => n.note === 'D4')).toBe(false);

      // Switching back to battle cancels boss completely & leaves strictly 1 battle event
      bgm.setBgmTrack('battle');
      await flush();
      startResolvers[2]();
      await flush();
      expect(transport.cancel).toHaveBeenCalledWith(0);
      expect(scheduled.size).toBe(1);
      expect(transport.bpm.value).toBe(BGM_TRACKS.battle.bpm);

      // Even if the stale boss callback were somehow triggered later, token guard drops it
      const beforeCount = triggeredNotes.length;
      bossEntry.cb(1);
      expect(triggeredNotes.length).toBe(beforeCount);

      // Switching between scenario title themes plays warm low D3 bell (no shrill C5 beep)
      bgm.setBgmTrack('title_antarctica');
      await flush();
      startResolvers[3]();
      await flush();
      expect(scheduled.size).toBe(1);
      expect(transport.bpm.value).toBe(BGM_TRACKS.title_antarctica.bpm);
      const [antarcticaEntry] = [...scheduled.values()];
      antarcticaEntry.cb(0);
      expect(triggeredNotes.some((n) => n.note === 'F#5')).toBe(true);
      expect(triggeredNotes.some((n) => n.note === 'C5')).toBe(false);

      bgm.stopBgm();
      expect(scheduled.size).toBe(0);
    } finally {
      window.AudioContext = originalAudioContext;
      vi.doUnmock('tone');
      vi.resetModules();
    }
  });
});
