/**
 * Tone.js-powered Gothic Lovecraftian BGM synthesizer (lazy-loaded on first user gesture).
 * Synthesizes 6 looping 64-step 4-voice tracks (title, camp, battle, boss, final_boss, victory)
 * with cathedral reverb, feedback delay, FM pipe organ, celesta, strings, and 8-bit drums.
 * Respects browser Autoplay policies, pauses in hidden tabs, and degrades safely in jsdom/SSR.
 */

import { BGM_TRACKS, SCENARIO_BATTLE_TRACKS, SCENARIO_TITLE_TRACKS } from './bgmTracks.js';

export { BGM_TRACKS, SCENARIO_BATTLE_TRACKS, SCENARIO_TITLE_TRACKS };
export const BGM_STORAGE_KEY = 'elder_spire_bgm_muted_v1';

export const SANITY_AUDIO_PROFILES = {
  lucid: { filterHz: 9500, detuneCents: 0, reverbBoost: 0, vibratoWet: 0 },
  frayed: { filterHz: 4200, detuneCents: -9, reverbBoost: 0.1, vibratoWet: 0.18 },
  madness: { filterHz: 2100, detuneCents: -24, reverbBoost: 0.22, vibratoWet: 0.42 },
};

export function resolveSanityAudioProfile(tier = 'lucid') {
  return SANITY_AUDIO_PROFILES[tier] || SANITY_AUDIO_PROFILES.lucid;
}

function readInitialMuted() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(BGM_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

let bgmMuted = readInitialMuted();
let bgmVolume = 0.75; // 0..1 linear gain (hooked to Settings in #145)
let currentTrackId = null;
let playingTrackId = null;
let currentSanityTier = 'lucid';
let unlocked = false;
let enginePromise = null;
let engine = null;
let activeEventId = null;
let playbackToken = 0;
let visibilityBound = false;

function hasWebAudio() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.AudioContext || window.webkitAudioContext);
}

