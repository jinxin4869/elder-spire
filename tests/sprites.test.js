import { describe, expect, it } from 'vitest';
import { getSpriteFrames, SPRITES } from '../src/data/sprites.js';

const HERO_SPRITES = ['warrior', 'occultist', 'warden'];
const REQUIRED_MOTIONS = ['idle', 'attack', 'defend', 'hit'];

describe('pixel sprites & motions', () => {
  it('defines 16x16 multi-frame motions for all 3 hero avatars', () => {
    for (const hero of HERO_SPRITES) {
      const sprite = SPRITES[hero];
      expect(sprite.motions, `${hero} missing motions`).toBeDefined();

      for (const motion of REQUIRED_MOTIONS) {
        const frames = getSpriteFrames(hero, motion);
        expect(frames.length, `${hero}.${motion} should have frames`).toBeGreaterThanOrEqual(1);
        for (const grid of frames) {
          expect(grid.length, `${hero}.${motion} height`).toBe(16);
          for (const row of grid) {
            expect(row.length, `${hero}.${motion} row width`).toBe(16);
          }
        }
      }

      expect(getSpriteFrames(hero, 'idle').length).toBeGreaterThanOrEqual(2);
      expect(getSpriteFrames(hero, 'attack').length).toBeGreaterThanOrEqual(2);
    }
  });

  it('uses only valid palette keys and uniform row lengths across all sprites', () => {
    for (const [name, sprite] of Object.entries(SPRITES)) {
      const allGrids = sprite.motions
        ? Object.values(sprite.motions).flat()
        : [sprite.grid];

      for (const grid of allGrids) {
        const expectedWidth = grid[0].length;
        for (const row of grid) {
          expect(row.length, `${name} row width mismatch`).toBe(expectedWidth);
          for (const ch of row) {
            if (ch !== '.') {
              expect(sprite.palette[ch], `${name} missing palette color for '${ch}'`).toBeDefined();
            }
          }
        }
      }
    }
  });

  it('falls back cleanly for unknown motions and single-frame sprites', () => {
    expect(getSpriteFrames('warrior', 'nonexistent')).toEqual(SPRITES.warrior.motions.idle);
    expect(getSpriteFrames('deep_one', 'attack')).toEqual([SPRITES.deep_one.grid]);
    expect(getSpriteFrames('unknown_sprite')).toEqual([]);
  });
});
