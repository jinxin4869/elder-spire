/**
 * Pure-JavaScript 2D pixel-art sprite matrices and color palettes.
 * Playable hero classes use high-detail 16x16 multi-frame motions (idle, attack, defend, hit).
 * '.' denotes a transparent pixel.
 */

export const SPRITES = {
  warrior: {
    palette: {
      H: '#d9e2ec', // steel helmet highlight
      S: '#829ab1', // steel shadow
      F: '#f5cfa0', // skin
      A: '#486581', // plate armor
      D: '#243b53', // dark armor
      G: '#f0b44c', // gold trim
      B: '#f8fafc', // sword blade
      K: '#9fb3c8', // blade edge
      C: '#b83232', // crimson cloak
      R: '#7a1c1c', // cloak shadow
      E: '#102a43', // eyes / boots
      W: '#fef08a', // slash / parry glint
    },
    motions: {
      idle: [
        [
          '.....HHHHHH.....',
          '....HGGGGGGH....',
          '....HSSSSSSH..B.',
          '....HFFFFFFH..B.',
          '....HFEFFEFH..BK',
          '...CCHHHHHHCC.BK',
          '..CRAAAAAAAAACBK',
          '..CRAGGGGGGAACBK',
          '..CRAAAAAAAADG..',
          '..C.ADDDDDDA.G..',
          '....ADAAAADA....',
          '....AAA..AAA....',
          '....SSS..SSS....',
          '....DDD..DDD....',
          '...EEEE..EEEE...',
          '................',
        ],
        [
          '................',
          '.....HHHHHH.....',
          '....HGGGGGGH..B.',
          '....HSSSSSSH..B.',
          '....HFFFFFFH..BK',
          '....HFEFFEFH..BK',
          '..CCCHHHHHHCCC.K',
          '.CRAAAAAAAAAACBK',
          '.CRAGGGGGGAACG..',
          '..CRAAAAAAAADG..',
          '..C.ADDDDDDA....',
          '....ADAAAADA....',
          '....AAA..AAA....',
          '....SSS..SSS....',
          '...EEEE..EEEE...',
          '................',
        ],
      ],
      attack: [
        [
          '.........B......',
          '....HHHHHHB.....',
          '...HGGGGGGHB....',
          '...HSSSSSSH.K...',
          '...HFFFFFFHG....',
          '...HFEFFEFH.....',
          '..CCHHHHHHCC....',
          '.CRAAAAAAAAAC...',
          '.CRAGGGGGGAAC...',
          '..CRAAAAAAAAD...',
          '...ADDDDDDA.....',
          '....AAA.AAA.....',
          '...SSS...SSS....',
          '...DDD...DDD....',
          '..EEEE...EEEE...',
          '................',
        ],
        [
          '............WW..',
          '......HHHHHH.WW.',
          '.....HGGGGGGH.WW',
          '.....HSSSSSSH..W',
          '.....HFFFFFFH.BW',
          '.....HFEFFEFHBBW',
          '...CCHHHHHHHGGBW',
          '..CRAAAAAAAAAGBW',
          '..CRAGGGGGGAABW.',
          '...CRAAAAAAAAD..',
          '....ADDDDDDA....',
          '.....AAA..AAA...',
          '....SSS....SSS..',
          '....DDD....DDD..',
          '...EEEE....EEEE.',
          '................',
        ],
      ],
      defend: [
        [
          '...........W....',
          '.....HHHHHH.W...',
          '....HGGGGGGH.B..',
          '....HSSSSSSH.BK.',
          '....HFFFFFFH.BK.',
          '....HFEFFEFH.BK.',
          '...CCHHHHHHCBK..',
          '..CRAAAAAAAAGW..',
          '..CRAGGGGGGGW...',
          '..CRAAAAAAAAG...',
          '...ADDDDDDDA....',
          '...AAA...AAA....',
          '...SSS...SSS....',
          '...DDD...DDD....',
          '..EEEE...EEEE...',
          '................',
        ],
      ],
      hit: [
        [
          '................',
          '...HHHHHH.......',
          '..HGGGGGGH......',
          '..HSSSSSSH......',
          '..HFFFFFFH......',
          '..HFEFFEFH..B...',
          '.CCHHHHHHCC..B..',
          'CRAAAAAAAAAC..K.',
          'CRAGGGGGGAAC.G..',
          '.CRAAAAAAAAD....',
          '..ADDDDDDA......',
          '...AAA..AAA.....',
          '..SSS....SSS....',
          '..DDD....DDD....',
          '.EEEE....EEEE...',
          '................',
        ],
      ],
    },
  },

  occultist: {
    palette: {
      R: '#5b34a8', // arcane robe
      P: '#3b1d75', // robe mid shadow
      D: '#1e0e42', // deep void hood
      G: '#c084fc', // rune glow
      E: '#5eead4', // glowing eyes
      S: '#8b5e3c', // gnarled staff
      T: '#5c3a21', // staff dark
      O: '#f472b6', // eldritch orb
      W: '#fdf2f8', // orb core sparkle
      C: '#67e8f9', // arcane barrier cyan
    },
    motions: {
      idle: [
        [
          '.....RRRRRR.....',
          '....RRRRRRRR..O.',
          '...RRDDDDDDRRGWO',
          '...RDDDDDDDR..O.',
          '...RDEEDDEER..S.',
          '....DDDDDDD...S.',
          '...RRRRRRRRR..T.',
          '..RRGGGRRGGGR.S.',
          '..RRPRRRRRPRRS..',
          '..RRRRRRRRRRR...',
          '...RRPPRRPPR....',
          '...RRRRRRRRR....',
          '...RRPP.PPRR....',
          '...PPP...PPP....',
          '...DDD...DDD....',
          '................',
        ],
        [
          '.............G..',
          '.....RRRRRR.GOG.',
          '....RRRRRRRR.WO.',
          '...RRDDDDDDR.GO.',
          '...RDDDDDDDR..S.',
          '...RDEEDDEER..S.',
          '....DDDDDDD...T.',
          '..RRRRRRRRRRR.S.',
          '..RRGGGRRGGGTS..',
          '..RRPRRRRRPRR...',
          '...RRRRRRRRR....',
          '...RRPPRRPPR....',
          '...RRPP.PPRR....',
          '...PPP...PPP....',
          '...DDD...DDD....',
          '................',
        ],
      ],
      attack: [
        [
          '............W...',
          '...........GOG..',
          '....RRRRRR.GWO..',
          '...RRRRRRRR.G...',
          '..RRDDDDDDRR.S..',
          '..RDEEDDEER..S..',
          '...DDDDDDD..T...',
          '..RRRRRRRRRS....',
          '..RRGGGRRGGR....',
          '..RRPRRRRRPR....',
          '...RRRRRRRR.....',
          '...RRPPRRPP.....',
          '...RRPP.PPR.....',
          '...PPP...PP.....',
          '...DDD...DD.....',
          '................',
        ],
        [
          '.............C..',
          '.....RRRRRR.GOC.',
          '....RRRRRRRRGWWC',
          '...RRDDDDDDRGOWC',
          '...RDEEDDEER.GC.',
          '....DDDDDDD.S...',
          '...RRRRRRRRS....',
          '..RRGGGRRGGGR...',
          '..RRPRRRRRPRR...',
          '...RRRRRRRRR....',
          '...RRPPRRPPR....',
          '...RRPP.PPRR....',
          '...PPP...PPP....',
          '...DDD...DDD....',
          '................',
          '................',
        ],
      ],
      defend: [
        [
          '...........CC...',
          '.....RRRRRR..C..',
          '....RRRRRRRR.GC.',
          '...RRDDDDDDR..C.',
          '...RDEEDDEER.WC.',
          '....DDDDDDD..GC.',
          '...RRRRRRRRR.CC.',
          '..RRGGGRRGGRGC..',
          '..RRPRRRRRPR.C..',
          '...RRRRRRRRR.C..',
          '...RRPPRRPPRGC..',
          '...RRPP.PPRR.C..',
          '...PPP...PPP....',
          '...DDD...DDD....',
          '................',
          '................',
        ],
      ],
      hit: [
        [
          '................',
          '...RRRRRR.......',
          '..RRRRRRRR......',
          '.RRDDDDDDRR.....',
          '.RDEEDDEER...O..',
          '..DDDDDDD...G...',
          '.RRRRRRRRR..S...',
          'RRGGGRRGGGR.T...',
          'RRPRRRRRPRR.....',
          '.RRRRRRRRR......',
          '..RRPPRRPPR.....',
          '..RRPP.PPRR.....',
          '..PPP...PPP.....',
          '..DDD...DDD.....',
          '................',
          '................',
        ],
      ],
    },
  },

  warden: {
    palette: {
      H: '#cbd5e1', // steel helm
      M: '#94a3b8', // helm mid
      E: '#0f172a', // visor dark
      A: '#2f7a6e', // teal plate
      D: '#19453f', // dark teal plate
      L: '#7be3ce', // elder sign glow
      W: '#e6fffa', // bright sigil core
      S: '#e2e8f0', // shield steel rim
      B: '#1e3a44', // shield face
      G: '#f6c453', // crest gold
    },
    motions: {
      idle: [
        [
          '.....HHHHHH.....',
          '....HGGLLGGH....',
          '....HMMMMMMH....',
          '....HEEEEEHH....',
          '...DDDDDDDDDD...',
          '..DDAAAAAAAAAD..',
          '.SSSSAAAAAAAAD..',
          '.SBBBSAAALLAAD..',
          '.SBWBSAAAAAAAD..',
          '.SBLBSADDDDDDD..',
          '.SBWBSAAA..AAA..',
          '.SBBBSAAA..AAA..',
          '.SSSS.DDD..DDD..',
          '......MMM..MMM..',
          '.....EEEE..EEEE.',
          '................',
        ],
        [
          '................',
          '.....HHHHHH.....',
          '....HGGWWGGH....',
          '....HMMMMMMH....',
          '....HEEEEEHH....',
          '...DDDDDDDDDD...',
          '.SSSSAAAAAAAAD..',
          '.SBBBSAAAWWAAD..',
          '.SBLBSAAAAAAAD..',
          '.SBWBSADDDDDDD..',
          '.SBLBSAAA..AAA..',
          '.SBBBSAAA..AAA..',
          '.SSSS.DDD..DDD..',
          '......MMM..MMM..',
          '.....EEEE..EEEE.',
          '................',
        ],
      ],
      attack: [
        [
          '....HHHHHH......',
          '...HGGLLGGH.....',
          '...HMMMMMMH.....',
          '...HEEEEEHH.....',
          '..DDDDDDDDDD....',
          '.SSSSAAAAAAAD...',
          '.SBBBSAAAAAAD...',
          '.SBWBSAAAAAAD...',
          '.SBLBSADDDDDD...',
          '.SBWBSAAA..AAA..',
          '.SSSS.AAA..AAA..',
          '......DDD..DDD..',
          '.....MMM....MMM.',
          '....EEEE....EEEE',
          '................',
          '................',
        ],
        [
          '......HHHHHH....',
          '.....HGGWWGGH...',
          '.....HMMMMMMH.W.',
          '.....HEEEEEHH.LW',
          '....DDDDDDDDD.LW',
          '....AAAAAAAAASLW',
          '....AAAALLAAASBW',
          '....AAAAAAAAASLW',
          '....ADDDDDDDASBW',
          '....AAA..AAAASLW',
          '....AAA..AAAASW.',
          '....DDD...DDD...',
          '....MMM....MMM..',
          '...EEEE....EEEE.',
          '................',
          '................',
        ],
      ],
      defend: [
        [
          '..........WW....',
          '.....HHHHH.LL...',
          '....HGGWWGH.L...',
          '....HMMMMMH.SL..',
          '....HEEEEEHSBL..',
          '...DDDDDDDSBWL..',
          '...AAAAAAASBLL..',
          '...AAAAAAASBWL..',
          '...ADDDDDDSBBL..',
          '...AAA..AASSLL..',
          '...AAA..AAA.L...',
          '...DDD..DDD.....',
          '...MMM..MMM.....',
          '..EEEE..EEEE....',
          '................',
          '................',
        ],
      ],
      hit: [
        [
          '................',
          '...HHHHHH.......',
          '..HGGLLGGH......',
          '..HMMMMMMH......',
          '..HEEEEEHH......',
          '.DDDDDDDDDD.....',
          'SSSSAAAAAAAD....',
          'SBBBSAAAAAAD....',
          'SBWBSAAAAAAD....',
          'SBLBSADDDDDD....',
          'SBBBSAAA..AAA...',
          'SSSS.AAA..AAA...',
          '.....DDD..DDD...',
          '....MMM....MMM..',
          '...EEEE....EEEE.',
          '................',
        ],
      ],
    },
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
