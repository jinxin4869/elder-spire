/**
 * Motion-comic scene catalog mapping Grand Opening cuts and all 5 Lovecraft
 * scenarios to their high-detail 16:9 WebP illustrations, live Canvas FX layers,
 * GSAP camera choreography, and synced audio cues.
 */

export const GRAND_OPENING_CUTS = ['grand_cut1', 'grand_cut2', 'grand_cut3'];

export const MOTION_SCENES = {
  grand_cut1: {
    id: 'grand_cut1',
    image: '/images/openings/grand-cut1-storm.webp',
    fallbackScenarioId: 'miskatonic_study',
    fx: 'storm',
    sfx: 'thunder',
    camera: {
      from: { scale: 1.18, xPercent: -2.2, yPercent: 1.5 },
      to: { scale: 1.04, xPercent: 1.8, yPercent: -1.2 },
      duration: 9,
      flash: true,
      shake: true,
    },
  },
  grand_cut2: {
    id: 'grand_cut2',
    image: '/images/openings/grand-cut2-dispatches.webp',
    fallbackScenarioId: 'miskatonic_study',
    fx: 'sparks',
    sfx: 'skill',
    camera: {
      from: { scale: 1.08, xPercent: 3.0, yPercent: 2.0 },
      to: { scale: 1.17, xPercent: -2.6, yPercent: -1.8 },
      duration: 10,
      flash: false,
      shake: false,
    },
  },
  grand_cut3: {
    id: 'grand_cut3',
    image: '/images/openings/grand-cut3-ledger.webp',
    fallbackScenarioId: 'miskatonic_study',
    fx: 'embers',
    sfx: 'click',
    camera: {
      from: { scale: 1.03, xPercent: 0, yPercent: -1.5 },
      to: { scale: 1.12, xPercent: 0, yPercent: 1.4 },
      duration: 11,
      flash: false,
      shake: false,
    },
  },
  elder_spire: {
    id: 'elder_spire',
    image: '/images/openings/elder_spire.webp',
    fallbackScenarioId: 'elder_spire',
    fx: 'fog',
    sfx: 'thunder',
    cuts: [
      {
        from: { scale: 1.06, xPercent: -2.5, yPercent: 0.8 },
        to: { scale: 1.14, xPercent: 2.2, yPercent: -0.8 },
        duration: 9,
        flash: false,
        shake: false,
      },
      {
        from: { scale: 1.18, xPercent: 2.5, yPercent: 1.6 },
        to: { scale: 1.08, xPercent: -1.5, yPercent: -1.2 },
        duration: 8.5,
        flash: true,
        shake: false,
      },
    ],
  },
  mountains_of_madness: {
    id: 'mountains_of_madness',
    image: '/images/openings/mountains_of_madness.webp',
    fallbackScenarioId: 'mountains_of_madness',
    fx: 'blizzard',
    sfx: 'thunder',
    cuts: [
      {
        from: { scale: 1.08, xPercent: 2.4, yPercent: 1.4 },
        to: { scale: 1.16, xPercent: -2.4, yPercent: -1.4 },
        duration: 9.5,
        flash: false,
        shake: false,
      },
      {
        from: { scale: 1.2, xPercent: -2.0, yPercent: -2.0 },
        to: { scale: 1.06, xPercent: 1.5, yPercent: 1.0 },
        duration: 8.5,
        flash: false,
        shake: false,
      },
    ],
  },
  dunwich_horror: {
    id: 'dunwich_horror',
    image: '/images/openings/dunwich_horror.webp',
    fallbackScenarioId: 'dunwich_horror',
    fx: 'storm',
    sfx: 'thunder',
    cuts: [
      {
        from: { scale: 1.15, xPercent: -1.8, yPercent: 2.0 },
        to: { scale: 1.05, xPercent: 1.8, yPercent: -1.6 },
        duration: 9,
        flash: true,
        shake: true,
      },
      {
        from: { scale: 1.08, xPercent: 2.2, yPercent: -1.8 },
        to: { scale: 1.19, xPercent: -1.8, yPercent: 1.2 },
        duration: 8.5,
        flash: true,
        shake: false,
      },
    ],
  },
  haunter_of_the_dark: {
    id: 'haunter_of_the_dark',
    image: '/images/openings/haunter_of_the_dark.webp',
    fallbackScenarioId: 'haunter_of_the_dark',
    fx: 'void',
    sfx: 'thunder',
    cuts: [
      {
        from: { scale: 1.14, xPercent: 1.6, yPercent: 2.4 },
        to: { scale: 1.04, xPercent: -1.4, yPercent: -1.8 },
        duration: 9,
        flash: true,
        shake: false,
      },
      {
        from: { scale: 1.06, xPercent: -1.2, yPercent: -1.5 },
        to: { scale: 1.22, xPercent: 0.6, yPercent: 2.2 },
        duration: 8.5,
        flash: true,
        shake: true,
      },
    ],
  },
  dream_quest_kadath: {
    id: 'dream_quest_kadath',
    image: '/images/openings/dream_quest_kadath.webp',
    fallbackScenarioId: 'dream_quest_kadath',
    fx: 'starlight',
    sfx: 'skill',
    cuts: [
      {
        from: { scale: 1.06, xPercent: -2.8, yPercent: 1.0 },
        to: { scale: 1.15, xPercent: 2.6, yPercent: -1.2 },
        duration: 10,
        flash: false,
        shake: false,
      },
      {
        from: { scale: 1.16, xPercent: 2.4, yPercent: -1.4 },
        to: { scale: 1.06, xPercent: -2.0, yPercent: 1.0 },
        duration: 9,
        flash: false,
        shake: false,
      },
    ],
  },
};

export function resolveMotionScene(sceneKey, cutIndex = 0) {
  const def = MOTION_SCENES[sceneKey] || MOTION_SCENES.elder_spire;
  const camera = def.cuts ? def.cuts[cutIndex % def.cuts.length] : def.camera;
  return {
    ...def,
    camera,
  };
}