async function loadToneEngine() {
  if (engine) return engine;
  if (!hasWebAudio()) return null;
  if (enginePromise) return enginePromise;

  enginePromise = import('tone')
    .then(async (Tone) => {
      const masterGain = new Tone.Gain(bgmMuted ? 0 : bgmVolume).toDestination();
      const masterFilter = new Tone.Filter({
        type: 'lowpass',
        frequency: 9500,
        Q: 0.7,
      }).connect(masterGain);

      const vibrato = new Tone.Vibrato({
        frequency: 1.6,
        depth: 0.16,
        wet: 0,
      }).connect(masterFilter);

      const reverb = new Tone.Reverb({ decay: 2.6, preDelay: 0.02, wet: 0.32 }).connect(
        vibrato
      );
      const delay = new Tone.FeedbackDelay({
        delayTime: '8n.',
        feedback: 0.2,
        wet: 0.16,
      }).connect(reverb);

      // Lead voices (Note: Tone.FMSynth applies -10 dB on its internal carrier, so -3/-4 dB matches -13/-14 dB)
      const organ = new Tone.FMSynth({
        harmonicity: 2,
        modulationIndex: 3.0,
        oscillator: { type: 'triangle' },
        modulation: { type: 'sine' },
        envelope: { attack: 0.025, decay: 0.2, sustain: 0.72, release: 0.45 },
        volume: -3,
      }).connect(delay);

      const celesta = new Tone.FMSynth({
        harmonicity: 3.5,
        modulationIndex: 4.2,
        oscillator: { type: 'sine' },
        modulation: { type: 'triangle' },
        envelope: { attack: 0.008, decay: 0.42, sustain: 0.2, release: 0.75 },
        volume: -4,
      }).connect(delay);

      const chiptune = new Tone.Synth({
        oscillator: { type: 'square' },
        envelope: { attack: 0.008, decay: 0.12, sustain: 0.4, release: 0.18 },
        volume: -16,
      }).connect(delay);

      const brass = new Tone.MonoSynth({
        oscillator: { type: 'sawtooth' },
        filter: { Q: 2, type: 'lowpass', rolloff: -24 },
        envelope: { attack: 0.015, decay: 0.16, sustain: 0.55, release: 0.25 },
        filterEnvelope: {
          attack: 0.02,
          decay: 0.18,
          sustain: 0.45,
          release: 0.25,
          baseFrequency: 360,
          octaves: 2.8,
        },
        volume: -14,
      }).connect(delay);

      // Scenario-specific signature lead timbres
      const crystal = new Tone.FMSynth({
        harmonicity: 5.5,
        modulationIndex: 6.5,
        oscillator: { type: 'sine' },
        modulation: { type: 'sine' },
        envelope: { attack: 0.003, decay: 0.28, sustain: 0.05, release: 0.45 },
        volume: -3,
      }).connect(delay);

      const folkBrass = new Tone.MonoSynth({
        oscillator: { type: 'sawtooth' },
        filter: { Q: 4.5, type: 'lowpass', rolloff: -24 },
        envelope: { attack: 0.02, decay: 0.14, sustain: 0.62, release: 0.22 },
        filterEnvelope: {
          attack: 0.015,
          decay: 0.16,
          sustain: 0.4,
          release: 0.2,
          baseFrequency: 280,
          octaves: 3.2,
        },
        volume: -12,
      }).connect(delay);

      const harpsichord = new Tone.Synth({
        oscillator: { type: 'sawtooth' },
        envelope: { attack: 0.002, decay: 0.14, sustain: 0.04, release: 0.12 },
        volume: -14,
      }).connect(delay);

      const dreamFlute = new Tone.Synth({
        oscillator: { type: 'sine' },
        envelope: { attack: 0.045, decay: 0.18, sustain: 0.72, release: 0.35 },
        volume: -12,
      }).connect(delay);

      // Harmony / Pad voices
      const strings = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'triangle' },
        envelope: { attack: 0.14, decay: 0.28, sustain: 0.65, release: 0.9 },
        volume: -14,
      }).connect(reverb);

      const arp = new Tone.Synth({
        oscillator: { type: 'triangle' },
        envelope: { attack: 0.005, decay: 0.1, sustain: 0.18, release: 0.12 },
        volume: -16,
      }).connect(reverb);

      const harp = new Tone.Synth({
        oscillator: { type: 'triangle' },
        envelope: { attack: 0.004, decay: 0.24, sustain: 0.05, release: 0.28 },
        volume: -14,
      }).connect(reverb);

      const pizz = new Tone.Synth({
        oscillator: { type: 'square' },
        envelope: { attack: 0.002, decay: 0.06, sustain: 0, release: 0.05 },
        volume: -18,
      }).connect(reverb);

      // Deep gothic synth bass (220 Hz filter base keeps bass audible on laptop & mobile speakers)
      const bass = new Tone.MonoSynth({
        oscillator: { type: 'sawtooth' },
        filter: { Q: 1.3, type: 'lowpass', rolloff: -12 },
        envelope: { attack: 0.01, decay: 0.2, sustain: 0.6, release: 0.3 },
        filterEnvelope: {
          attack: 0.01,
          decay: 0.15,
          sustain: 0.35,
          release: 0.22,
          baseFrequency: 220,
          octaves: 2.0,
        },
        volume: -13,
      }).connect(masterFilter);

      // 8-bit / orchestral percussion
      const kick = new Tone.MembraneSynth({
        pitchDecay: 0.045,
        octaves: 4.5,
        envelope: { attack: 0.002, decay: 0.22, sustain: 0, release: 0.25 },
        volume: -12,
      }).connect(masterFilter);

      const snare = new Tone.NoiseSynth({
        noise: { type: 'white' },
        envelope: { attack: 0.002, decay: 0.11, sustain: 0, release: 0.08 },
        volume: -19,
      }).connect(reverb);

      const hat = new Tone.NoiseSynth({
        noise: { type: 'pink' },
        envelope: { attack: 0.001, decay: 0.04, sustain: 0, release: 0.03 },
        volume: -25,
      }).connect(masterFilter);

      // Warm low cathedral tubular chime (replaces harsh high-pitched MetalSynth beep)
      const bell = new Tone.FMSynth({
        harmonicity: 2,
        modulationIndex: 2.6,
        oscillator: { type: 'sine' },
        modulation: { type: 'triangle' },
        envelope: { attack: 0.006, decay: 0.95, sustain: 0, release: 0.65 },
        modulationEnvelope: { attack: 0.005, decay: 0.4, sustain: 0, release: 0.25 },
        volume: -6,
      }).connect(reverb);

      // Crisp midnight clockwork tick for Haunter of the Dark suspense tracks
      const tick = new Tone.MembraneSynth({
        pitchDecay: 0.008,
        octaves: 1.5,
        envelope: { attack: 0.001, decay: 0.035, sustain: 0, release: 0.02 },
        volume: -17,
      }).connect(masterFilter);

      engine = {
        Tone,
        masterGain,
        masterFilter,
        vibrato,
        reverb,
        delay,
        leads: { organ, celesta, chiptune, brass, crystal, folkBrass, harpsichord, dreamFlute },
        pads: { strings, arp, harp, pizz },
        bass,
        perc: { kick, snare, hat, bell, tick },
      };

      bindVisibilityHandler();
      applySanityAudioModulation();
      return engine;
    })
    .catch(() => {
      enginePromise = null;
      return null;
    });

  return enginePromise;
}

