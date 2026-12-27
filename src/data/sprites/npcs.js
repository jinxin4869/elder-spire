/**
 * 16x16 pixel-art portrait sprites for the 10 Lovecraft scenario NPCs
 * appearing in inter-stage (5F->6F and 10F->11F) cinematic dialogue scenes.
 */

export const NPC_SPRITES = {
  // Scenario 1: Elder Spire (Innsmouth)
  npc_zadok: {
    palette: {
      H: '#475569', // weathered cap
      B: '#334155', // cap brim / dark coat
      F: '#e6be98', // weathered skin
      E: '#0f172a', // eyes
      W: '#e2e8f0', // white beard & brows
      S: '#94a3b8', // beard shadow
      C: '#1e3a4c', // fisherman oilskin coat
      L: '#f6c453', // brass lantern glow
      K: '#78350f', // lantern rim
    },
    grid: [
      '....HHHHHHHH....',
      '...HHHHHHHHHH...',
      '..BBBBBBBBBBBB..',
      '....FFFFFFFF....',
      '...FFWWFFWWFF...',
      '...FFFEFFFEFF...',
      '...FFFFFFFFFF...',
      '...FWWWWWWWWF...',
      '..CCWWWWWWWWCC..',
      '..CCSWWWWWWSCC.K',
      '.CCBBSSWWSSBBCLK',
      '.CCBBBBBBBBBBCLK',
      '.CCBBBBBBBBBBCCK',
      '..CBBBBBBBBBBC..',
      '...BBBBBBBBBB...',
      '................',
    ],
  },

  npc_investigator: {
    palette: {
      H: '#5c4033', // fedora brown
      B: '#3b261d', // hat band
      F: '#f3cfa4', // skin
      E: '#111827', // eyes
      C: '#a1887f', // trenchcoat tan
      D: '#6d4c41', // coat lapel
      S: '#e2e8f0', // shirt collar
      T: '#991b1b', // crimson tie
      N: '#fef3c7', // field notebook page
    },
    grid: [
      '....HHHHHHHH....',
      '...HHHHHHHHHH...',
      '...BBBBBBBBBB...',
      '.HHHHHHHHHHHHHH.',
      '....FFFFFFFF....',
      '....FFEFFEFF....',
      '....FFFFFFFF....',
      '...CCDDSSDDCC...',
      '..CCCDDTTDDCCC..',
      '..CCCCDTTDCCCCN.',
      '..CCCCDDDDCCCNNN',
      '..CCCCCCCCCCCNNN',
      '..CCDDDDDDDDCC..',
      '..CCCCCCCCCCCC..',
      '...DDDDDDDDDD...',
      '................',
    ],
  },

  // Scenario 2: At the Mountains of Madness
  npc_dyer: {
    palette: {
      P: '#3b4f63', // polar parka
      D: '#1e2c3a', // parka shadow
      U: '#e5e7eb', // fur hood trim
      G: '#38bdf8', // snow goggles lens
      R: '#475569', // goggles frame
      F: '#ecc39b', // frostbitten skin
      W: '#cbd5e1', // graying beard
      E: '#0f172a', // eyes
      S: '#b45309', // wool scarf
    },
    grid: [
      '...PPPPPPPPPP...',
      '..PPUUUUUUUUPP..',
      '.PPUURRRRRRUUPP.',
      '.PPURGGWRGGURPP.',
      '.PPUUFFFFFFUUPP.',
      '.PPUUFEFFEFUUPP.',
      '.PPUUWWWWWWUUPP.',
      '..PPSSSSSSSSPP..',
      '..PPDDDDDDDDPP..',
      '.PPPDPPPPPPPDPP.',
      '.PPPDPPPPPPPDPP.',
      '.PPPDDDDDDDDDPP.',
      '.PPPPPPPPPPPPPP.',
      '..PPDDDDDDDDPP..',
      '...DDDDDDDDDD...',
      '................',
    ],
  },

  npc_danforth: {
    palette: {
      H: '#4b5563', // expedition hood
      U: '#f1f5f9', // white fur rim
      F: '#f7d8bc', // pale skin
      E: '#0f172a', // wide eyes
      W: '#ffffff', // eye sclera
      S: '#0ea5e9', // winter scarf
      C: '#334155', // heavy coat
      D: '#1e293b', // coat shadow
      K: '#f59e0b', // compass strap
    },
    grid: [
      '...HHHHHHHHHH...',
      '..HHUUUUUUUUHH..',
      '.HHUFFFFFFFFUHH.',
      '.HHUFWEFFWEFUHH.',
      '.HHUFFFFFFFFUHH.',
      '.HHUFFFEEFFFUHH.',
      '..HHSSSSSSSSHH..',
      '..HSSSSSSSSSSH..',
      '.CCCKCCCCCCKCCC.',
      '.CCCKCCCCCCKCCC.',
      '.CCCDCCCCCCCDCC.',
      '.CCCDDDDDDDCDCC.',
      '.CCCCCCCCCCCCCC.',
      '..CCDDDDDDDDCC..',
      '...DDDDDDDDDD...',
      '................',
    ],
  },

  // Scenario 3: The Dunwich Horror
  npc_armitage: {
    palette: {
      W: '#f1f5f9', // silver hair
      S: '#cbd5e1', // hair shadow
      F: '#f2caa0', // skin
      G: '#facc15', // gold spectacles
      E: '#0f172a', // eyes
      C: '#4a5d4e', // tweed coat
      D: '#2d3a30', // tweed shadow
      V: '#7c2d12', // vest
      B: '#fef08a', // open grimoire glow
      K: '#78350f', // leather tome
    },
    grid: [
      '....WWWWWWWW....',
      '...WWWWWWWWWW...',
      '..SWWFFFFFFWWS..',
      '..SWGGFGGFGGWS..',
      '..SWGGEGGEGGWS..',
      '...SFFFFFFFFS...',
      '...SWWWWWWWWS...',
      '..CCDDWWWWDDCC..',
      '..CCCVVVVVVCCC..',
      '.CCCCVVVVVVCCKK.',
      '.CCCCVVVVVVCCKBK',
      '.CCCCDDDDDDCCKBK',
      '.CCCCCCCCCCCCKK.',
      '..CCDDDDDDDDCC..',
      '...DDDDDDDDDD...',
      '................',
    ],
  },

  npc_rice: {
    palette: {
      H: '#64748b', // scholarly hair
      F: '#f3cfa4', // skin
      G: '#93c5fd', // spectacles tint
      E: '#0f172a', // eyes
      C: '#334155', // academic blazer
      D: '#1e293b', // lapel shadow
      S: '#f8fafc', // shirt
      T: '#0d9488', // teal cravat
      P: '#c084fc', // powder vial glow
    },
    grid: [
      '....HHHHHHHH....',
      '...HHHHHHHHHH...',
      '...HFFFFFFFFH...',
      '...HGGFGGFGGH...',
      '...HGGEGGEGGH...',
      '....FFFFFFFF....',
      '....FFFSSFFF....',
      '..CCDDSSSSDDCC..',
      '..CCCDTTTTDCCC..',
      '.CCCCCDTTDCCCCP.',
      '.CCCCCDDDDCCCPSP',
      '.CCCCCCCCCCCCPP.',
      '.CCDDDDDDDDDDCC.',
      '..CCCCCCCCCCCC..',
      '...DDDDDDDDDD...',
      '................',
    ],
  },

  // Scenario 4: The Haunter of the Dark
  npc_blake: {
    palette: {
      H: '#38bdf8', // spectral hair edge
      B: '#1e3a5f', // dark hair
      F: '#dbeafe', // pale ghostly face
      E: '#0f172a', // eyes
      C: '#312e81', // artist coat
      D: '#1e1b4b', // coat shadow
      S: '#67e8f9', // luminous aura
      N: '#f8fafc', // sketchbook
      R: '#f43f5e', // crimson sketch glint
    },
    grid: [
      '...SHBBBBBBHS...',
      '..SHBBBBBBBBHS..',
      '..SBBFFFFFFBBS..',
      '..SBFFEFFEFFBS..',
      '...SFFFFFFFFS...',
      '...SFFFSSFFFS...',
      '..SSCCCCCCCCSS..',
      '.SSCCDDDDDDCCSS.',
      '.SCCCDDDDDDCCSN.',
      '.SCCCCCCCCCCSNR.',
      '.SCCCCCCCCCCSNN.',
      '.SCCDDDDDDDDCCS.',
      '..SCCCCCCCCCCS..',
      '...SSDDDDDDSS...',
      '....SS....SS....',
      '................',
    ],
  },

  npc_ambrose: {
    palette: {
      H: '#94a3b8', // graying hair
      F: '#e8c199', // skin
      E: '#0f172a', // eyes
      C: '#18181b', // black cassock
      D: '#27272a', // cassock fold
      W: '#f8fafc', // clerical collar
      G: '#facc15', // brass lamp / cross
      L: '#fef08a', // warm light
    },
    grid: [
      '....HHHHHHHH....',
      '...HHFFFFFFHH...',
      '...HFFFFFFFFH...',
      '...HFFEFFEFFH...',
      '...HFFFFFFFFH...',
      '....FFFFFFFF....',
      '...CCWWWWWWCC...',
      '..CCCCWWWWCCCC..',
      '..CCCCDGGDCCCCL.',
      '.CCCCCDGGDCCCGLG',
      '.CCCCCDDDDCCCLGL',
      '.CCCCCCCCCCCCGG.',
      '.CCDDDDDDDDDDCC.',
      '..CCCCCCCCCCCC..',
      '...CCCCCCCCCC...',
      '................',
    ],
  },

  // Scenario 5: The Dream-Quest of Unknown Kadath
  npc_ulthar_cat: {
    palette: {
      B: '#1e1b2e', // sleek black fur
      D: '#0f0d1a', // deep shadow fur
      P: '#6d28d9', // starlit fur sheen
      E: '#facc15', // golden cat eyes
      K: '#0f172a', // slit pupils
      N: '#f472b6', // pink nose
      W: '#e2e8f0', // whiskers
      G: '#38bdf8', // astral collar
      S: '#fef08a', // collar bell
    },
    grid: [
      '..BB........BB..',
      '..BPP......PPB..',
      '..BBBBBBBBBBBB..',
      '..BBBBBBBBBBBB..',
      '..BBEEBBBBEEBB..',
      '..BBEKBBBBKEBB..',
      '.WWBBBBNNBBBBWW.',
      '..BBBBBBBBBBBB..',
      '...BBGGGGGBBB...',
      '...BBBBSSBBBB...',
      '..BBBBBBBBBBBB..',
      '..BBDPBBBBPDBB..',
      '..BBDDBBBBDBBB..',
      '..BBBBBBBBBBBB..',
      '...DDDD..DDDD...',
      '................',
    ],
  },

  npc_carter: {
    palette: {
      H: '#4c1d95', // dream cloak hood
      P: '#7c3aed', // cloak highlight
      F: '#f3d1aa', // skin
      E: '#0f172a', // eyes
      S: '#e2e8f0', // silver key & star scarf
      G: '#facc15', // gold clasp
      C: '#1e1b4b', // midnight coat
      D: '#312e81', // coat trim
      A: '#38bdf8', // astral shimmer
    },
    grid: [
      '...HHHHHHHHHH...',
      '..HHPPPPPPPPHH..',
      '..HPFFFFFFFFPH..',
      '..HPFFEFFEFFPH..',
      '..HPFFFFFFFFPH..',
      '...HSSSSSSSSHH..',
      '..HSSGGGGGGSSH..',
      '.CCCDCCCCCCCDCC.',
      '.CCCDCSSSSCCDCC.',
      '.CCCDCSASCCCDCC.',
      '.CCCDCSSSSCCDCC.',
      '.CCCDDDDDDDCDCC.',
      '.CCCCCCCCCCCCCC.',
      '..CCDDDDDDDDCC..',
      '...DDDDDDDDDD...',
      '................',
    ],
  },
};
