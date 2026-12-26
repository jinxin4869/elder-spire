/**
 * 12x12 pixel-art sprites for standard Cthulhu Mythos tower enemies.
 */

export const ENEMY_SPRITES = {
  deep_one: {
    palette: {
      G: '#2f855a', // scales
      L: '#68d391', // fin highlight
      D: '#1c4532', // deep shadow
      Y: '#f6e05e', // bulging eye
      T: '#edf2f7', // teeth
    },
    grid: [
      '....LLLL....',
      '...LGGGGL...',
      '..GGYGGYGG..',
      '..GGGGGGGG..',
      '..GGTTTTGG..',
      '.LGGDDDDGGL.',
      '.LGGGGGGGGL.',
      '..DGGGGGGD..',
      '...GG..GG...',
      '..DD....DD..',
      '.LL......LL.',
      '............',
    ],
  },

  cultist: {
    palette: {
      R: '#742a2a', // crimson hood
      D: '#3b1515', // shadow
      E: '#feb2b2', // eyes
      G: '#ecc94b', // dagger/gold
      S: '#cbd5e1', // blade
    },
    grid: [
      '....RRRR....',
      '...RRRRRR...',
      '..RRDDDDRR..',
      '..RDEEDDR...',
      '...RDDDD....',
      '..RRRRRRR.S.',
      '.RRRGRRRRS..',
      '.RRRRRRRRG..',
      '..RRRRRR....',
      '..RR..RR....',
      '..DD..DD....',
      '............',
    ],
  },

  mi_go: {
    palette: {
      P: '#d53f8c', // fungal body
      L: '#fbb6ce', // pale wing
      D: '#702459', // dark chitin
      E: '#63b3ed', // brain glow
    },
    grid: [
      '.LL......LL.',
      'LLLL.EE.LLLL',
      '.LLLEEEELLL.',
      '..LLPPPPPL..',
      '...PPPPPP...',
      '..DPPPPPPD..',
      '.DD.PPPP.DD.',
      '..D.P..P.D..',
      '...D....D...',
      '..D......D..',
      '............',
      '............',
    ],
  },

  nightgaunt: {
    palette: {
      B: '#1a202c', // pitch black
      P: '#4a5568', // slate wing
      G: '#805ad5', // eerie outline
    },
    grid: [
      'G..G....G..G',
      'GG.B....B.GG',
      'PPBBBBBBBBPP',
      'PPPBBBBBBPPP',
      '.PPBBBBBBPP.',
      '..PPBBBBPP..',
      '...BBBBBB...',
      '...BB..BB...',
      '..GB....BG..',
      '..G......G..',
      '............',
      '............',
    ],
  },

  shoggoth: {
    palette: {
      D: '#2d3748', // ooze dark
      M: '#4a5568', // ooze mid
      G: '#68d391', // toxic eye
      Y: '#faf089', // eye core
      P: '#9f7aea', // iridescence
    },
    grid: [
      '....MMMM....',
      '..MMGGGGMM..',
      '.MMGYGGYGMM.',
      '.MMDMMMMDMM.',
      'MMGPMMMMGPMM',
      'MMYMMMMMMYMM',
      'MMMMMMMMMMMM',
      'DMMGMMMMGMMD',
      'DMMYMMMMYMMD',
      '.DDDDDDDDDD.',
      '..DD.DD.DD..',
      '............',
    ],
  },

  star_vampire: {
    palette: {
      R: '#e53e3e', // crimson core
      P: '#fc8181', // glow
      D: '#63171b', // shadow
      W: '#fff5f5', // fangs
    },
    grid: [
      '...P....P...',
      '..PRRRRRRP..',
      '.PRRRRRRRRP.',
      '.PRWPRRPWRP.',
      '.PRRRRRRRRP.',
      '..DRWWWWDR..',
      '..DRRRRRRD..',
      '.DDR.RR.RDD.',
      '.D..R..R..D.',
      '....D..D....',
      '............',
      '............',
    ],
  },

  hound_of_tindalos: {
    palette: {
      B: '#2b6cb0', // angular blue
      C: '#63b3ed', // sharp highlight
      D: '#1a365d', // shadow
      R: '#feb2b2', // eyes
      W: '#edf2f7', // teeth
    },
    grid: [
      '.C........C.',
      '.CC..BB..CC.',
      '..CBBBBBBC..',
      '..BBRBBRBB..',
      '.CBBBBBBBBC.',
      '..BBWWWWBB..',
      '...BBBBBB...',
      '..DBBBBBBD..',
      '.DD.BBBB.DD.',
      '.D..B..B..D.',
      'C...C..C...C',
      '............',
    ],
  },

  star_spawn: {
    palette: {
      G: '#276749', // abyssal green
      L: '#48bb78', // bright ridge
      D: '#1c4532', // dark wing
      R: '#f56565', // eyes
    },
    grid: [
      'D...GGGG...D',
      'DD.GRGGRG.DD',
      'DDDGGGGGGDDD',
      'DDGGLGGLGGDD',
      '.DGGGGGGGGD.',
      '..GGGGGGGG..',
      '..G.G..G.G..',
      '..G.G..G.G..',
      '...D....D...',
      '..DD....DD..',
      '............',
      '............',
    ],
  },

  elder_thing: {
    palette: {
      C: '#4fd1c5', // crystal cyan
      B: '#285e61', // barrel body
      Y: '#ecc94b', // star head
      W: '#e6fffa', // highlight
    },
    grid: [
      '.....YY.....',
      '...YYYYYY...',
      '....YWWY....',
      '.C..BBBB..C.',
      'CC.BBBBBB.CC',
      'C..BCBBCB..C',
      '...BBBBBB...',
      '...BBBBBB...',
      '..BB.BB.BB..',
      '.CC..CC..CC.',
      '............',
      '............',
    ],
  },

  giant_penguin: {
    palette: {
      W: '#f1f5f9', // albino plumage
      S: '#94a3b8', // frost shadow
      I: '#bae6fd', // icy glint
      O: '#f59e0b', // pale beak
      P: '#f472b6', // blind eyes
    },
    grid: [
      '....WWWW....',
      '...WWWWWW...',
      '..WWPWWPWW..',
      '..WWWOOWWW..',
      '..SWWWWWWS..',
      '.SSWWIWWISS.',
      '.SSWWWWWWSS.',
      '.SSWWWWWWSS.',
      '..SWWWWWWS..',
      '...SS..SS...',
      '..OO....OO..',
      '............',
    ],
  },

  whateley_acolyte: {
    palette: {
      D: '#1e1b4b', // dark coat
      V: '#5b21b6', // hood
      G: '#fde047', // tome rune
      E: '#a78bfa', // eyes
      P: '#fef3c7', // parchment
    },
    grid: [
      '....VVVV....',
      '...VVVVVV...',
      '..VVDDDDVV..',
      '..VDEEDDV...',
      '...VDDDD....',
      '..VVVVVVV.P.',
      '.VVVGVVPGGP.',
      '.VVVVVVVPPP.',
      '..DDDDDD....',
      '..DD..DD....',
      '..VV..VV....',
      '............',
    ],
  },

  starry_acolyte: {
    palette: {
      D: '#17153b', // starry robe
      P: '#7c3aed', // violet cowl
      G: '#fbbf24', // star sigil
      E: '#f43f5e', // eyes
      L: '#e9d5ff', // shard glow
    },
    grid: [
      '....PPPP....',
      '...PPPPPP...',
      '..PPDDDDPP..',
      '..PPDEEDPP..',
      '...PDDDDP...',
      '..PPPPPPP.L.',
      '.PPPGPPPLGL.',
      '.PPPPPPPLLL.',
      '..DDDDDD....',
      '..DD..DD....',
      '..PP..PP....',
      '............',
    ],
  },

  moon_beast: {
    palette: {
      W: '#e2e8f0', // pale hide
      S: '#94a3b8', // lunar shadow
      P: '#f472b6', // snout tentacles
      D: '#1e293b', // dark shadow
      R: '#fb7185', // maw glow
    },
    grid: [
      '...WWWWWW...',
      '..WWWWWWWW..',
      '.WWPPPPPPWW.',
      '.WWPRRRRPWW.',
      '.SWWWWWWWWS.',
      'SSWWSSSSWWSS',
      'SSWWWWWWWWSS',
      '.SWWWWWWWWS.',
      '..SWWWWWWS..',
      '..SS....SS..',
      '.DD......DD.',
      '............',
    ],
  },
};