function bindVisibilityHandler() {
  if (visibilityBound || typeof document === 'undefined') return;
  visibilityBound = true;
  document.addEventListener('visibilitychange', () => {
    if (!engine) return;
    const transport = engine.Tone.getTransport();
    if (document.hidden) {
      transport.pause();
    } else if (!bgmMuted && unlocked && currentTrackId) {
      if (activeEventId !== null && playingTrackId === currentTrackId) {
        transport.start();
      } else {
        startTrackPlayback(currentTrackId);
      }
    }
  });
}

function applySanityAudioModulation() {
  if (!engine) return;
  const profile = resolveSanityAudioProfile(currentSanityTier);
  const track = currentTrackId ? BGM_TRACKS[currentTrackId] : null;
  const baseReverb = track?.reverbWet ?? 0.35;

  engine.masterFilter.frequency.rampTo(profile.filterHz, 0.55);
  engine.vibrato.wet.rampTo(profile.vibratoWet, 0.55);
  engine.reverb.wet.value = Math.min(0.75, baseReverb + profile.reverbBoost);

  for (const lead of Object.values(engine.leads)) {
    if (lead?.detune?.rampTo) {
      lead.detune.rampTo(profile.detuneCents, 0.55);
    }
  }
  if (engine.pads?.arp?.detune?.rampTo) {
    engine.pads.arp.detune.rampTo(profile.detuneCents * 0.6, 0.55);
  }
}

function releaseAllVoices(eng) {
  if (!eng) return;
  try {
    eng.pads?.strings?.releaseAll?.();
  } catch {
    // Ignore synth release edge cases
  }
  const monoSynths = [
    ...Object.values(eng.leads || {}),
    eng.pads?.arp,
    eng.pads?.harp,
    eng.pads?.pizz,
    eng.bass,
    eng.perc?.bell,
  ];
  for (const synth of monoSynths) {
    try {
      synth?.triggerRelease?.();
    } catch {
      // Ignore synth release edge cases
    }
  }
}

function stopActiveSequence() {
  playbackToken += 1;
  playingTrackId = null;
  if (!engine) {
    activeEventId = null;
    return;
  }
  const transport = engine.Tone.getTransport();
  if (activeEventId !== null) {
    transport.clear(activeEventId);
    activeEventId = null;
  }
  transport.stop();
  transport.cancel(0);
  transport.position = 0;
  releaseAllVoices(engine);
}

async function startTrackPlayback(trackId) {
  if (bgmMuted || !unlocked || !trackId) return;
  if (typeof document !== 'undefined' && document.hidden) return;
  if (playingTrackId === trackId && activeEventId !== null) return;

  const track = BGM_TRACKS[trackId];
  if (!track) return;

  stopActiveSequence();
  const token = playbackToken;

  const eng = await loadToneEngine();
  if (token !== playbackToken || !eng || bgmMuted || currentTrackId !== trackId) return;

  try {
    await eng.Tone.start();
  } catch {
    return;
  }

  if (
    token !== playbackToken ||
    bgmMuted ||
    currentTrackId !== trackId ||
    (typeof document !== 'undefined' && document.hidden)
  ) {
    return;
  }

  const transport = eng.Tone.getTransport();
  if (activeEventId !== null) {
    transport.clear(activeEventId);
    activeEventId = null;
  }
  transport.stop();
  transport.cancel(0);
  transport.position = 0;
  releaseAllVoices(eng);

  eng.masterGain.gain.rampTo(bgmMuted ? 0 : bgmVolume, 0.08);
  eng.delay.wet.value = track.delayWet ?? 0.18;
  applySanityAudioModulation();

  transport.bpm.value = track.bpm || 110;

  const leadSynth = eng.leads[track.leadVoice] || eng.leads.organ;
  const isChordPad = track.padVoice === 'strings';
  const monoPadSynth = eng.pads[track.padVoice] || eng.pads.arp;
  const stepCount = track.lead.length;
  let stepIdx = 0;

  activeEventId = transport.scheduleRepeat(
    (time) => {
      if (
        token !== playbackToken ||
        bgmMuted ||
        currentTrackId !== trackId ||
        (typeof document !== 'undefined' && document.hidden)
      ) {
        return;
      }

      const idx = stepIdx;
      stepIdx = (stepIdx + 1) % stepCount;

      const leadNote = track.lead[idx];
      if (leadNote) {
        leadSynth.triggerAttackRelease(leadNote, track.subdivision === '16n' ? '16n' : '8n', time);
      }

      const harm = track.harmony?.[idx];
      if (harm) {
        if (Array.isArray(harm) && isChordPad) {
          eng.pads.strings.triggerAttackRelease(harm, '2n', time);
        } else if (typeof harm === 'string') {
          monoPadSynth.triggerAttackRelease(harm, '16n', time);
        }
      }

      const bassNote = track.bass?.[idx];
      if (bassNote) {
        eng.bass.triggerAttackRelease(bassNote, track.subdivision === '16n' ? '16n' : '4n', time);
      }

      const hit = track.perc?.[idx];
      if (hit === 'K') {
        eng.perc.kick.triggerAttackRelease('C1', '16n', time);
      } else if (hit === 'S') {
        eng.perc.snare.triggerAttackRelease('16n', time);
      } else if (hit === 'H') {
        eng.perc.hat.triggerAttackRelease('32n', time);
      } else if (hit === 'B') {
        eng.perc.bell.triggerAttackRelease('D3', '4n', time);
      } else if (hit === 'T') {
        eng.perc.tick.triggerAttackRelease('G5', '32n', time);
      }
    },
    track.subdivision || '8n',
    0
  );

  playingTrackId = trackId;
  transport.start();
}

