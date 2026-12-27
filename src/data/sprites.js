/**
 * Pure-JavaScript 2D pixel-art sprite registry.
 * Aggregates modular sprite definitions (heroes, enemies, bosses, props).
 * '.' denotes a transparent pixel.
 */

import { BOSS_SPRITES } from './sprites/bosses.js';
import { ENEMY_SPRITES } from './sprites/enemies.js';
import { HERO_SPRITES } from './sprites/heroes.js';
import { NPC_SPRITES } from './sprites/npcs.js';
import { PROP_SPRITES } from './sprites/props.js';

export { HERO_SPRITES, ENEMY_SPRITES, BOSS_SPRITES, PROP_SPRITES, NPC_SPRITES };

export const SPRITES = {
  ...HERO_SPRITES,
  ...ENEMY_SPRITES,
  ...BOSS_SPRITES,
  ...PROP_SPRITES,
  ...NPC_SPRITES,
};

/**
 * Resolves the array of pixel grids for a given sprite and motion key.
 * Falls back gracefully from motion -> idle -> single grid.
 */
export function getSpriteFrames(name, motion = 'idle') {
  const sprite = SPRITES[name];
  if (!sprite) return [];

  if (sprite.motions) {
    if (sprite.motions[motion]?.length) {
      return sprite.motions[motion];
    }
    if (sprite.motions.idle?.length) {
      return sprite.motions.idle;
    }
  }

  return sprite.grid ? [sprite.grid] : [];
}
