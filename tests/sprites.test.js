import { describe, expect, it } from 'vitest';
import { BOSS_SPRITES as BOSS_SPRITE_MAP, getSpriteFrames, SPRITES } from '../src/data/sprites.js';

const HERO_SPRITES = ['warrior', 'occultist', 'warden', 'heretic', 'detective'];
const BOSS_SPRITES = Object.keys(BOSS_SPRITE_MAP);
const REQUIRED_MOTIONS = ['idle', 'attack', 'defend', 'hit'];

describe('pixel sprites & motions', () => {
  it('defines 20x20 large pixel sprites for all stage bosses', () => {
    for (const boss of BOSS_SPRITES) {
      const frames = getSpriteFrames(boss, 'idle');
      expect(frames).toHaveLength(1);
      expect(frames[0].length, `${boss} height`).toBe(20);
      for (const row of frames[0]) {
        expect(row.length, `${boss} width`).toBe(20);
      }
    }
  });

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
