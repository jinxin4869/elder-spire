/**
 * 3-Stage, 15-Floor Cthulhu Mythos tower definition.
 * Every 3rd floor within a stage is a Camp (Rest or Upgrade),
 * and every 5th floor is a Stage Boss.
 */

export const STAGES = [
  {
    id: 1,
    key: 'drowned_crypt',
    floors: [1, 2, 3, 4, 5],
    theme: {
      bgTop: '#0b191b',
      bgBottom: '#142a2d',
      accent: '#4cd6b5',
      particleColor: 'rgba(116, 232, 198, 0.45)',
      particleMode: 'mist',
    },
    enemyPool: ['deep_one', 'cultist', 'mi_go'],
    bossId: 'dagon_acolyte',
  },
  {
    id: 2,
    key: 'forbidden_archive',
    floors: [6, 7, 8, 9, 10],
    theme: {
      bgTop: '#130e24',
      bgBottom: '#23163b',
      accent: '#b47bff',
      particleColor: 'rgba(186, 134, 255, 0.5)',
      particleMode: 'runes',
    },
    enemyPool: ['nightgaunt', 'shoggoth', 'star_vampire'],
    bossId: 'formless_spawn',
  },
  {
    id: 3,
    key: 'rlyeh_abyss',
    floors: [11, 12, 13, 14, 15],
    theme: {
      bgTop: '#16090e',
      bgBottom: '#081b1a',
      accent: '#ff5d73',
      particleColor: 'rgba(255, 107, 129, 0.55)',
      particleMode: 'embers',
    },
    enemyPool: ['hound_of_tindalos', 'star_spawn', 'elder_thing'],
    bossId: 'avatar_of_cthulhu',
  },
];

export const TOTAL_FLOORS = 15;

export function getStageForFloor(floor) {
  return STAGES.find((stage) => stage.floors.includes(floor)) || STAGES[0];
}

export function getFloorType(floor) {
  if (floor === 7 || floor === 12) return 'event';
  const posInStage = ((floor - 1) % 5) + 1;
  if (posInStage === 3) return 'camp';
  if (posInStage === 5) return 'boss';
  return 'combat';
}
