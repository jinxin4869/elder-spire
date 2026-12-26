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

  shoggoth_lord: {
    palette: {
      I: '#bae6fd', // frost crystal
      C: '#38bdf8', // glacial cyan
      B: '#0f172a', // abyssal ooze
      M: '#1e3a5f', // ooze mid
      G: '#4ade80', // toxic eyes
      Y: '#fef08a', // eye core
      P: '#a855f7', // eldritch shimmer
    },
    grid: [
      '....I....II....I....',
      '...IIC..CCCC..CII...',
      '..CCBBBBBBBBBBBBCC..',
      '.CBBMMGGGGGGGGMMBBC.',
      '.BBMGYBGYGGYGBYGMBB.',
      'BBMMBBBBBBBBBBBBMMBB',
      'BBPBBGGYBBBBYGGPBBPB',
      'BBMBBGYGBBBBGYYBMMBB',
      'BBBBBBBBBBBBBBBBBBBB',
      'BMMBBBBPBBBBPBBBBMMB',
      'BBMGGYBBMMMBBGYGGMBB',
      'BBMGYGBBBBBBBGYBGMBB',
      '.BBBBBBBBBBBBBBBBBB.',
      '.CBBBBMMBBBBMMBBBBC.',
      '..CBBBBBBBBBBBBBBC..',
      '..IBBB..BBBB..BBBI..',
      '.IIB...BBBBBB...BII.',
      '......BB....BB......',
      '.....CC......CC.....',
      '....................',
    ],
  },

  dunwich_horror: {
    palette: {
      V: '#4c1d95', // phantom violet
      P: '#a855f7', // spectral outline
      L: '#e9d5ff', // pale mist
      D: '#1e1b4b', // void core
      G: '#fde047', // blazing eyes
      R: '#f43f5e', // crimson maw
    },
    grid: [
      '..P....PP..PP....P..',
      '.PLP..PVVVVVVP..PLP.',
      '..PVPVVDDDDDDVVPVP..',
      '..PVDDGDDDDDDGDDVP..',
      '.PVDDGGLDDDDLGGDDVP.',
      '.PVDDDDDDDDDDDDDDVP.',
      'PVDDVVDDGGGGDDVVDDVP',
      'PVDDVDDDDDDDDDDVDDVP',
      'P.VDDDRRRRRRRRDDDV.P',
      '..VDDDGRRDRRGDDDDV..',
      '..PVDDDDDDDDDDDDVP..',
      '..PVVDDDDDDDDDDVVP..',
      '.PV.VVDVDDDDVDVV.VP.',
      'PV..VV.VVDDVV.VV..VP',
      'P...V..V.VV.V..V...P',
      '....P..P.VV.P..P....',
      '...L...L.PP.L...L...',
      '.........LL.........',
      '....................',
      '....................',
    ],
  },

  haunter_of_the_dark: {
    palette: {
      D: '#0f0b1a', // obsidian wing
      V: '#3b1d5e', // deep violet
      P: '#9333ea', // void rim
      R: '#ff2e55', // three-lobed eye
      W: '#fff1f2', // eye glint
      G: '#fbbf24', // trapezohedron glow
    },
    grid: [
      'P....D...GG...D....P',
      '.PP.DDD.GWWG.DDD.PP.',
      '.PDDDDDDVRRVDDDDDDP.',
      'PDDDDDDVRWWRVDDDDDDP',
      'DDDDDDVVRWRRVVDDDDDD',
      'DDDDDVDDVRRVDDVDDDDD',
      '.DDDVDDDDVVDDDDVDDD.',
      '.DDVVDDDDDDDDDDVVDD.',
      '..PVVDDDVVVVDDDVVP..',
      '..P..DDVDDDDVDD..P..',
      '.....DDVDDDDVDD.....',
      '....DDDVDDDDVDDD....',
      '....DD.VDDDDV.DD....',
      '...DD..DD..DD..DD...',
      '...P...DD..DD...P...',
      '......DD....DD......',
      '.....VV......VV.....',
      '....PP........PP....',
      '....................',
      '....................',
    ],
  },

  nyarlathotep_chaos: {
    palette: {
      G: '#f59e0b', // pharaoh gold
      Y: '#fef08a', // starlight glint
      V: '#7c3aed', // cosmic violet
      D: '#120d26', // abyssal robe
      C: '#38bdf8', // astral beam
      R: '#f43f5e', // burning eyes
    },
    grid: [
      '...Y....GYYG....Y...',
      '....C..GGGGGG..C....',
      '..V..GGGGGGGGGG..V..',
      '.VV..GGDDDDDDGG..VV.',
      '.V..GGDDRDDRDDGG..V.',
      '....GGDDDDDDDDGG....',
      '...VGDDDDGGDDDDGV...',
      '..VVDDGGGGGGGGDDVV..',
      '.VVDDDGGYCCYGGDDDVV.',
      'VVDDDDDDGYYGDDDDDDVV',
      'V.DDDDDDGGGGDDDDDD.V',
      '..DDDDVDDDDDDVDDDD..',
      '..DDDVDDDDDDDDVDDD..',
      '.VDD..DDDDDDDD..DDV.',
      '.V....DD.DD.DD....V.',
      '.....DD..DD..DD.....',
      '....VV...GG...VV....',
      '...CC....YY....CC...',
      '....................',
      '....................',
    ],
  },
};
