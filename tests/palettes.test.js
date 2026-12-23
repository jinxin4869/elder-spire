import { describe, expect, it } from 'vitest';
import {
  AVATAR_PALETTES,
  DEFAULT_PALETTE_ID,
  resolveSpritePalette,
} from '../src/data/palettes.js';
import { SPRITES } from '../src/data/sprites.js';

describe('avatar color palettes', () => {
  it('resolves non-mutating color overrides for all hero classes and themes', () => {
    const heroes = ['warrior', 'occultist', 'warden'];
    for (const hero of heroes) {
      const original = { ...SPRITES[hero].palette };

      for (const theme of AVATAR_PALETTES) {
        const resolved = resolveSpritePalette(hero, theme.id);
        expect(Object.keys(resolved)).toEqual(Object.keys(original));
        if (theme.id !== DEFAULT_PALETTE_ID) {
          expect(resolved).not.toEqual(original);
        }
      }

      // Base sprite palette remains untouched
      expect(SPRITES[hero].palette).toEqual(original);
    }
  });

  it('falls back to base palette for enemies or unknown theme IDs', () => {
    expect(resolveSpritePalette('deep_one', 'crimson')).toEqual(SPRITES.deep_one.palette);
    expect(resolveSpritePalette('warrior', 'unknown_theme')).toEqual(SPRITES.warrior.palette);
    expect(resolveSpritePalette('nonexistent', 'crimson')).toEqual({});
  });
});