export function resolveBgmTrack(run, selectedScenarioId = 'elder_spire') {
  if (!run) {
    return SCENARIO_TITLE_TRACKS[selectedScenarioId] || 'title';
  }
  if (run.screen === 'result') {
    return run.outcome === 'victory'
      ? 'victory'
      : SCENARIO_TITLE_TRACKS[run.scenarioId] || 'title';
  }
  if (run.screen === 'camp' || run.screen === 'event' || run.screen === 'reward') {
    return 'camp';
  }
  if (run.screen === 'battle' && run.battle?.enemy?.isBoss) {
    return (run.floor || 1) >= 15 ? 'final_boss' : 'boss';
  }
  if (run.screen === 'battle') {
    return SCENARIO_BATTLE_TRACKS[run.scenarioId] || 'battle';
  }
  return SCENARIO_TITLE_TRACKS[selectedScenarioId] || 'title';
}

export function isBgmMuted() {
  return bgmMuted;
}

export function setBgmMuted(
  value,
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  bgmMuted = Boolean(value);
  if (storage) {
    try {
      storage.setItem(BGM_STORAGE_KEY, bgmMuted ? '1' : '0');
    } catch {
      // Ignore storage quota issues
    }
  }
  if (bgmMuted) {
    stopActiveSequence();
    if (engine) {
      engine.masterGain.gain.rampTo(0, 0.04);
    }
  } else {
    unlocked = true;
    startTrackPlayback(currentTrackId);
  }
  return bgmMuted;
}

export function setBgmTrack(trackId) {
  const nextId = trackId && BGM_TRACKS[trackId] ? trackId : null;
  if (nextId === currentTrackId) return;
  currentTrackId = nextId;
  stopActiveSequence();
  if (currentTrackId) {
    startTrackPlayback(currentTrackId);
  }
}

export function unlockBgmPlayback() {
  if (unlocked) return;
  unlocked = true;
  if (currentTrackId) {
    startTrackPlayback(currentTrackId);
  }
}

export function stopBgm() {
  currentTrackId = null;
  stopActiveSequence();
}

export function getBgmSanityTier() {
  return currentSanityTier;
}

export function setBgmSanityTier(tier = 'lucid') {
  const normalized = SANITY_AUDIO_PROFILES[tier] ? tier : 'lucid';
  if (normalized === currentSanityTier) return currentSanityTier;
  currentSanityTier = normalized;
  applySanityAudioModulation();
  return currentSanityTier;
}

export function getBgmVolume() {
  return Math.round(bgmVolume * 100);
}

export function setBgmVolume(percent = 75) {
  const clamped = Math.max(0, Math.min(100, Math.round(Number(percent) || 0)));
  bgmVolume = clamped / 100;
  if (engine && !bgmMuted) {
    engine.masterGain.gain.rampTo(bgmVolume, 0.08);
  }
  return clamped;
}
