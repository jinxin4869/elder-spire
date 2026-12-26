/**
 * 20x20 large pixel-art sprites for Stage Bosses (5F / 10F / 15F).
 */

export const BOSS_SPRITES = {
  dagon_acolyte: {
    palette: {
      T: '#2c7a7b', // sea cloak
      L: '#81e6d9', // trident glow
      W: '#e6fffa', // trident tip
      D: '#1d4044', // dark teal
      Y: '#f6c453', // crown / eyes
      G: '#48bb78', // scales
      S: '#1c4532', // scale shadow
    },
    grid: [
      '....Y...YY...Y...W..',
      '....YY.YYYY.YY..WLW.',
      '.....YYYYYYYY...LLL.',
      '....TTGGGGGGTT...L..',
      '...TTGYGGGGYGTT..L..',
      '...TTGGGGGGGGTT..L..',
      '...TTGGSSSSGGTT..L..',
      '..TTTTDDDDDDTTTT.L..',
      '.TTTTLLDDDDLLTTTTL..',
      '.TTTLLLLLLLLLLTTTL..',
      '.TTTTTDDDDDDTTTTTL..',
      '..TTTTTLLLLTTTTT.L..',
      '..TTTTDDDDDDTTTT.L..',
      '...TTTDDDDDDTTT..L..',
      '...TTTT....TTTT..L..',
      '...TTT......TTT.....',
      '..DDDD......DDDD....',
      '..DDD........DDD....',
      '.LLL..........LLL...',
      '....................',
    ],
  },

  formless_spawn: {
    palette: {
      D: '#171923', // void black
      M: '#2d2447', // void mid
      V: '#6b46c1', // deep violet
      L: '#d6bcfa', // eldritch glow
      R: '#ff4d6d', // core eyes
      W: '#fff5f5', // eye spark
    },
    grid: [
      '..V..............V..',
      '.VV..VV......VV..VV.',
      '.V.VVDDDDDDDDVV.V...',
      '..VVDDMMMMMMDDVV....',
      '.VVDDLLLLLLLLDDVV...',
      '.VDDLLWRRLLRRWLDV...',
      'VVDDLLLLLLLLLLLLDVV.',
      'VDDMDDDDDDDDDDDDMDV.',
      'VDDMLRLLDDDDRLMLDDV.',
      '.VDDMMMMMMMMMMMMDV..',
      '.VVDDDDDDDDDDDDDVV..',
      '..VVDDDDDDDDDDDVV...',
      '..VVDDMDDDDDMDDVV...',
      '.VVD..DDDDDDD..DVV..',
      '.VD...DD.D.DD...DV..',
      'VV...DD..D..DD...VV.',
      'V...VD...V...DV...V.',
      '....V....V....V.....',
      '....................',
      '....................',
    ],
  },

  avatar_of_cthulhu: {
    palette: {
      G: '#1e6b52', // eldritch jade
      M: '#2c8c6c', // jade mid
      L: '#5eead4', // bioluminescent rune
      D: '#0d2621', // wing dark
      R: '#ff4d6d', // blazing eyes
      W: '#fff5f5', // eye core
      P: '#a78bfa', // cosmic aura
    },
    grid: [
      'P..D....GGGG....D..P',
      '.PDDD..GMMMMG..DDDP.',
      '.DDDDDGGRWWRGGDDDDD.',
      'DDDDDDGGMMMMGGDDDDDD',
      'DDDDDMGGLLLLGGMDDDDD',
      'DDDDDMGGGGGGGGMDDDDD',
      '.DDDDMGGLGGLGGMDDDD.',
      '.DDD.MGGGGGGGGM.DDD.',
      '..DD..GGLGGLGG..DD..',
      '..D...GMGGGGMG...D..',
      '.....GG.GLLG.GG.....',
      '....GG..GGGG..GG....',
      '...GG.G.GGGG.G.GG...',
      '...G..G.G..G.G..G...',
      '..LG..G.G..G.G..GL..',
      '..D...L.L..L.L...D..',
      '.P...D..D..D..D...P.',
      '.....D........D.....',
      '....................',
      '....................',
    ],
  },
};
