/**
 * 8x8 pixel-art SVG icon matrices and color palettes.
 * Replaces OS-dependent emojis with unified retro pixel iconography.
 * '.' denotes a transparent pixel.
 */

export const PIXEL_ICONS = {
  sword: {
    palette: {
      W: '#f8fafc',
      S: '#94a3b8',
      G: '#f6c453',
      H: '#92400e',
    },
    grid: [
      '......WW',
      '.....WWS',
      '....WWS.',
      '...WWS..',
      '.G.WS...',
      '..GG....',
      '.H..G...',
      'H.......',
    ],
  },

  shield: {
    palette: {
      R: '#e2e8f0',
      B: '#2563eb',
      L: '#67e8f9',
      D: '#1e3a8a',
    },
    grid: [
      '.RRRRRR.',
      'RBBLLBBR',
      'RBLBBLBR',
      'RBBBBBB.',
      'RBBLLBBR',
      '.RBDDBR.',
      '..RDDR..',
      '...RR...',
    ],
  },

  flame: {
    palette: {
      R: '#ef4444',
      O: '#f97316',
      Y: '#fef08a',
    },
    grid: [
      '....R...',
      '...RO...',
      '..RRO.R.',
      '.ROOORO.',
      '.ROYYOR.',
      '.ROYYOR.',
      '..ROOR..',
      '...RR...',
    ],
  },

  eye: {
    palette: {
      P: '#a855f7',
      L: '#e9d5ff',
      C: '#22d3ee',
      D: '#1e1b4b',
    },
    grid: [
      '........',
      '..PPPP..',
      '.PLCCLP.',
      'PLCDDDLP',
      'PLCDDDLP',
      '.PLCCLP.',
      '..PPPP..',
      '........',
    ],
  },

  skull: {
    palette: {
      G: '#86efac',
      D: '#166534',
      E: '#052e16',
    },
    grid: [
      '..GGGG..',
      '.GGGGGG.',
      '.GEGGEG.',
      '.GGGGGG.',
      '..GEEG..',
      '..DDDD..',
      '..D.D.D.',
      '........',
    ],
  },

  boss_skull: {
    palette: {
      R: '#fb7185',
      D: '#881337',
      Y: '#fde047',
      E: '#1f0912',
    },
    grid: [
      'Y.RRRR.Y',
      '.RRRRRR.',
      '.RYRRYR.',
      '.RRRRRR.',
      '..REER..',
      '..DDDD..',
      '.D.DD.D.',
      '........',
    ],
  },

  blood: {
    palette: {
      R: '#ef4444',
      D: '#991b1b',
      W: '#fecaca',
    },
    grid: [
      '...R....',
      '...RR...',
      '..RWR...',
      '..RWRR..',
      '.RRWRRD.',
      '.RRRRDD.',
      '..RRDD..',
      '...DD...',
    ],
  },

  lightning: {
    palette: {
      Y: '#fef08a',
      G: '#f59e0b',
    },
    grid: [
      '....YY..',
      '...YY...',
      '..YYG...',
      '.YYYYY..',
      '...GGY..',
      '..GGY...',
      '.GGY....',
      '.GG.....',
    ],
  },

  sparkle: {
    palette: {
      W: '#ffffff',
      C: '#67e8f9',
      G: '#fde047',
    },
    grid: [
      '...C....',
      '...C..G.',
      '..CWC...',
      'CCWWWCC.',
      '..CWC...',
      '.G.C....',
      '...C....',
      '........',
    ],
  },

  question: {
    palette: {
      Y: '#fde047',
      O: '#d97706',
    },
    grid: [
      '..YYYY..',
      '.YY..YY.',
      '.....YY.',
      '...YYY..',
      '...YO...',
      '........',
      '...YY...',
      '...OO...',
    ],
  },

  check: {
    palette: {
      G: '#4ade80',
      D: '#15803d',
    },
    grid: [
      '........',
      '......G.',
      '.....GG.',
      '.G..GGD.',
      '.GGGGD..',
      '..GGD...',
      '...D....',
      '........',
    ],
  },

  anvil: {
    palette: {
      L: '#cbd5e1',
      S: '#64748b',
      D: '#334155',
      Y: '#fde047',
    },
    grid: [
      '....Y...',
      '..Y...Y.',
      '.LLLLLL.',
      'SSSSSSSS',
      '..SSSS..',
      '...DD...',
      '..DDDD..',
      '.DDDDDD.',
    ],
  },

  wave: {
    palette: {
      W: '#e0f2fe',
      C: '#38bdf8',
      B: '#0284c7',
      D: '#075985',
    },
    grid: [
      '........',
      '..WWC...',
      '.WCCBB..',
      '.CB.BBD.',
      'CBB.BBDD',
      'BBBBBBDD',
      'DDDDDDDD',
      '........',
    ],
  },

  scroll: {
    palette: {
      P: '#fef3c7',
      D: '#d97706',
      T: '#78350f',
      R: '#dc2626',
    },
    grid: [
      '.DDDDDD.',
      'DPPPPPPD',
      '.PTTTP..',
      '.PPPPP..',
      '.PTTRP..',
      '.PPPPP..',
      'DPPPPPPD',
      '.DDDDDD.',
    ],
  },

  stars: {
    palette: {
      P: '#8b5cf6',
      D: '#312e81',
      Y: '#fde047',
      C: '#67e8f9',
    },
    grid: [
      '.Y...P..',
      '..PPPDD.',
      '.PDDCCDP',
      'PDCCYCDP',
      'PDCYCCDP',
      '.PDCCDP.',
      '..DDPP.C',
      '.....P..',
    ],
  },

  moon: {
    palette: {
      Y: '#fef08a',
      G: '#eab308',
    },
    grid: [
      '...YYY..',
      '..YYY...',
      '.YYY....',
      '.YYG....',
      '.YYG....',
      '.YYY....',
      '..YYGG..',
      '...GGG..',
    ],
  },

  chart: {
    palette: {
      G: '#4ade80',
      Y: '#facc15',
      R: '#fb7185',
      B: '#94a3b8',
    },
    grid: [
      '.....RR.',
      '.....RR.',
      '...Y.RR.',
      '...Y.RR.',
      '.G.Y.RR.',
      '.G.Y.RR.',
      '.G.Y.RR.',
      'BBBBBBBB',
    ],
  },

  book: {
    palette: {
      P: '#7c3aed',
      D: '#4c1d95',
      G: '#facc15',
      W: '#f8fafc',
    },
    grid: [
      '.PPPPPP.',
      'PPGGGGPP',
      'PPPPPDPP',
      'PPGGPPDP',
      'PPPPPPDP',
      'PPPPPPDP',
      '.WWWWWW.',
      '.DDDDDD.',
    ],
  },

  medal: {
    palette: {
      R: '#ef4444',
      Y: '#fde047',
      G: '#d97706',
    },
    grid: [
      '.RR..RR.',
      '..RRRR..',
      '..YYYY..',
      '.YYGGYY.',
      '.YGGGGY.',
      '.YYGGYY.',
      '..YYYY..',
      '........',
    ],
  },

  lock: {
    palette: {
      S: '#cbd5e1',
      G: '#94a3b8',
      D: '#475569',
      K: '#0f172a',
    },
    grid: [
      '..SSSS..',
      '.SS..SS.',
      '.SS..SS.',
      'GGGGGGGG',
      'GGGKKGGG',
      'GGGKKGGG',
      'DDDDDDDD',
      '........',
    ],
  },

  star: {
    palette: {
      Y: '#fef08a',
      G: '#f59e0b',
    },
    grid: [
      '...YY...',
      '...YY...',
      'YYYYYYYY',
      '.YYGGYY.',
      '..YGGY..',
      '.YY..YY.',
      'YY....YY',
      '........',
    ],
  },

  key: {
    palette: {
      W: '#f1f5f9',
      S: '#94a3b8',
      C: '#67e8f9',
    },
    grid: [
      '..WWWW..',
      '.WWCCWW.',
      '.WWCCWW.',
      '..WWWW..',
      '...SS...',
      '...SSS..',
      '...SS...',
      '...SSS..',
    ],
  },

  gem: {
    palette: {
      L: '#e9d5ff',
      P: '#a855f7',
      D: '#581c87',
      C: '#67e8f9',
    },
    grid: [
      '...LL...',
      '..LCCL..',
      '.LPCCPL.',
      'LPPPPPPL',
      'DPPPPPPD',
      '.DPPPPD.',
      '..DPPD..',
      '...DD...',
    ],
  },

  crown: {
    palette: {
      Y: '#fde047',
      G: '#d97706',
      R: '#ef4444',
      C: '#22d3ee',
    },
    grid: [
      '........',
      'Y..YY..Y',
      'Y.YYYY.Y',
      'YYYYYYYY',
      'YRYYYYCY',
      'GGGGGGGG',
      '.GGGGGG.',
      '........',
    ],
  },

  lantern: {
    palette: {
      D: '#475569',
      Y: '#fef08a',
      O: '#f97316',
      G: '#d97706',
    },
    grid: [
      '...DD...',
      '..DDDD..',
      '.DYYYYD.',
      '.DYOOYD.',
      '.DYOOYD.',
      '.DYYYYD.',
      '..DDDD..',
      '...GG...',
    ],
  },

  mask: {
    palette: {
      W: '#f8fafc',
      P: '#c084fc',
      D: '#3b0764',
    },
    grid: [
      '.WWWWPP.',
      'WWWWPPPP',
      'WDDWWDDP',
      'WWWWPPPP',
      'WWWDWPPP',
      '.WWDDPP.',
      '..WWPP..',
      '........',
    ],
  },

  heart: {
    palette: {
      R: '#f43f5e',
      D: '#9f1239',
      W: '#ffe4e6',
    },
    grid: [
      '........',
      '.RR..RR.',
      'RWRRRRRR',
      'RRRRRRRD',
      '.RRRRDD.',
      '..RRDD..',
      '...DD...',
      '........',
    ],
  },

  potion: {
    palette: {
      H: '#92400e',
      S: '#cbd5e1',
      G: '#34d399',
      L: '#a7f3d0',
      D: '#065f46',
    },
    grid: [
      '...HH...',
      '..SSSS..',
      '...SS...',
      '..SGGS..',
      '.SLGGGD.',
      '.SGGGGD.',
      '..DDDD..',
      '........',
    ],
  },
};

export const PIXEL_ICON_IDS = Object.keys(PIXEL_ICONS);
