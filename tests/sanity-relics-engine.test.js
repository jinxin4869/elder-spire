import { describe, expect, it } from 'vitest';
import {
  BOSS_SPRITES,
  ENEMY_SPRITES,
  HERO_SPRITES,
  NPC_SPRITES,
  PROP_SPRITES,
  SPRITES,
} from '../src/data/sprites.js';
import { applyVictoryRelics, computeBattleStartRelicBonuses } from '../src/engine/relics.js';
import {
  applySanityHitPenalty,
  getAwakeningPlayBonus,
  getSanityStartStrengthBonus,
  getSanityTier,
  MADNESS_RECOIL_DAMAGE,
  MAX_SANITY,
  restoreSanity,
  SANITY_LOSS_BOSS_HIT,
  SANITY_LOSS_NORMAL_HIT,
} from '../src/engine/sanity.js';

describe('sanity engine module', () => {
  it('computes tiers, awakening bonuses, and start strength bonuses accurately', () => {
    expect(getSanityTier(MAX_SANITY)).toBe('lucid');
    expect(getSanityTier(60)).toBe('lucid');
    expect(getSanityTier(59)).toBe('frayed');
    expect(getSanityTier(30)).toBe('frayed');
    expect(getSanityTier(29)).toBe('madness');

    expect(getAwakeningPlayBonus(60)).toBe(0);
    expect(getAwakeningPlayBonus(59)).toBe(3);
    expect(getAwakeningPlayBonus(29)).toBe(6);

    expect(getSanityStartStrengthBonus(60)).toBe(0);
    expect(getSanityStartStrengthBonus(30)).toBe(0);
    expect(getSanityStartStrengthBonus(29)).toBe(1);
  });

  it('caps restored sanity at MAX_SANITY', () => {
    expect(restoreSanity(90, 25)).toBe(MAX_SANITY);
    expect(restoreSanity(40, 15)).toBe(55);
    expect(restoreSanity(undefined, 10)).toBe(MAX_SANITY);
  });

  it('applies normal and boss SAN hit penalties and madness recoil', () => {
    const normalHit = applySanityHitPenalty({ hp: 40, sanity: 80 }, false);
    expect(normalHit.player.sanity).toBe(80 - SANITY_LOSS_NORMAL_HIT);
    expect(normalHit.player.hp).toBe(40);
    expect(normalHit.recoilDamage).toBe(0);

    const bossHitIntoMadness = applySanityHitPenalty({ hp: 30, sanity: 32 }, true);
    expect(bossHitIntoMadness.player.sanity).toBe(32 - SANITY_LOSS_BOSS_HIT);
    expect(bossHitIntoMadness.player.hp).toBe(30 - MADNESS_RECOIL_DAMAGE);
    expect(bossHitIntoMadness.recoilDamage).toBe(MADNESS_RECOIL_DAMAGE);

    // No madness recoil if player is already at 0 HP
    const lethalHit = applySanityHitPenalty({ hp: 0, sanity: 10 }, false);
    expect(lethalHit.player.hp).toBe(0);
    expect(lethalHit.recoilDamage).toBe(0);
  });
});

describe('relics engine module', () => {
  it('aggregates battle-start relic bonuses and ignores unknown relic IDs', () => {
    expect(computeBattleStartRelicBonuses([])).toEqual({
      startBlock: 0,
      startDraw: 0,
      startAwakening: 0,
      startStrength: 0,
    });

    const bonuses = computeBattleStartRelicBonuses([
      'elder_pendant',
      'silver_key',
      'shining_trapezohedron',
      'innsmouth_tiara',
      'nonexistent_relic',
    ]);
    expect(bonuses).toEqual({
      startBlock: 5,
      startDraw: 1,
      startAwakening: 20,
      startStrength: 1,
    });
  });

  it('applies post-battle victory relics and respects HP/SAN caps', () => {
    const healed = applyVictoryRelics({
      hp: 40,
      maxHp: 50,
      sanity: 85,
      relics: ['miskatonic_lantern'],
    });
    expect(healed.hp).toBe(44);
    expect(healed.sanity).toBe(93);

    const capped = applyVictoryRelics({
      hp: 49,
      maxHp: 50,
      sanity: 98,
      relics: ['miskatonic_lantern', 'unknown_relic'],
    });
    expect(capped.hp).toBe(50);
    expect(capped.sanity).toBe(MAX_SANITY);
  });
});

describe('modular sprite registry', () => {
  it('merges hero, enemy, boss, prop, and npc sprites losslessly into SPRITES', () => {
    const totalSubEntries =
      Object.keys(HERO_SPRITES).length +
      Object.keys(ENEMY_SPRITES).length +
      Object.keys(BOSS_SPRITES).length +
      Object.keys(PROP_SPRITES).length +
      Object.keys(NPC_SPRITES).length;

    expect(Object.keys(SPRITES)).toHaveLength(totalSubEntries);
    expect(Object.keys(HERO_SPRITES)).toEqual([
      'warrior',
      'occultist',
      'warden',
      'heretic',
      'detective',
    ]);
    expect(Object.keys(NPC_SPRITES)).toHaveLength(10);
    expect(Object.keys(BOSS_SPRITES)).toHaveLength(15);
    expect(Object.keys(BOSS_SPRITES)).toEqual(
      expect.arrayContaining([
        'dagon_acolyte',
        'formless_spawn',
        'avatar_of_cthulhu',
        'shoggoth_lord',
        'dunwich_horror',
        'haunter_of_the_dark',
        'nyarlathotep_chaos',
        'elder_scientist',
        'mi_go_warden',
        'wilbur_whateley',
        'whateley_patriarch',
        'starry_priest',
        'shadow_stalker',
        'zoog_chieftain',
        'moon_beast_captain',
      ])
    );
    expect(Object.keys(PROP_SPRITES)).toEqual(['campfire']);
  });
});
