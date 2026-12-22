/**
 * Pure-JavaScript 2D pixel-art sprite matrices (12x12) and color palettes.
 * '.' denotes a transparent pixel.
 */

export const SPRITES = {
  warrior: {
    palette: {
      H: '#d9e2ec', // steel helmet
      S: '#829ab1', // steel shadow
      F: '#f5cfa0', // face
      A: '#486581', // armor
      G: '#e8a848', // gold trim
      B: '#f0f4f8', // sword blade
      C: '#a63a3a', // cloak
      E: '#1f2933', // eyes / boots
    },
    grid: [
      '....HHHH....',
      '...HGGGGH...',
      '...HFFFFH..B',
      '...HFEFEH..B',
      '..CCAAAACC.B',
      '.CCAGGGGACB.',
      '.CCAAAAAAG..',
      '..C.AAAA....',
      '....A..A....',
      '...SS..SS...',
      '...EE..EE...',
      '............',
    ],
  },

  occultist: {
    palette: {
      R: '#4c2a85', // robe
      D: '#2c1654', // dark robe
      G: '#c084fc', // arcane glow
      E: '#5eead4', // glowing eyes
      S: '#8b5e3c', // staff wood
      O: '#f472b6', // orb core
    },
    grid: [
      '....RRRR....',
      '...RRRRRR..O',
      '..RRDDDDRRG.',
      '..RDEEDDR.S.',
      '...DDDDD..S.',
      '..RRRRRRR.S.',
      '.RRGGRRRRS..',
      '.RRRRRRRR...',
      '..RRDDRR....',
      '..RR..RR....',
      '..DD..DD....',
      '............',
    ],
  },

  warden: {
    palette: {
      A: '#3b8276', // teal armor
      D: '#1d4d46', // dark armor
      L: '#7be3ce', // elder sign glow
      H: '#cbd5e1', // helm
      E: '#102a43', // visor
      S: '#e2e8f0', // shield rim
    },
    grid: [
      '....HHHH....',
      '...HLLLLH...',
      '...HEEEEH...',
      '..DDDDDDDD..',
      '.SSSAAAAAD..',
      '.SLLAAAAAD..',
      '.SLSLAAAAD..',
      '.SLLAAAAAD..',
      '.SSS.AA.AA..',
      '.....DD.DD..',
      '....EEE.EE..',
      '............',
    ],
  },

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

  dagon_acolyte: {
    palette: {
      T: '#2c7a7b', // sea cloak
      L: '#81e6d9', // trident glow
      D: '#1d4044', // dark teal
      Y: '#f6e05e', // crown / eyes
      G: '#48bb78', // scales
    },
    grid: [
      '..Y..YY..Y..',
      '...YYYYYY.L.',
      '..TTGGGGTTL.',
      '..TGYGGYGTL.',
      '..TGGGGGGTL.',
      '.TTTDDDDTTL.',
      '.TTLLLLTTTL.',
      '.TTTTTTTT.L.',
      '..TTDDDDT...',
      '..TT...TT...',
      '.DDD...DDD..',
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

  formless_spawn: {
    palette: {
      D: '#171923', // void black
      V: '#553c9a', // deep violet
      L: '#d6bcfa', // eldritch glow
      R: '#f56565', // core eye
    },
    grid: [
      '..V......V..',
      '.VVDDDDDDVV.',
      'VVDDLLLLDDVV',
      'VDDLLRRLLDDV',
      'VDDLLLLLLDDV',
      '.VDDDDDDDDV.',
      '.VVDDDDDDVV.',
      '..VDDDDDDV..',
      '.VD.DDDD.DV.',
      'VD..D..D..DV',
      'V...V..V...V',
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

  avatar_of_cthulhu: {
    palette: {
      G: '#1e6b52', // eldritch jade
      L: '#48e5a7', // bioluminescent rune
      D: '#0f2f28', // wing dark
      R: '#ff4d6d', // blazing eyes
      P: '#9f7aea', // cosmic aura
    },
    grid: [
      'P.D..GG..D.P',
      'DDDGGRRGGDDD',
      'DDGGGGGGGGDD',
      'DDGGLGGLGGDD',
      'DDGGGGGGGGDD',
      '.DG.GLLG.GD.',
      '.DG.GGGG.GD.',
      '..G.G..G.G..',
      '..G.G..G.G..',
      '.LG.L..L.GL.',
      '.D........D.',
      '............',
    ],
  },

  campfire: {
    palette: {
      Y: '#fef08a', // bright flame
      O: '#f97316', // orange flame
      R: '#dc2626', // red flame
      W: '#78350f', // wood
      S: '#94a3b8', // stones
    },
    grid: [
      '.....YY.....',
      '....YOOY....',
      '...YOYYOY...',
      '...OROOOR...',
      '..ROROOORO..',
      '...ROOOOR...',
      '..WWWRRWWW..',
      '.WWWWWWWWWW.',
      '.SS.WWWW.SS.',
      '..SSSSSSSS..',
      '............',
      '............',
    ],
  },
};
