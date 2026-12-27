/**
 * Pure-JavaScript Web Audio API 8-bit chiptune BGM synthesizer.
 * Generates 3 looping Cthulhu-themed tracks (title, battle, boss) with zero audio assets.
 * Respects browser Autoplay policies (unlocks on first user gesture) and pauses in hidden tabs.
 */

export const BGM_STORAGE_KEY = 'elder_spire_bgm_muted_v1';

// Note frequencies in Hz (0 = rest)
const N = {
  _: 0,
  A2: 110.0,
  Bb2: 116.54,
  B2: 123.47,
  C3: 130.81,
  Cs3: 138.59,
  D3: 146.83,
  Eb3: 155.56,
  E3: 164.81,
  F3: 174.61,
  Fs3: 185.0,
  G3: 196.0,
  Ab3: 207.65,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  Cs4: 277.18,
  D4: 293.66,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  Ab4: 415.3,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  Cs5: 554.37,
  D5: 587.33,
};

export const BGM_TRACKS = {
  title: {
    id: 'title',
    stepMs: 280,
    leadWave: 'triangle',
    bassWave: 'sine',
    leadVol: 0.032,
    bassVol: 0.038,
    // D Phrygian nocturnal coastal motif
    lead: [
      N.D4, N._, N.Eb4, N.F4, N.A4, N._, N.G4, N.F4,
      N.Eb4, N._, N.D4, N.C4, N.D4, N._, N._, N._,
      N.A4, N._, N.Bb4, N.A4, N.G4, N._, N.F4, N.Eb4,
      N.D4, N.F4, N.Eb4, N.C4, N.D4, N._, N._, N._,
    ],
    bass: [
      N.D3, N._, N._, N._, N.D3, N._, N.A2, N._,
      N.Eb3, N._, N._, N._, N.C3, N._, N.D3, N._,
      N.F3, N._, N._, N._, N.G3, N._, N.Eb3, N._,
      N.D3, N._, N.A2, N._, N.D3, N._, N._, N._,
    ],
  },
  battle: {
    id: 'battle',
    stepMs: 185,
    leadWave: 'square',
    bassWave: 'triangle',
    leadVol: 0.022,
    bassVol: 0.036,
    // D Minor driving dungeon pulse
    lead: [
      N.D4, N.F4, N.A4, N.F4, N.G4, N._, N.F4, N.E4,
      N.D4, N.C4, N.D4, N.F4, N.E4, N._, N.C4, N._,
      N.D4, N.F4, N.A4, N.C5, N.Bb4, N._, N.A4, N.G4,
      N.A4, N.G4, N.F4, N.E4, N.D4, N._, N._, N._,
    ],
    bass: [
      N.D3, N.D3, N.A2, N.D3, N.G3, N.G3, N.F3, N.E3,
      N.D3, N.D3, N.C3, N.C3, N.A2, N.A2, N.C3, N.A2,
      N.D3, N.D3, N.F3, N.F3, N.G3, N.G3, N.E3, N.G3,
      N.A2, N.A2, N.C3, N.E3, N.D3, N._, N.A2, N._,
    ],
  },
  boss: {
    id: 'boss',
    stepMs: 145,
    leadWave: 'sawtooth',
    bassWave: 'square',
    leadVol: 0.02,
    bassVol: 0.028,
    // C# Phrygian / diminished urgent boss confrontation
    lead: [
      N.Cs4, N.D4, N.F4, N.Ab4, N.G4, N.F4, N.D4, N.Cs4,
      N.Cs4, N.G4, N.Ab4, N.Cs5, N.Bb4, N.Ab4, N.G4, N._,
      N.D4, N.F4, N.Ab4, N.D5, N.Cs5, N.Bb4, N.Ab4, N.F4,
      N.G4, N.F4, N.D4, N.Cs4, N.Ab3, N.Cs4, N._, N._,
    ],
    bass: [
      N.Cs3, N.Cs3, N.G3, N.Cs3, N.D3, N.D3, N.Ab3, N.D3,
      N.Cs3, N.Cs3, N.G3, N.Cs3, N.Eb3, N.Eb3, N.G3, N.Eb3,
      N.D3, N.D3, N.Ab3, N.D3, N.Cs3, N.Cs3, N.G3, N.Cs3,
      N.B2, N.B2, N.Cs3, N.Cs3, N.G3, N.Cs3, N.Cs3, N._,
    ],
  },
};

function readInitialMuted() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(BGM_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

let bgmCtx = null;
let bgmMuted = readInitialMuted();
let currentTrackId = null;
let stepIndex = 0;
let timerId = null;
let unlocked = false;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!bgmCtx) {
    bgmCtx = new Ctx();
  }
  if (bgmCtx.state === 'suspended') {
    bgmCtx.resume().catch(() => {});
  }
  return bgmCtx;
}

function playStepNote(ctx, freq, durationSec, wave, volume) {
  if (!freq || freq <= 0) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = wave;
  osc.frequency.setValueAtTime(freq, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(wave === 'sawtooth' ? 1400 : 2200, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.01);
}

function stopLoop() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startLoop() {
  stopLoop();
  if (bgmMuted || !unlocked || !currentTrackId) return;
  if (typeof document !== 'undefined' && document.hidden) return;

  const track = BGM_TRACKS[currentTrackId];
  if (!track) return;

  const ctx = getAudioContext();
  if (!ctx) return;

  const tick = () => {
    if (bgmMuted || !currentTrackId) {
      stopLoop();
      return;
    }
    if (typeof document !== 'undefined' && document.hidden) return;
    const active = BGM_TRACKS[currentTrackId];
    if (!active) return;

    const idx = stepIndex % active.lead.length;
    const durSec = (active.stepMs / 1000) * 0.88;
    playStepNote(ctx, active.lead[idx], durSec, active.leadWave, active.leadVol);
    playStepNote(ctx, active.bass[idx], durSec, active.bassWave, active.bassVol);
    stepIndex = (stepIndex + 1) % active.lead.length;
  };

  tick();
  timerId = setInterval(tick, track.stepMs);
}

export function resolveBgmTrack(run) {
  if (!run || run.screen === 'result') return 'title';
  if (run.screen === 'battle' && run.battle?.enemy?.isBoss) return 'boss';
  if (run.screen === 'battle') return 'battle';
  return 'title';
}

export function isBgmMuted() {
  return bgmMuted;
}

export function setBgmMuted(value, storage = typeof window !== 'undefined' ? window.localStorage : null) {
  bgmMuted = Boolean(value);
  if (storage) {
    try {
      storage.setItem(BGM_STORAGE_KEY, bgmMuted ? '1' : '0');
    } catch {
      // Ignore storage quota issues
    }
  }
  if (bgmMuted) {
    stopLoop();
  } else {
    unlocked = true;
    startLoop();
  }
  return bgmMuted;
}

export function setBgmTrack(trackId) {
  if (trackId === currentTrackId) return;
  currentTrackId = trackId && BGM_TRACKS[trackId] ? trackId : null;
  stepIndex = 0;
  if (!currentTrackId) {
    stopLoop();
    return;
  }
  startLoop();
}

export function unlockBgmPlayback() {
  if (unlocked) return;
  unlocked = true;
  startLoop();
}

export function stopBgm() {
  currentTrackId = null;
  stopLoop();
}
