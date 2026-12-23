import { SPRITES } from './sprites.js';

/**
 * Cthulhu Mythos color palette themes for playable hero avatars.
 * Overrides primary armor/robe, trim/rune, and accent keys without mutating base sprites.
 */
export const AVATAR_PALETTES = [
  {
    id: 'classic',
    swatch: '#4cd6b5',
    overrides: {},
  },
  {
    id: 'innsmouth',
    swatch: '#2dd4bf',
    overrides: {
      warrior: { A: '#1f6f68', D: '#11413d', C: '#0f766e', R: '#134e4a', G: '#5eead4' },
      occultist: { R: '#134e4a', P: '#0f3a38', D: '#072222', G: '#5eead4', O: '#38bdf8' },
      warden: { A: '#14b8a6', D: '#0f766e', L: '#99f6e4', G: '#38bdf8' },
    },
  },
  {
    id: 'crimson',
    swatch: '#f43f5e',
    overrides: {
      warrior: { A: '#7f1d1d', D: '#450a0a', C: '#e11d48', R: '#881337', G: '#fda4af' },
      occultist: { R: '#881337', P: '#4c0519', D: '#290410', G: '#fb7185', O: '#facc15' },
      warden: { A: '#9f1239', D: '#4c0519', L: '#fda4af', G: '#fb7185' },
    },
  },
  {
    id: 'yellow_sign',
    swatch: '#f6c453',
    overrides: {
      warrior: { A: '#92400e', D: '#451a03', C: '#d97706', R: '#78350f', G: '#fde047' },
      occultist: { R: '#854d0e', P: '#422006', D: '#271303', G: '#fde047', O: '#fb923c' },
      warden: { A: '#a16207', D: '#422006', L: '#fef08a', G: '#fde047' },
    },
  },
  {
    id: 'abyss',
    swatch: '#818cf8',
    overrides: {
      warrior: { A: '#1e293b', D: '#0f172a', C: '#4338ca', R: '#312e81', G: '#a5b4fc' },
      occultist: { R: '#1e1b4b', P: '#0f0d2e', D: '#050414', G: '#818cf8', O: '#c084fc' },
      warden: { A: '#312e81', D: '#1e1b4b', L: '#a5b4fc', G: '#c084fc' },
    },
  },
];

export const DEFAULT_PALETTE_ID = 'classic';

export function resolveSpritePalette(spriteName, themeId = DEFAULT_PALETTE_ID) {
  const base = SPRITES[spriteName]?.palette;
  if (!base) return {};

  const theme = AVATAR_PALETTES.find((item) => item.id === themeId);
  const classOverride = theme?.overrides?.[spriteName];
  if (!classOverride) {
    return { ...base };
  }
  return { ...base, ...classOverride };
}
