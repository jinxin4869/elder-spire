/**
 * Pure-JavaScript Web Audio API 8-bit chiptune sound synthesizer.
 * Requires zero external audio assets and fails silently in non-browser environments.
 */

const SFX_STORAGE_KEY = 'elder_spire_sfx_muted_v1';

function readInitialSfxMuted() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(SFX_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

let audioCtx = null;
let muted = readInitialSfxMuted();
let sfxVolume = 0.8;

function getAudioContext() {
  if (muted) return null;
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'square', volume = 0.08, delay = 0, slideTo = null) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slideTo) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
  }

  const scaledVol = Math.max(0.0001, volume * sfxVolume);
  gain.gain.setValueAtTime(scaledVol, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration);
}

function playNoiseBurst(duration, volume = 0.08, delay = 0, cutoffHz = 900) {
  const ctx = getAudioContext();
  if (!ctx || typeof ctx.createBuffer !== 'function') return;

  const sampleRate = ctx.sampleRate || 44100;
  const length = Math.max(1, Math.floor(sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }

  const now = ctx.currentTime + delay;
  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(cutoffHz, now);
  filter.frequency.exponentialRampToValueAtTime(120, now + duration);

  const gain = ctx.createGain();
  const scaledVol = Math.max(0.0001, volume * sfxVolume);
  gain.gain.setValueAtTime(scaledVol, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  src.start(now);
  src.stop(now + duration);
}

export function setMuted(value) {
  muted = Boolean(value);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SFX_STORAGE_KEY, muted ? '1' : '0');
    } catch {
      // Ignore storage quota issues
    }
  }
}

export function isMuted() {
  return muted;
}

export function getSfxVolume() {
  return Math.round(sfxVolume * 100);
}

export function setSfxVolume(percent = 80) {
  const clamped = Math.max(0, Math.min(100, Math.round(Number(percent) || 0)));
  sfxVolume = clamped / 100;
  return clamped;
}

export const sfx = {
  click() {
    playTone(520, 0.05, 'square', 0.05, 0, 680);
  },
  attack() {
    playTone(280, 0.09, 'sawtooth', 0.08, 0, 95);
    playTone(180, 0.08, 'square', 0.06, 0.04, 70);
  },
  shield() {
    playTone(392, 0.08, 'triangle', 0.09, 0, 523);
    playTone(523, 0.12, 'triangle', 0.08, 0.06, 659);
  },
  skill() {
    playTone(440, 0.08, 'square', 0.06, 0, 587);
    playTone(659, 0.12, 'triangle', 0.07, 0.07, 880);
  },
  ultimateReady() {
    playTone(392, 0.09, 'square', 0.08, 0);
    playTone(523, 0.09, 'square', 0.08, 0.09);
    playTone(659, 0.09, 'square', 0.08, 0.18);
    playTone(784, 0.22, 'sawtooth', 0.09, 0.27);
  },
  ultimateCast() {
    playTone(196, 0.16, 'sawtooth', 0.1, 0, 65);
    playTone(523, 0.12, 'square', 0.08, 0.06, 1046);
    playTone(784, 0.24, 'triangle', 0.09, 0.16, 392);
  },
  hit() {
    playTone(150, 0.12, 'sawtooth', 0.09, 0, 55);
  },
  heal() {
    playTone(440, 0.1, 'triangle', 0.08, 0);
    playTone(554, 0.1, 'triangle', 0.08, 0.09);
    playTone(659, 0.16, 'triangle', 0.08, 0.18);
  },
  upgrade() {
    playTone(330, 0.08, 'square', 0.07, 0);
    playTone(494, 0.08, 'square', 0.07, 0.08);
    playTone(740, 0.18, 'square', 0.08, 0.16);
  },
  victory() {
    playTone(392, 0.1, 'square', 0.07, 0);
    playTone(494, 0.1, 'square', 0.07, 0.1);
    playTone(587, 0.1, 'square', 0.07, 0.2);
    playTone(784, 0.28, 'square', 0.08, 0.3);
  },
  defeat() {
    playTone(311, 0.18, 'sawtooth', 0.07, 0);
    playTone(277, 0.18, 'sawtooth', 0.07, 0.18);
    playTone(233, 0.32, 'sawtooth', 0.08, 0.36, 140);
  },
  bossIntro() {
    // Thunder rumble + dual detuned abyssal roar + impact slam
    playNoiseBurst(0.32, 0.09, 0.05, 1400);
    playTone(130, 0.52, 'sawtooth', 0.1, 0.12, 38);
    playTone(135, 0.52, 'sawtooth', 0.09, 0.14, 41);
    playNoiseBurst(0.28, 0.12, 0.52, 800);
    playTone(96, 0.46, 'square', 0.08, 0.54, 48);
  },
  cinemaThunder() {
    // Distant storm crackle + subtle atmospheric thunder rumble for motion-comic cuts
    playNoiseBurst(0.26, 0.06, 0.02, 1100);
    playTone(110, 0.44, 'triangle', 0.06, 0.08, 42);
  },
  bossFinisher() {
    // Hitstop impact + slow-motion descending resonance + victory chord
    playTone(180, 0.18, 'sawtooth', 0.12, 0, 48);
    playTone(520, 0.28, 'square', 0.08, 0.06, 130);
    playTone(392, 0.14, 'triangle', 0.08, 0.48);
    playTone(523, 0.14, 'triangle', 0.08, 0.62);
    playTone(784, 0.34, 'square', 0.09, 0.76);
  },
};
