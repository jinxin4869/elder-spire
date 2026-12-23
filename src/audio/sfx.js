/**
 * Pure-JavaScript Web Audio API 8-bit chiptune sound synthesizer.
 * Requires zero external audio assets and fails silently in non-browser environments.
 */

let audioCtx = null;
let muted = false;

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

  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration);
}

export function setMuted(value) {
  muted = Boolean(value);
}

export function isMuted() {
  return muted;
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
    playTone(110, 0.28, 'sawtooth', 0.09, 0, 73);
    playTone(146, 0.22, 'square', 0.07, 0.14, 98);
    playTone(82, 0.42, 'sawtooth', 0.1, 0.32, 55);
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
