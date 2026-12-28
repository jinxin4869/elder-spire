export const en = {
  app: {
    title: 'ELDER SPIRE',
    subtitle: 'Cthulhu Mythos 2D Pixel Deck-Building Roguelike',
    prologue:
      'A sunken spire has risen from the abyss. Armed with arcane rune cards, an investigator ascends 15 floors to confront the dreaming shadow at the summit.',
  },
  title: {
    nameLabel: 'Investigator Name',
    namePlaceholder: 'Enter name (e.g. Arthur)',
    defaultName: 'Nameless Seeker',
    selectClass: 'Choose Your Avatar (Class)',
    selectPalette: 'Color Theme',
    startRun: 'Enter the Spire',
    resumeTitle: 'Saved Expedition Found',
    resumeBtn: 'Resume Run',
    discardSave: 'Discard',
    statAttack: 'ATK',
    statDefense: 'DEF',
    statMagic: 'MAG',
    ultimateLabel: 'Ultimate Card',
    bestRecord: 'Lifetime Record',
    runs: 'Runs',
    clears: 'Clears',
    bestFloor: 'Best Floor',
  },
  palettes: {
    classic: 'Classic',
    innsmouth: 'Innsmouth Teal',
    crimson: 'Blood Moon',
    yellow_sign: 'Yellow Sign',
    abyss: 'Void Indigo',
  },
  classes: {
    warrior: {
      name: 'Warrior',
      role: 'Balanced',
      desc: 'Steady offense and defense. Reliable frontline investigator suited for every floor.',
    },
    occultist: {
      name: 'Occultist',
      role: 'High Magic ATK',
      desc: 'Fragile but lethal. Channels forbidden spells, poison, and rapid card draw.',
    },
    warden: {
      name: 'Warden',
      role: 'High DEF / Counter',
      desc: 'High HP and Elder Sign shields. Converts stacked block directly into crushing blows.',
    },
    heretic: {
      name: 'Heretic Priest',
      role: 'SAN-Sacrifice / Madness',
      desc: 'Trades sanity for devastating rites and rapid Awakening—a high-risk madness specialist.',
    },
    detective: {
      name: 'Detective',
      role: 'Draw & Weak Combo',
      desc: 'Controls every turn through 0-cost clues, rapid card draw, and relentless Weak debuffs.',
    },
  },
  stages: {
    drowned_crypt: {
      name: 'Stage 1: Drowned Steps of Innsmouth',
      desc: 'Salt-soaked stones at the base of the spire. Learn the rhythm of the abyss.',
    },
    forbidden_archive: {
      name: 'Stage 2: Forbidden Archive',
      desc: 'Halls of maddening tomes. Foes begin to guard, buff, and weaken you.',
    },
    rlyeh_abyss: {
      name: "Stage 3: R'lyeh Abyss",
      desc: 'Warped geometry near the summit. Survive relentless strikes and face the Avatar.',
    },
    antarctic_base: {
      name: 'Stage 1: Antarctic Lake Camp',
      desc: 'Howling polar blizzard and fossilized mysteries at the foot of the Mountains.',
    },
    elder_city: {
      name: 'Stage 2: Frozen Star-City of the Elder Things',
      desc: 'Eons-old five-pointed towers carved with pre-human history.',
    },
    tekeli_abyss: {
      name: 'Stage 3: Subglacial Abyss of Tekeli-li',
      desc: 'Pitch-black caverns where the primordial Shoggoth Lord stirs.',
    },
    dunwich_village: {
      name: 'Stage 1: Mist-Shrouded Dunwich Road',
      desc: 'Decaying hills and uneasy whippoorwills beyond the forgotten valley.',
    },
    whateley_house: {
      name: 'Stage 2: The Decayed Whateley Farmhouse',
      desc: 'Boarded rooms reeking of forbidden rites and torn Grimoire pages.',
    },
    sentinel_hill: {
      name: 'Stage 3: Megalithic Altar of Sentinel Hill',
      desc: 'Beneath crackling thunder, the unseen Spawn of Yog-Sothoth manifests.',
    },
    federal_hill_church: {
      name: 'Stage 1: Abandoned Church on Federal Hill',
      desc: 'Obsidian spire of the Starry Wisdom sect where unseen eyes linger in shadow.',
    },
    bell_tower_void: {
      name: 'Stage 2: Blackout Belfry Corridor',
      desc: 'A lightning storm kills the city lights as leathery wings descend the stairs.',
    },
    trapezohedron_sanctum: {
      name: 'Stage 3: Sanctum of the Trapezohedron',
      desc: 'Before the glowing crystal, the three-lobed burning eye opens in the dark.',
    },
    enchanted_wood: {
      name: 'Stage 1: Enchanted Wood & Path of Ulthar',
      desc: 'Gateway to the Dreamlands, from the town of cats toward moon-beast shores.',
    },
    lunar_galley: {
      name: 'Stage 2: Black Galley of the Star-Sea',
      desc: 'Sail across starlit waters past Leng toward the frozen peaks of Kadath.',
    },
    onyx_castle: {
      name: 'Stage 3: Onyx Castle of Unknown Kadath',
      desc: 'Atop the veiled throne room awaits the smiling Crawling Chaos, Nyarlathotep.',
    },
  },
  header: {
    floor: 'FL {floor}/{total}',
    deck: 'Deck ({count}/{max})',
    guide: 'Guide',
    settings: 'Settings',
    bgmOn: 'BGM ON',
    bgmOff: 'BGM OFF',
    muteOn: 'SE OFF',
    muteOff: 'SE ON',
    giveUp: 'Title',
  },
  minimap: {
    label: 'Tower Progress Map',
    combat: 'Battle',
    camp: 'Sanctuary Camp',
    event: 'Mythos Event',
    boss: 'Stage Boss',
  },
  battle: {
    turn: 'TURN {turn}',
    energy: 'ENERGY',
    drawPile: 'DRAW',
    discardPile: 'DISCARD',
    exhaustPile: 'EXHAUST',
    endTurn: 'End Turn [E]',
    endTurnConfirm: 'Energy Left — Click Again [E]',
    awakening: 'AWAKENING',
    awakeningReady: 'MAX! ULTIMATE READY',
    bossDreadTag: 'DREAD -40%',
    bossDreadTitle: 'Mythos Dread (Boss Battle)',
    bossDreadDesc: 'Overwhelming eldritch dread slows Awakening charge to 60% (-40%) during Boss fights.',
    forecastLabel: 'Incoming damage forecast',
    forecastBlocked: 'BLOCKED!',
    forecastPierce: '-{damage} HP',
    forecastLethal: 'LETHAL -{damage} HP!',
    previewDamage: 'Preview -{damage} HP',
    previewLethal: 'LETHAL! (-{damage} HP)',
    previewBlocked: 'Block -{damage}',
    sanZeroLethalTag: '⚠ SAN 0 LOSS',
    logToggle: 'Log ({count})',
    logHeading: 'Recent Battle Log',
    logEmpty: 'No combat actions recorded yet.',
    log: {
      enemyDamaged: 'Dealt {amount} total damage to enemy',
      playerBlock: 'Gained +{amount} Block',
      playerHeal: 'Restored +{amount} HP',
      playerSanLoss: 'Spent {amount} SAN',
      enemyPoison: 'Enemy took {amount} Poison damage',
      playerPoison: 'Took {amount} Poison damage',
      playerHit: 'Took {hpLost} HP damage ({total} incoming)',
      playerBlockedAll: 'Blocked all {total} incoming damage!',
      ultimate: 'Awakening MAX! "{card}" added to hand',
    },
    statusDesc: {
      strength: 'Increases all attack damage by +{value} (applies to every hit).',
      weak: 'Reduces outgoing attack damage by 25% ({value} turns remaining).',
      poison: 'Deals {value} damage at turn end, then decreases Poison by 1.',
      retainBlock: 'Retains half of remaining Block (rounded down) into next turn.',
    },
    intentAttack: 'Attack {damage}',
    intentMultiAttack: 'Multi {damage}x{hits}',
    intentDefend: 'Block +{block}',
    intentBuff: 'Buff',
    intentDebuff: 'Debuff',
    intentDrain: 'Drain {damage}',
    intentPoison: 'Poison {damage}',
    block: 'Block',
    strength: 'STR',
    weak: 'Weak',
    poison: 'Poison',
    retainBlock: 'Ward Retain',
    bossTag: 'BOSS',
    keyHint: 'PC Shortcuts: [1-6] Play card / [E] End turn',
    ultimateBanner: 'AWAKENING MAX! "{card}" manifests in your hand!',
  },
  cardTypes: {
    attack: 'ATK',
    defense: 'DEF',
    skill: 'SKILL',
    ultimate: 'ULT',
  },
  cardRarities: {
    starter: 'Basic',
    common: 'Common',
    rare: 'Rare',
    ultimate: 'Ultimate',
  },
  cardBadges: {
    rare: 'RARE',
    fused: '★ FUSED',
  },
  cards: {
    strike: { name: 'Strike', desc: 'Deal {damage} damage.' },
    guard: { name: 'Guard', desc: 'Gain {block} Block.' },
    ward: { name: 'Arcane Ward', desc: 'Gain {block} Block.' },
    elder_ward: { name: 'Elder Shield', desc: 'Gain {block} Block.' },
    eldritch_bolt: { name: 'Eldritch Bolt', desc: 'Deal {damage} damage.' },
    crimson_rite: { name: 'Crimson Rite', desc: 'Deal {damage} damage.' },
    penance_ward: { name: 'Penance Ward', desc: 'Gain {block} Block.' },
    revolver_shot: { name: 'Revolver Shot', desc: 'Deal {damage} damage.' },
    trench_evade: { name: 'Trench Evade', desc: 'Gain {block} Block.' },
    heavy_slash: { name: 'Heavy Slash', desc: 'Deal {damage} damage.' },
    twin_strike: { name: 'Twin Strike', desc: 'Deal {damage} damage {hits} times.' },
    pommel_blow: { name: 'Pommel Blow', desc: 'Deal {damage} damage. Draw {draw}.' },
    battle_stance: { name: 'Battle Stance', desc: 'Gain +{strength} STR and {block} Block.' },
    iron_cleave: { name: 'Iron Cleave', desc: 'Deal {damage} damage. Gain {block} Block.' },
    blood_war_cry: { name: 'Blood War Cry', desc: 'Gain +{strength} STR. Draw {draw}.' },
    furious_flurry: { name: 'Furious Flurry', desc: 'Deal {damage} damage {hits} times.' },
    miasma_curse: { name: 'Abyssal Miasma', desc: 'Apply {poison} Poison to enemy.' },
    forbidden_page: { name: 'Forbidden Page', desc: 'Draw {draw} cards. Gain +{energy} Energy.' },
    void_spark: { name: 'Void Spark', desc: 'Deal {damage} damage. Apply {weak} Weak.' },
    abyssal_flame: { name: 'Abyssal Flame', desc: 'Deal {damage} damage. Apply {poison} Poison.' },
    eldritch_surge: { name: 'Eldritch Surge', desc: 'Gain +{strength} STR. Draw {draw}.' },
    miasma_surge: { name: 'Miasma Surge', desc: 'Multiply enemy Poison by {multiplier}x. (Exhaust)' },
    forbidden_chant: { name: 'Forbidden Chant', desc: 'Draw {draw} and apply {poison} Poison for 0 Energy.' },
    shield_bash: { name: 'Shield Bash', desc: 'Deal damage equal to Block + {damage}.' },
    iron_resolve: { name: 'Iron Resolve', desc: 'Gain {block} Block. Draw {draw}.' },
    fortress_seal: { name: 'Fortress Seal', desc: 'Gain {block} Block.' },
    elder_sign: { name: 'Elder Sign', desc: 'Gain {block} Block. Apply {weak} Weak.' },
    bastion_counter: { name: 'Bastion Counter', desc: 'Gain {block} Block, then deal Block as damage.' },
    enduring_ward: { name: 'Enduring Ward', desc: 'Gain {block} Block. Retain half of remaining Block next turn.' },
    sigil_hammer: { name: 'Sigil Hammer', desc: 'Deal {damage} damage. Gain {block} Block and apply {weak} Weak.' },
    blood_offering: { name: 'Blood Offering', desc: 'Spend {sanCost} SAN to deal {damage} damage.' },
    abyssal_prayer: { name: 'Abyssal Prayer', desc: 'Spend {sanCost} SAN. Gain {block} Block & +{awakening} Awakening.' },
    sanity_siphon: { name: 'Soul Siphon', desc: 'Deal {damage} damage and heal {heal} HP.' },
    zealot_frenzy: { name: 'Zealot Frenzy', desc: 'Spend {sanCost} SAN. Gain +{strength} STR (+1 draw when upgraded).' },
    ecstasy_burst: { name: 'Ecstasy Burst', desc: 'Spend {sanCost} SAN to deal {damage} damage {hits} times.' },
    absolution_vow: { name: 'Absolution Vow', desc: 'Gain {block} Block, heal {heal} HP & +{sanRestore} SAN. (Exhaust)' },
    quick_clue: { name: 'Quick Clue', desc: '0 Energy. Draw {draw} and gain {block} Block.' },
    expose_weakness: { name: 'Expose Weakness', desc: 'Deal {damage} damage and apply {weak} Weak.' },
    flash_deduction: { name: 'Flash Deduction', desc: '0 Energy. Deal {damage} damage and draw {draw}.' },
    stakeout_plan: { name: 'Stakeout Plan', desc: 'Gain {block} Block and draw {draw} cards.' },
    silver_barrage: { name: 'Silver Barrage', desc: 'Deal {damage} damage {hits} times and apply {weak} Weak.' },
    case_breakthrough: { name: 'Case Breakthrough', desc: 'Gain +{energy} Energy and draw {draw}. (Exhaust)' },
    focus_breath: { name: 'Focus Breath', desc: 'Gain {block} Block. Draw {draw}.' },
    silver_dagger: { name: 'Silver Dagger', desc: 'Deal {damage} damage for 0 Energy.' },
    sanity_tonic: { name: 'Sanity Tonic', desc: 'Heal {heal} HP & gain {block} Block. (Exhaust)' },
    lunar_ritual: { name: 'Lunar Ritual', desc: 'Gain +{energy} Energy. Draw {draw}.' },
    curse_bind: { name: 'Curse Bind', desc: 'Deal {damage} damage. Apply {weak} Weak.' },
    eldritch_pact: { name: 'Eldritch Pact', desc: 'Spend {sanCost} SAN to deal {damage} damage.' },
    forbidden_vision: {
      name: 'Forbidden Vision',
      desc: '0 Energy. Spend {sanCost} SAN to draw {draw} & gain +{energy} Energy.',
    },
    madness_channel: {
      name: 'Madness Channel',
      desc: 'Spend {sanCost} SAN. Gain +{awakening} Awakening & +{strength} STR.',
    },
    ult_eldritch_cleave: {
      name: '[ULT] Brave Cleave',
      desc: 'Deal {damage} dmg, +{block} Block, +{strength} STR. (Exhaust)',
    },
    ult_starfall_rite: {
      name: '[ULT] Starfall Rite',
      desc: 'Deal {damage} dmg, apply {poison} Poison & {weak} Weak. (Exhaust)',
    },
    ult_elder_aegis: {
      name: '[ULT] Elder Aegis',
      desc: 'Gain {block} Block, then deal all Block as damage. (Exhaust)',
    },
    ult_abyssal_choir: {
      name: '[ULT] Abyssal Choir',
      desc: 'Deal {damage} dmg, heal {heal} HP & +{sanRestore} SAN. (Exhaust)',
    },
    ult_grand_deduction: {
      name: '[ULT] Grand Deduction',
      desc: 'Deal {damage} dmg, apply {weak} Weak, draw {draw}, +{energy} Energy. (Exhaust)',
    },
  },
  enemies: {
    deep_one: 'Deep One',
    cultist: 'Cultist',
    mi_go: 'Mi-Go',
    dagon_acolyte: 'Acolyte of Dagon',
    nightgaunt: 'Nightgaunt',
    shoggoth: 'Shoggoth',
    star_vampire: 'Star Vampire',
    formless_spawn: 'Formless Spawn',
    hound_of_tindalos: 'Hound of Tindalos',
    star_spawn: 'Star-Spawn',
    elder_thing: 'Elder Thing',
    avatar_of_cthulhu: 'Avatar of Cthulhu',
    giant_penguin: 'Albino Giant Penguin',
    whateley_acolyte: 'Whateley Cultist',
    shoggoth_lord: 'Primordial Shoggoth Lord',
    dunwich_horror: 'The Dunwich Horror',
    starry_acolyte: 'Starry Wisdom Zealot',
    moon_beast: 'Moon-Beast',
    haunter_of_the_dark: 'The Haunter of the Dark',
    nyarlathotep_chaos: 'Nyarlathotep, Crawling Chaos',
    elder_scientist: 'Awakened Elder Thing',
    mi_go_warden: 'Alpine Mi-Go Warden',
    wilbur_whateley: 'Wilbur Whateley',
    whateley_patriarch: 'Old Wizard Whateley',
    starry_priest: 'Starry Wisdom High Priest',
    shadow_stalker: 'Belfry Shadow-Wing',
    zoog_chieftain: 'Zoog Chieftain',
    moon_beast_captain: 'Moon-Beast Galley Captain',
  },
  bossIntro: {
    warning: '⚠ WARNING · FLOOR {floor} BOSS ENCOUNTER ⚠',
    skipHint: 'Click or press any key to skip',
    bosses: {
      dagon_acolyte: {
        epithet: 'High Priest of the Deep',
        quote: '"In Dagon’s name, the rising tide shall claim your soul..."',
      },
      formless_spawn: {
        epithet: 'Crawling Void of the Archive',
        quote: '"Shapeless darkness hungers for your fragile mind..."',
      },
      avatar_of_cthulhu: {
        epithet: "Dreaming Sovereign of R'lyeh",
        quote: '"Ph’nglui mglw’nafh... The ancient shadow awakens!"',
      },
      shoggoth_lord: {
        epithet: 'Abyssal Protoplasm of the Ice',
        quote: '"Tekeli-li! Tekeli-li! A thousand glowing eyes surge through the glacier!"',
      },
      dunwich_horror: {
        epithet: 'Unseen Spawn of Yog-Sothoth',
        quote: '"Father... open the gate! The sky above Sentinel Hill tears wide!"',
      },
      haunter_of_the_dark: {
        epithet: 'Three-Lobed Avatar of Pitch Black',
        quote: '"The lights have failed... The Shining Trapezohedron unchains the dark!"',
      },
      nyarlathotep_chaos: {
        epithet: 'The Crawling Chaos of a Thousand Forms',
        quote: '"Welcome, dreamer. Behold the true sovereign of Unknown Kadath!"',
      },
      elder_scientist: {
        epithet: 'Star-Headed Relic Thawed from Antarctic Ice',
        quote: '"Awakened from eons of frost... these strange specimens shall be dissected!"',
      },
      mi_go_warden: {
        epithet: 'Winged Fungus Commander Beyond the Peaks',
        quote: '"Prepare the brain cylinders... the Star-City belongs to our colony!"',
      },
      wilbur_whateley: {
        epithet: 'Half-Eldritch Twin Seeking the Necronomicon',
        quote: '"Hand over the library book... my brother upstairs grows hungrier by the hour!"',
      },
      whateley_patriarch: {
        epithet: 'Occult Patriarch of the Dunwich Hills',
        quote: '"The stars are right... none shall interrupt the Whateley summoning!"',
      },
      starry_priest: {
        epithet: 'Fanatic Prelate of Federal Hill',
        quote: '"Kneel before Starry Wisdom... the Trapezohedron will claim your sight!"',
      },
      shadow_stalker: {
        epithet: 'Blackout Predator of the Church Belfry',
        quote: '"Once every lamp goes dark, this entire belfry belongs to our wings!"',
      },
      zoog_chieftain: {
        epithet: 'Cunning Elder of the Enchanted Wood',
        quote: '"No dreamer crosses toward Ulthar without paying tribute to the Zoogs!"',
      },
      moon_beast_captain: {
        epithet: 'Merciless Master of the Black Galley',
        quote: '"Aboard the lunar galley, no dreamer ever reaches the heights of Kadath!"',
      },
    },
  },
  bossFinisher: {
    kicker: 'SLOW-MOTION LAST BLOW',
    title: 'FINISH!! BOSS SLAIN!',
    finalKicker: 'FINAL BLOW · FLOOR 15 SUMMIT',
    finalTitle: 'ABYSS CONQUERED!!',
  },
  reward: {
    victory: 'FLOOR {floor} CLEARED!',
    stageClear: 'STAGE {stage} CONQUERED! Restored {heal} HP.',
    subtitle: 'Draft 1 of 3 cards to strengthen your deck',
    deckCount: 'Current Deck: {count} / {max}',
    deckFullNote: 'Deck cap ({max}) reached: picking a card swaps out 1 existing card',
    swapTitle: 'Choose an Existing Card to Replace',
    swapSubtitle: 'Select 1 card from your deck to swap out for "{card}"',
    swapIncoming: 'Incoming Card',
    swapCancel: 'Back to Rewards',
    skip: 'Skip & Ascend',
  },
  camp: {
    title: 'Abyssal Sanctuary (FL {floor})',
    storyKicker: 'STORY INTERLUDE · FL {floor}',
    subtitle: 'Under the flickering lantern, prepare for the floors ahead.',
    restTitle: 'Rest',
    restDesc: 'Restore 35% Max HP (+{heal} HP)',
    forgeTitle: 'Forge Rune',
    forgeDesc: 'Upgrade 1 card in your deck to "+"',
    pickUpgrade: 'Select a card to upgrade',
    upgradeSummary: 'Upgradable: {upgradable} / Upgraded: {upgraded} (Full Deck View)',
    upgradedBadge: 'UPGRADED (MAX)',
    previewTitle: 'Upgrade Preview',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER (+)',
    confirmUpgrade: 'Confirm Upgrade',
    reselect: 'Choose Another',
    diffCost: 'Cost',
    diffDamage: 'Damage',
    diffBlock: 'Block',
    diffDraw: 'Draw',
    diffStrength: 'STR',
    diffWeak: 'Weak',
    diffPoison: 'Poison',
    diffMultiplier: 'Poison Mult',
    diffHeal: 'Heal',
    diffEnergy: 'Energy',
    diffAwakening: 'Awakening',
    cancel: 'Back',
    noUpgradable: 'No upgradable cards in deck',
    fuseBonusLabel: 'Bonus Action: Rune Fusion (1 per Camp)',
    fuseTitle: 'Fuse Runes',
    fuseDoneBtn: 'Fused',
    fuseDoneNote: 'Rune Fusion completed for this camp. You can still Rest or Forge.',
    fuseDesc: 'Merge 2 duplicate cards into 1 with -1 Cost ({count} pairs ready)',
    noFusable: 'Need 2+ copies of the same card to fuse',
    pickFuse: 'Select duplicate pair to fuse (2 → 1)',
    fuseRuleHint: 'Cards costing 1+ get -1 Cost (0-Cost & draw+energy cards gain +4 Block instead). Stacks with "+" upgrades.',
    fusePreviewTitle: 'Fusion Preview',
    fuseBeforeLabel: 'BEFORE (2 Copies)',
    fuseAfterLabel: 'AFTER (1 Fused ★)',
    fuseDeckTrim: 'Deck Size: {before} → {after}',
    fuseAltDiff: 'Fusion Bonus: +{block} Block',
    fusionAltBonusTag: '★ Fused: +4 Block',
    confirmFuse: 'Confirm Fusion (Stay in Camp)',
    altarTitle: 'Inspect the Drowned Altar',
    altarDesc: 'Enter an Innsmouth Mythos story encounter instead',
  },
  sanity: {
    tier: {
      lucid: 'Lucid',
      frayed: 'Frayed',
      madness: 'Madness',
    },
    tooltip: {
      lucid: 'Mind is steady (normal state)',
      frayed: 'Low SAN: +3 bonus Awakening gauge per card played',
      madness: 'Madness: +6 Awakening & +1 start STR, but +2 dread damage when hit',
    },
  },
  sanityModal: {
    title: 'SAN (Sanity) & Ending Branches Guide',
    currentRoute: 'Current Projected Ending',
    tiersHeading: 'SAN Tiers: Combat Effects & 15F Ending Routes',
    howToLowerTitle: 'How to Lower SAN (for Secret Madness Route)',
    howToLowerBody:
      'Play Forbidden cards (Eldritch Pact, Forbidden Vision, Madness Channel), pick risky Mythos event choices (-10 to -25 SAN), or take unblocked HP damage.',
    howToRestoreTitle: 'How to Restore SAN (for Lucid Dawn Route)',
    howToRestoreBody:
      'Rest at camps (+25 SAN), play Sanity Tonic (+15 SAN), carry Miskatonic Lantern (+8 SAN on victory), or choose calm Mythos event options (+10 to +12 SAN).',
    highDepthTitle: 'High-Depth Rule (Lv 3–5): SAN 0 = Lost to Madness',
    highDepthBody:
      'At Abyss Depth Lv 3 or higher, hitting 0 SAN during combat causes permanent insanity and immediate defeat. Keep SAN between 1 and 29 if aiming for END C.',
    highDepthActiveBadge: 'ACTIVE',
  },
  settings: {
    title: 'Settings (Audio & Motion)',
    bgmVolume: 'BGM Volume',
    sfxVolume: 'SFX Volume',
    animSpeedTitle: 'Animation Speed',
    speedNormal: 'Normal',
    speedFast: 'Fast',
    animSpeedDesc: 'Fast mode speeds up combat animations, boss intros, cut-ins, and floor transitions (~1.8x).',
    reducedMotionTitle: 'Reduce Screen Shake & Flash',
    reducedMotionDesc: 'Disables arena shake and bright impact flash overlays for visual comfort.',
    tutorialTitle: 'First-Run Tutorial',
  },
  guide: {
    title: 'ELDER SPIRE How to Play',
    replayTutorial: 'Show first-run guide again on next 1F',
    tabs: {
      basics: {
        label: 'Battle',
        heading: 'Turn-Based Combat & Deck Building',
        p1: 'Spend Energy each turn to play cards and reduce the enemy HP to 0. Check the icon above the enemy to preview their next attack or buff, and raise Block to absorb incoming hits.',
        p2: 'After each victory, draft 1 of 3 cards. Your deck cap is 18 cards; once full, drafting a card lets you swap out 1 existing card.',
        p3: 'Click the DRAW or DISCARD badges in combat to inspect remaining cards (the draw pile is sorted by card ID to avoid draw-order spoilers).',
      },
      awakening: {
        label: 'Awakening',
        heading: 'Awakening Gauge & 0-Cost Ultimates',
        p1: 'Playing cards (+12, halved for 0-cost) and taking HP hits (+15) charges your Awakening Gauge. Half of your remaining gauge carries over to the next fight.',
        p2: 'During 5F / 10F / 15F Boss battles, Mythos Dread slows Awakening charge to 60% (-40%). Unused Ultimates stay retained across turns for decisive moments.',
        p3: 'Defeating Stage Bosses on 5F and 10F restores 25% Max HP and awards a passive Mythos Relic.',
      },
      sanity: {
        label: 'SAN & Ends',
        heading: 'SAN (Sanity) & 3 Ending Routes',
        p1: 'Staying Lucid (60-100 SAN) offers steady combat and leads to the orthodox Ending A upon clearing Floor 15.',
        p2: 'Frayed (30-59 SAN) grants +3 Awakening per card (Ending B); Madness (0-29 SAN) grants +6 Awakening & +1 start STR at the cost of +2 recoil damage when hit (Secret Ending C).',
        p3: 'Click the SAN badge in the header anytime to review your projected ending route, forbidden SAN-cost cards, and restoration options.',
      },
      controls: {
        label: 'Controls',
        heading: 'Shortcuts & Expedition Tips',
        p1: 'Desktop shortcuts: press [1-6] to play hand cards left-to-right, [E] to End Turn, and [Esc] to close modals.',
        p2: 'At Sanctuary Camps (3F / 8F / 13F), choose Rest (+35% HP & +25 SAN) or Forge Rune (with Before/After stat diff preview).',
        p3: 'Your run auto-saves after every action, so you can safely close the tab and resume from the title screen.',
      },
    },
  },
  tutorial: {
    label: 'First-Battle Interactive Tutorial',
    badge: 'GUIDE {step} / {total}',
    prev: 'Back',
    next: 'Next',
    finish: 'Start Battle!',
    skip: 'Skip & Play Now',
    lockNote: '* Other controls stay locked until you finish or click Skip',
    badges: {
      attack: 'Attack / Damage',
      defense: 'Defense / Block',
      energy: 'Energy Cost',
      deck: 'Deck & Piles',
      awakening: 'Awakening Gauge',
      ultimate: '0-Cost Ultimate',
      turn: 'Turn Flow',
      sanity: 'SAN & 3 Endings',
      guide: 'Always-On Guide',
    },
    step1: {
      title: '1. Read Enemy Intent First',
      body: 'The pill above the enemy previews their exact next action. Raise Block when an attack is incoming, or go all-in when they are buffing or defending.',
    },
    step2: {
      title: '2. Spend Energy & Play Hand Cards',
      body: 'Spend Energy on the left to play cards from your hand (click or press [1-6]). The corner badge on attack cards shows live predicted damage including STR and Weak.',
    },
    step3: {
      title: '3. Inspect Draw & Discard Piles',
      body: 'Click DRAW or DISCARD anytime to view remaining cards in your cycle so you can plan upcoming combos. Draw pile cards are sorted to avoid draw-order spoilers.',
    },
    step4: {
      title: '4. Charge Awakening for Your Ultimate',
      body: 'Playing cards (+12, half for 0-cost) and taking HP hits (+15) fills Awakening, carrying half into the next battle. Boss fights apply Mythos Dread (-40% charge), so save your Ultimate for key turns.',
    },
    step5: {
      title: '5. Press End Turn When Ready',
      body: 'Click End Turn (or press [E]) once you finish playing cards. After the enemy acts, your Energy refills completely and you draw 5 fresh cards.',
    },
    step6: {
      title: '6. Header Tools: SAN, Deck & Guide',
      body: 'Click SAN to view all 3 Floor-15 ending branches, Deck (cap 18) to inspect your full deck, or ? Guide anytime to review rules or replay this spotlight tutorial.',
    },
  },
  relics: {
    label: 'Owned Relics',
    acquired: 'Mythos Relic Acquired',
    elder_pendant: {
      name: 'Elder Sign Pendant',
      desc: 'Start every battle with +5 Block.',
    },
    silver_key: {
      name: 'The Silver Key',
      desc: 'Draw 1 extra card on Turn 1 of every battle.',
    },
    shining_trapezohedron: {
      name: 'Shining Trapezohedron',
      desc: 'Start every battle with +20 Awakening gauge.',
    },
    innsmouth_tiara: {
      name: 'Innsmouth Tiara',
      desc: 'Start every battle with +1 Strength.',
    },
    miskatonic_lantern: {
      name: 'Miskatonic Lantern',
      desc: 'Restore +4 HP and +8 SAN after every victory.',
    },
    elder_star_crystal: {
      name: 'Elder Star Crystal',
      desc: '[Mountains of Madness] Start every battle with +4 Block and apply 1 Weak to the enemy.',
    },
    armitage_powder: {
      name: 'Armitage’s Counter-Powder',
      desc: '[Dunwich Horror] Gain +1 extra Energy on Turn 1 of every battle.',
    },
    federal_hill_lamp: {
      name: 'Federal Hill Emergency Lamp',
      desc: '[Haunter of the Dark] Gain +4 Block at turn start when SAN < 60, and restore +5 SAN on victory.',
    },
    ulthar_cat_bell: {
      name: 'Bell of Ulthar Cats',
      desc: '[Unknown Kadath] Gain +2 Block whenever you play a 0-Cost card.',
    },
    necronomicon_codex: {
      name: 'Original Necronomicon',
      desc: '[Depth 5 Truth Reward] Gain +1 Energy and +15 Awakening on Turn 1 of every battle (Cost: -5 SAN at battle start, min 1).',
    },
  },
  events: {
    kicker: 'MYTHOS STORY EVENT · FL {floor}',
    drowned_altar: {
      title: 'Drowned Altar of Innsmouth',
      body: 'Beside the salt-slick stairs stands a barnacled obsidian altar glowing with cold abyssal luminescence.',
      choices: {
        pray: { label: 'Offer Blood & Pray', effect: '-6 HP / -18 SAN / Gain 1 Rare card' },
        meditate: { label: 'Listen to the Tide', effect: '-10 SAN / +40 Awakening gauge for next battle' },
        leave: { label: 'Walk Away Quietly', effect: 'Restore +6 HP & +10 SAN' },
      },
    },
    necronomicon_fragment: {
      title: 'Fragment of the Necronomicon',
      body: 'Torn leather-bound pages hover in the archive aisle, whispering forbidden geometries that trade vitality for eldritch mastery.',
      choices: {
        decipher: { label: 'Decipher the Tome', effect: '-8 HP / -22 SAN / Upgrade 1 card & Gain 1 Rare card' },
        seal: { label: 'Bind with Elder Sign', effect: 'Restore +12 HP & +12 SAN' },
        burn: { label: 'Burn the Heresy', effect: 'Remove 1 starter card (deck thinning)' },
      },
    },
    whispering_stars: {
      title: 'Altar of Whispering Stars',
      body: 'Warped constellations align across the R’lyeh corridor. Tuning your mind to their pulse could awaken dormant power.',
      choices: {
        embrace: { label: 'Embrace the Star-Pulse', effect: '-6 HP / -25 SAN / +60 Awakening gauge' },
        purge: { label: 'Purge Distractions', effect: 'Remove 1 starter card & Restore +8 HP / +12 SAN' },
        fortify: { label: 'Temper Your Runes', effect: 'Upgrade 1 random card to "+"' },
      },
    },
    elder_murals: {
      title: 'Bas-Reliefs of the Elder Things',
      body: 'Five-pointed stone walls recount pre-human Earth and the Shoggoth rebellion in chilling clarity. Studying them fractures sanity yet reveals lost craft.',
      choices: {
        study: { label: 'Decipher the Murals', effect: '-6 HP / -20 SAN / Upgrade 1 card & Gain 1 Rare' },
        sketch: { label: 'Record from Afar', effect: 'Restore +8 HP & +10 SAN' },
        shatter: { label: 'Discard Excess Gear', effect: 'Remove 1 starter card (deck thinning)' },
      },
    },
    whateley_diary: {
      title: 'Wilbur Whateley’s Cipher Diary',
      body: 'Hidden beneath rotting floorboards lies a dense notebook detailing the Sentinel Hill summoning in frantic ciphered script.',
      choices: {
        invoke: { label: 'Chant the Ciphered Rite', effect: '-8 HP / -22 SAN / +50 Awakening & Gain 1 Rare' },
        bless: { label: 'Scatter Armitage’s Powder', effect: 'Restore +10 HP & +12 SAN' },
        burn_pages: { label: 'Burn Pages & Temper Runes', effect: 'Remove 1 starter & Upgrade 1 random card' },
      },
    },
    trapezohedron_spire: {
      title: 'Casket of the Shining Trapezohedron',
      body: 'A strange metallic box rests on the church lectern. Inside pulses a dark crimson crystal mirroring alien galaxies.',
      choices: {
        gaze: { label: 'Gaze into the Facets', effect: '-6 HP / -24 SAN / Upgrade 1 card & Gain 1 Rare' },
        extinguish: { label: 'Hold the Flashlight & Rest', effect: 'Restore +10 HP & +12 SAN' },
        seal_box: { label: 'Shut the Lid & Channel Power', effect: 'Remove 1 starter & +40 Awakening' },
      },
    },
    kadath_gate: {
      title: 'Cats of Ulthar & the Dream Gate',
      body: 'Beneath a starlit arch, wise cats of Ulthar gaze up in silence, offering astral guidance across the Dreamlands.',
      choices: {
        bargain: { label: 'Trade Dream-Sight for Lore', effect: '-6 HP / -18 SAN / +55 Awakening & Gain 1 Rare' },
        ulthar_rest: { label: 'Rest by Ulthar’s Hearth', effect: 'Restore +12 HP & +14 SAN' },
        shed_dream: { label: 'Leave Burdens in the Dream', effect: 'Remove 1 starter & Upgrade 1 random card' },
      },
    },
  },
  deckModal: {
    title: 'Current Deck ({count} / {max})',
    close: 'Close',
  },
  pileModal: {
    titleDraw: 'Draw Pile ({count} cards)',
    titleDiscard: 'Discard Pile ({count} cards)',
    titleExhaust: 'Exhaust Pile ({count} cards)',
    tabDraw: 'Draw ({count})',
    tabDiscard: 'Discard ({count})',
    tabExhaust: 'Exhaust ({count})',
    drawOrderNote: '* Sorted by card ID so upcoming draw order remains hidden.',
    exhaustNote: '* One-time cards used in this battle (non-Ultimate cards return in the next battle).',
    empty: 'No cards in this pile.',
  },
  analytics: {
    openBtn: 'Stats & Logs',
    title: 'Run History & Damage Analytics',
    classBreakdown: 'Class Performance',
    damageRanking: 'Lifetime Damage Source Ranking',
    recentRuns: 'Recent Expeditions (Last 10)',
    noRuns: 'No completed runs recorded yet',
    win: 'CLEAR',
    loss: 'FALL',
  },
  ascension: {
    heading: 'Abyss Depth (High Difficulty)',
    badge: 'DEPTH {level}',
    standard: 'Normal',
    lockedHint: 'Clear Floor 15 once to unlock Depth Lv 1',
    summary: 'Active: Lv {level} (Enemy HP +{hpPct}% / STR +{str} / XP +{xpPct}%)',
    profileBest: 'Highest Cleared Abyss Depth: Lv {level} / 5',
    levels: {
      1: 'Lv 1 Shallow Abyss: All enemies +12% HP (+20% Class XP)',
      2: 'Lv 2 Crawling Shadow: Enemies +18% HP & start with +1 STR (+35% Class XP)',
      3: 'Lv 3 Spreading Dread: +24% HP, +1 STR, +4 SAN loss on hit, and SAN 0 = Madness Loss (+50% Class XP)',
      4: 'Lv 4 Elder Pressure: +32% HP, +1 STR (+2 Boss), +4 SAN loss on hit, and SAN 0 = Madness Loss (+70% Class XP)',
      5: 'Lv 5 Astral Apex: +40% HP, +2 STR (+3 Boss), +6 SAN loss on hit, and SAN 0 = Madness Loss (+100% Class XP)',
    },
    truthUnlockedBadge: 'Truth Fragment {level} Unlocked',
    truthLockedBadge: 'Clear to unlock Truth Fragment {level}',
    lore: {
      0: {
        title: 'Surface Observation (Standard)',
        body: 'Confront the visible anomalies at standard difficulty. Raising Abyss Depth tears the veil thinner and unlocks the "Abyss Truth Archive" connecting all 5 Mythos scenarios.',
      },
      1: {
        title: 'Depth I · Fraying Sea-Fog',
        body: 'Reality begins to split at the seams, fortifying every creature with alien resilience. The first clue surfaces as to why five distant catastrophes struck under the same stars.',
      },
      2: {
        title: 'Depth II · Dissolving Dream-Border',
        body: 'The Dreamlands bleed into waking stone, empowering every foe with +1 starting Strength. Ancient murals hint at a single resonance linking Antarctica and Innsmouth.',
      },
      3: {
        title: 'Depth III · Retrograde Constellations',
        body: 'Non-Euclidean starlight turns every wound into a direct assault on sanity. Field notes converge on one object behind every outbreak: the Shining Trapezohedron.',
      },
      4: {
        title: 'Depth IV · Gaze of the Architect',
        body: 'Stage Bosses awaken under an unseen observer’s gaze. Innsmouth, Antarctica, Dunwich, Providence, and Kadath begin to look like five facets of a single trial.',
      },
      5: {
        title: 'Depth V · Direct Sight of the Outer Void',
        body: 'Every mental barrier strips away. Only investigators who conquer Depth 5 unlock the "True Archive" revealing the real nature of ELDER SPIRE.',
      },
    },
  },
  truthArchive: {
    tabLabel: 'Abyss Truth ({unlocked}/{total})',
    intro: 'Clearing Abyss Depth Lv 1 through Lv 5 in each scenario unlocks its dedicated forbidden archive fragments (5 scenarios × 5 depths = 25 total).',
    fragmentBadge: 'Truth Fragment {level} / 5',
    unlockReq: 'Unlock: Clear Floor 15 of this scenario at Abyss Depth Lv {level}+',
    newlyUnlocked: 'New Abyss Truth Fragment Unlocked!',
    trueArchiveTitle: 'TRUE ARCHIVE · Final Abyssal Record',
    trueArchiveLockedDesc: 'Conquer Abyss Depth Lv 5 in any scenario to unlock the culminating cinematic scene tying all 5 scenarios together.',
    trueArchiveUnlockedDesc: 'The final chronicle earned by those who conquered Depth 5. Replay the cinematic sequence anytime.',
    watchTrueArchive: 'Watch True Archive Scene',
    lv5RewardsLabel: 'Depth 5 Truth Rewards Unlocked',
    lv5RewardsBody:
      '2 Starting Relic Slots · Special Relic "Original Necronomicon" · Class Rank 6 Cap (Start runs with 1 pre-upgraded "+" card)',
    byScenario: {
      elder_spire: {
        1: {
          title: 'Fragment I · The Marsh Sunken Ledger',
          body: 'Seized from Innsmouth’s customs vault, Obed Marsh’s ledger records a pale stranger trading gold and star-charts designed to awaken the sunken obsidian spire.',
        },
        2: {
          title: 'Fragment II · Obsidian & Trapezohedron',
          body: 'Mineral assays of the risen Innsmouth spire match the alien crystal of the Shining Trapezohedron sealed in Providence. The Spire is not stone masonry—it is an outer-space lens.',
        },
        3: {
          title: 'Fragment III · The Night Zadok Refused to Name',
          body: 'Old Zadok trembled over one final detail: the exact astral cycle that lifted Innsmouth’s spire also cracked open Antarctica, Dunwich, Providence, and Kadath simultaneously.',
        },
        4: {
          title: 'Fragment IV · Thousand-Faced Hand Behind R’lyeh',
          body: 'The dreaming Avatar atop the spire had been deliberately held at the brink of waking—an orchestrated experiment run by a far subtler observer watching mortal sanity strain.',
        },
        5: {
          title: 'Fragment V · Reversing the Sunken Mirror',
          body: 'By enduring Depth 5, your runes inverted the Spire’s focus from the sea floor back toward the stars. Innsmouth’s abyss is no longer a one-way window.',
        },
      },
      mountains_of_madness: {
        1: {
          title: 'Fragment I · Star-Sigils in Lake’s Dissection Log',
          body: 'In the margin of Prof. Lake’s final camp notes appear five-pointed star coordinates copied from the frozen Elder specimens—matching the exact geometry of Innsmouth’s stele.',
        },
        2: {
          title: 'Fragment II · The Chiseled Final Mural',
          body: 'Deep in the Star-City gallery, an erased relief depicted what the Elder Things feared even more than Shoggoth rebellion: a dark herald descending from peaks older than the ice.',
        },
        3: {
          title: 'Fragment III · The True Meaning of "Tekeli-li"',
          body: 'Acoustic analysis reveals that the Shoggoths’ piping cry is not empty mimicry—it is a warped fragment of the Elder Things’ final sealing chant meant to bar the star-gates.',
        },
        4: {
          title: 'Fragment IV · Five-Pointed Alignment',
          body: 'Projected from aerial photographs, the five towers of the Antarctic Star-City align with five distant nightmares: Innsmouth, Antarctica, Dunwich, Providence, and Unknown Kadath.',
        },
        5: {
          title: 'Fragment V · Beyond the Black Peaks',
          body: 'What broke Danforth’s mind from the airplane window—a mirage past the forbidden purple range—stood clear to you at Depth 5: the Onyx Castle and the smiling Chaos above it.',
        },
      },
      dunwich_horror: {
        1: {
          title: 'Fragment I · Three Torn Pages of Wilbur’s Diary',
          body: 'Recovered beneath the farmhouse boards, three missing cipher pages thank a "dark-cloaked traveler" who first instructed Old Wizard Whateley on invoking the twin.',
        },
        2: {
          title: 'Fragment II · Astral Coordinates in the Attic',
          body: 'The chalked non-Euclidean diagram in the Whateley attic was no mere summoning circle—it functioned as a relay harmonizing Sentinel Hill with four distant spires.',
        },
        3: {
          title: 'Fragment III · The Gate-Key Summoned on the Hill',
          body: 'Beneath the unseen Horror’s cries to "Father" echoed a cold harmonic interference, measuring the exact pressure at which mortal investigators collapse.',
        },
        4: {
          title: 'Fragment IV · Alien Ash in Armitage’s Powder',
          body: 'Dr. Armitage’s revealing powder derived from century-old Miskatonic studies of Dreamlands dust and Silver Key resonances capable of piercing outer-dimensional veils.',
        },
        5: {
          title: 'Fragment V · The Smiling Silhouette Beyond the Stones',
          body: 'As you slammed shut the Depth 5 gate atop Sentinel Hill, a brief flash of lightning outlined a mocking figure applauding from beyond the storm—acknowledging your defiance.',
        },
      },
      haunter_of_the_dark: {
        1: {
          title: 'Fragment I · Blake’s Missing Final Sketch',
          body: 'Found torn inside the church vestry, Robert Blake’s last graphite drawing captured five distinct worlds reflected simultaneously inside the three-lobed burning eye.',
        },
        2: {
          title: 'Fragment II · Starry Wisdom’s Egyptian Chart',
          body: 'Church archives trace the Shining Trapezohedron back to the Dark Pharaoh of ancient Egypt—one of the thousand earthly masks worn by Nyarlathotep himself.',
        },
        3: {
          title: 'Fragment III · The Blackout Resonance Wave',
          body: 'The storm that extinguished every streetlamp in Providence was no ordinary tempest, but an electromagnetic backlash as the belfry crystal locked onto Innsmouth and Antarctica.',
        },
        4: {
          title: 'Fragment IV · Five Nightmares in the Three-Lobed Eye',
          body: 'Investigators who met the Haunter’s gaze at Depth 4 recorded seeing brine, glacier, thunder-hill, and star-sea mirrored within its crimson facets—with their own silhouette at center.',
        },
        5: {
          title: 'Fragment V · Shattering the Crystal’s Gaze',
          body: 'Holding the light through Depth 5 burned out the Trapezohedron’s one-way sightline forever, severing Providence from the outer void.',
        },
      },
      dream_quest_kadath: {
        1: {
          title: 'Fragment I · Feline Lore of the Seventy Steps',
          body: 'The Elder Cats of Ulthar whisper that every dreamer who descends the steps of slumber walks the mirror-image of four waking catastrophes unfolding on Earth.',
        },
        2: {
          title: 'Fragment II · Manifest of the Black Galley',
          body: 'Locked inside the captured Moon-Beast galley’s hold lay trophies harvested from waking Earth: Innsmouth gold, Antarctic star-ore, and Dunwich cipher scraps.',
        },
        3: {
          title: 'Fragment III · The Memory Carter Lost',
          body: 'Even Randolph Carter never realized that his longing for the fabled sunset city had been subtly amplified to draw mortal willpower onto the five-faceted crucible.',
        },
        4: {
          title: 'Fragment IV · Crucible of the Onyx Castle',
          body: 'From the star-gazing terrace of Kadath, four earthly nights shimmer like glass mirrors below the throne—each thread converging in the Crawling Chaos’s fingers.',
        },
        5: {
          title: 'Fragment V · Defying the Architect of Dreams',
          body: 'Outlasting Nyarlathotep at Depth 5 broke the crucible’s hold. The radiance of the sunset city you defended now stands beyond the reach of outer malice.',
        },
      },
    },
    cinema: {
      kicker: 'TRUE ARCHIVE · ABYSS DEPTH LV 5 CONQUERED',
      location: 'Star-Sea of Unknown Kadath · Five-Faceted Corridor',
      p1: 'At the nadir of Depth 5, the star-charts of five nightmares snap into a single impossible figure. Innsmouth’s brine, Antarctica’s gale, Dunwich’s thunder, and Providence’s blackout were merely five reflections cast by one colossal Trapezohedron: the Elder Spire.',
      p2: 'Far beyond the onyx throne, the Crawling Chaos pauses his smile. The crucible built to break mortal sanity has instead forged an investigator capable of defying its geometry outright.',
      p3: 'Your name is now etched into both Miskatonic’s sealed vaults and the drifting nebulae beyond sleep. Even should the Spire rise from the deep again, the lantern of your runes will never go out.',
    },
  },
  compendium: {
    openBtn: 'Compendium',
    title: 'Rune Card Compendium',
    upgradePreview: 'Preview "+"',
    undiscovered: 'Undiscovered rune (acquire or play in a run to unlock)',
    filter: {
      all: 'All',
      warrior: 'Warrior',
      occultist: 'Occultist',
      warden: 'Warden',
      heretic: 'Heretic',
      detective: 'Detective',
      shared: 'Shared',
      ultimate: 'Ultimate',
    },
  },
  titlesModal: {
    openBtn: 'Titles',
    title: 'Investigator Titles & Achievements',
    equip: 'Equip',
    equipped: 'Equipped',
    newlyUnlocked: 'New Title Unlocked!',
  },
  titles: {
    abyss_witness: { name: 'Witness of the Abyss', desc: 'Reach Floor 5 (Stage 1 Boss)' },
    archive_scholar: { name: 'Archive Scholar', desc: 'Reach Floor 10 (Stage 2 Boss)' },
    elder_banisher: { name: 'Banisher of the Elder', desc: 'Conquer Floor 15 for the first time' },
    three_faces: { name: 'Seeker of Three Faces', desc: 'Clear the spire with all 3 classes' },
    iron_bastion: { name: 'Iron Bastion', desc: 'Accumulate 30+ Block in a single battle' },
    awakened_herald: { name: 'Herald of Awakening', desc: 'Trigger 5+ Ultimate cards lifetime' },
    rune_collector: { name: 'Rune Archivist', desc: 'Discover 15+ unique rune cards' },
    madness_seeker: { name: 'Gazer into Madness', desc: 'Clear any scenario on SECRET END C (Madness route)' },
    mythos_voyager: { name: 'Voyager of All Mythos', desc: 'Clear all 5 Cthulhu Mythos scenarios at least once' },
    chronicle_keeper: { name: 'Keeper of Ten Endings', desc: 'Unlock 10+ entries in the 15-Ending Gallery' },
    master_archivist: { name: 'Grand Rune Archivist', desc: 'Discover 25+ unique rune cards' },
    veteran_investigator: { name: 'Seasoned Investigator', desc: 'Clear Floor 15 a total of 5+ times' },
    heretic_martyr: { name: 'Martyr of Madness', desc: 'Clear Floor 15 as the Heretic Priest' },
    master_detective: { name: 'Eye of Arkham', desc: 'Clear Floor 15 as the Private Detective' },
  },
  result: {
    victoryTitle: 'ELDER SPIRE CONQUERED!',
    victorySub: '{name} banished the dreaming shadow at the summit.',
    defeatTitle: 'CONSUMED BY THE ABYSS',
    defeatSub: '{name} fell on Floor {floor}.',
    madnessDefeatTitle: 'LOST TO MADNESS',
    madnessDefeatSub: '{name} lost all sanity on Floor {floor} and was swallowed by the Abyss.',
    floorReached: 'Floor Reached',
    totalTurns: 'Total Turns',
    totalDamage: 'Total Damage',
    totalBlock: 'Total Block',
    score: 'Score',
    damageSources: 'Damage Source Log (By Card)',
    noDamageData: 'No damage recorded yet',
    uses: '{count} plays',
    playAgain: 'Retry Same Class',
    shareCopy: 'Copy Result',
    shareCopied: 'Copied to Clipboard!',
    backToTitle: 'Return to Title',
  },
  actionFeedback: {
    reward: 'Card Drafted: Added {card} to deck',
    rest: 'Campfire Rest: Restored +{heal} HP & +25 SAN',
    upgrade: 'Rune Forged: Upgraded to {card}+!',
    fuse: 'Rune Fusion: Created {card} ★!',
    event: '{label} ({effect})',
  },
  floorTransition: {
    ascending: 'ASCENDING THE SPIRE...',
    battle: 'COMBAT FLOOR',
    camp: 'SANCTUARY CAMP',
    event: 'MYTHOS EVENT',
    boss: 'BOSS CHAMBER',
  },
  story: {
    dismissNote: 'Dismiss note',
    chapters: {
      drowned_crypt: {
        chapter: 'CHAPTER I · DROWNED CRYPT',
        note: 'Field Note: Brine fills the stone steps. These foundations seem far older than any human harbor.',
      },
      forbidden_archive: {
        chapter: 'CHAPTER II · FORBIDDEN ARCHIVE',
        note: 'Field Note: Beyond the shattered shelves, a dry rustle of turning pages mimics whispering voices.',
      },
      rlyeh_abyss: {
        chapter: 'CHAPTER III · R’LYEH ABYSS',
        note: 'Field Note: The angles of the pillars reject sight itself. Something vast stirs above as the stars align.',
      },
      antarctic_base: {
        chapter: 'CHAPTER I · ANTARCTIC CAMP',
        note: 'Field Note: Black peaks pierce the polar gale. Radio contact with Lake’s drilling camp went dead an hour ago.',
      },
      elder_city: {
        chapter: 'CHAPTER II · FROZEN STAR-CITY',
        note: 'Field Note: Cyclopean five-pointed monoliths shelter murals older than human history.',
      },
      tekeli_abyss: {
        chapter: 'CHAPTER III · TEKELI-LI ABYSS',
        note: 'Field Note: A piping "Tekeli-li!" echoes up the ice tunnel as a boiling mass of iridescent eyes rises.',
      },
      dunwich_village: {
        chapter: 'CHAPTER I · DUNWICH VILLAGE',
        note: 'Field Note: Arrived in fog-choked Dunwich at Miskatonic’s request. Locals refuse to speak the Whateley name.',
      },
      whateley_house: {
        chapter: 'CHAPTER II · WHATELEY HOUSE',
        note: 'Field Note: The upper floor was gutted from within to house something far larger than any mortal creature.',
      },
      sentinel_hill: {
        chapter: 'CHAPTER III · SENTINEL HILL',
        note: 'Field Note: Clutching Armitage’s powder, we climb into the thunder-lit ring of standing stones.',
      },
      federal_hill_church: {
        chapter: 'CHAPTER I · FEDERAL HILL CHURCH',
        note: 'Field Note: Following Robert Blake’s sketches, we slip inside the abandoned spire of Starry Wisdom.',
      },
      bell_tower_void: {
        chapter: 'CHAPTER II · BLACKOUT BELFRY',
        note: 'Field Note: Every streetlight in Providence just died in the storm. Something winged stirs overhead.',
      },
      trapezohedron_sanctum: {
        chapter: 'CHAPTER III · TRAPZOHEDRON SANCTUM',
        note: 'Field Note: At the top of the tower, a three-lobed crimson eye flares in the pitch dark.',
      },
      enchanted_wood: {
        chapter: 'CHAPTER I · ENCHANTED WOOD',
        note: 'Field Note: Seeking the sunset city, we descend the seventy steps of lighter slumber into the Dreamlands.',
      },
      lunar_galley: {
        chapter: 'CHAPTER II · BLACK GALLEY',
        note: 'Field Note: Aboard a starlit vessel, we slip past Moon-Beast flutes toward the frozen peaks of Kadath.',
      },
      onyx_castle: {
        chapter: 'CHAPTER III · UNKNOWN KADATH',
        note: 'Field Note: Inside the onyx citadel atop Kadath, no gentle Earth gods wait—only smiling Chaos.',
      },
    },
    bossClear: {
      1: {
        title: 'Chronicle · Acolyte of Dagon Banished',
        body: 'The trident shatters and the tide recedes. Beyond the drowned gate, a dry chill rises from the second tier of forbidden tomes.',
      },
      2: {
        title: 'Chronicle · Formless Spawn Sealed',
        body: 'The shifting void dissolves into silence. Past the broken archive seal, a non-Euclidean stair spirals toward the dreaming summit.',
      },
    },
    bossClearByBoss: {
      elder_scientist: {
        title: 'Chronicle · Awakened Elder Thing Subdued',
        body: 'The star-shaped head sinks into the snowdrift as quiet returns to camp. Beyond the ridge, the five-pointed Star-City looms.',
      },
      mi_go_warden: {
        title: 'Chronicle · Alpine Mi-Go Warden Downed',
        body: 'Fungal wings crash against the basalt spires and the buzzing fades. From a subterranean chasm below rises the cry of "Tekeli-li!"',
      },
      wilbur_whateley: {
        title: 'Chronicle · Wilbur Whateley Defeated',
        body: 'The inhuman limbs beneath the tattered coat dissolve into mist. Yet his far larger twin still waits beyond the Whateley farmhouse.',
      },
      whateley_patriarch: {
        title: 'Chronicle · Old Wizard Whateley Vanquished',
        body: 'The cracked staff falls silent and the farmhouse wards collapse. Only the thunder-lit summit of Sentinel Hill remains.',
      },
      starry_priest: {
        title: 'Chronicle · Starry Wisdom High Priest Fallen',
        body: 'The golden sigil shatters across the nave floor. Above the ruined pews, lightning flashes across the blackout belfry.',
      },
      shadow_stalker: {
        title: 'Chronicle · Belfry Shadow-Wing Banished',
        body: 'The leathery dark recoils from your lamp and disperses. At the top of the spire, the three-lobed eye awaits.',
      },
      zoog_chieftain: {
        title: 'Chronicle · Out of the Enchanted Wood',
        body: 'The Zoog ambush scatters into the undergrowth, revealing the starlit road past Ulthar toward the lunar harbor.',
      },
      moon_beast_captain: {
        title: 'Chronicle · Black Galley Seized',
        body: 'With the pale captain cast into the star-sea, the galley sails straight toward the Onyx Castle of Unknown Kadath.',
      },
    },
  },
  endings: {
    lucid_dawn: {
      badge: 'END A · LUCID',
      title: 'Horizon of Dawn',
      epilogue:
        'Final SAN {sanity}. Unbroken by the abyssal whispers, {name} sealed the dreaming shadow. As the spire collapsed into the sea, cold dawn broke clear across the horizon.',
    },
    frayed_whisper: {
      badge: 'END B · FRAYED',
      title: 'Echoes Beneath the Tide',
      epilogue:
        'Final SAN {sanity}. {name} conquered the summit and watched the temple sink beneath the waves. Yet even in quiet days ashore, a low R’lyeh chant lingers beneath every rainfall.',
    },
    madness_ascension: {
      badge: 'SECRET END C · MADNESS',
      title: 'Watcher of the Abyss',
      epilogue:
        'Final SAN {sanity}. Beyond the shattered cage of reason, {name} absorbed the dying star-essence of the avatar. The spire vanished, yet a new Watcher opened its eyes in the deep.',
    },
    classPostscript: {
      warrior: {
        lucid: 'The unbroken blade became a quiet legend along the misty harbor.',
        frayed: 'Even sheathed, the steel hums faintly on moonless nights.',
        madness: 'That greatsword now gleams with the pale silver of sunken thrones.',
      },
      occultist: {
        lucid: 'Every salvaged page was sealed away, never to be opened again.',
        frayed: 'Unfamiliar runes kept appearing in the margins of the field journal.',
        madness: 'Eyes attuned to the drifting stars no longer heed mortal geometry.',
      },
      warden: {
        lucid: 'The Elder Sign held fast, locking the abyssal gate beneath the sea.',
        frayed: 'Damp sea salt still crystallizes along the carved wards of the shield.',
        madness: 'The eternal ward no longer bars the deep—it cradles it.',
      },
      heretic: {
        lucid: 'The smoking censer grew cold as the heretic stepped back into mortal reason.',
        frayed: 'Unfamiliar stellar hymns still slip into every quiet evening prayer.',
        madness: 'With sanity offered whole, the priest now conducts an endless abyssal choir.',
      },
      detective: {
        lucid: 'Every clue was filed neatly away, closing an impossible Arkham dossier.',
        frayed: 'In the final margin, the detective’s own hand read: "The true culprit still watches."',
        madness: 'Having solved too much, those sharp eyes now investigate crimes beyond the stars.',
      },
    },
  },
  mypage: {
    openBtn: 'My Page',
    title: 'Investigator Sanctuary (My Page)',
    tabClasses: 'Class Ranks & Loadout',
    tabEndings: 'Ending Gallery ({unlocked}/{total})',
    tabProfile: 'Profile & Archives',
    rankMax: 'MAX RANK ({xp} XP)',
    xpEarned: 'Class XP Earned',
    perkHp: 'Max HP +{value}',
    perkSwap: 'Unlock 1 starter card loadout swap',
    perkRank4: 'Extra Max HP +{hp} & Start Awakening +{awakening}',
    perkRelic: 'Unlock 1 starting Mythos Relic slot',
    perkRank6: 'Depth 5 Truth Unlock: Start runs with 1 pre-upgraded "+" starter card (950 XP)',
    loadoutSwapTitle: 'Starter Card Swap (Replaces 1 starter card)',
    loadoutSwapLocked: 'Unlock at Class Rank 3 or 1 Spire Clear',
    loadoutDefault: 'Default Starter',
    loadoutRelicTitle: 'Starting Mythos Relic',
    loadoutRelicSlotBadge: '{selected}/{max} Slots',
    loadoutRelicTruthHint: 'Clear Depth Lv 5 in any scenario to unlock 2 relic slots & Original Necronomicon',
    loadoutRelicTruthActive: 'Depth 5 Truth Active: Bring up to 2 distinct Mythos Relics',
    loadoutRelicLocked: 'Unlock at Class Rank 5 or 2 Spire Clears',
    loadoutNone: 'None',
    endReqLucid: 'Unlock: Clear Floor 15 with SAN 60+ (Lucid)',
    endReqFrayed: 'Unlock: Clear Floor 15 with SAN 30-59 (Frayed)',
    endReqMadness: 'Unlock: Clear Floor 15 with SAN 0-29 (Madness)',
    defaultNameLabel: 'Default Investigator Name (auto-filled on Title Screen)',
    backupTitle: 'Save Data Transfer (Export / Import)',
    backupDesc: 'Export your Class Ranks, Ending Gallery, and Abyss Truth Archive as text to transfer between PC and mobile.',
    backupPlaceholder: 'Paste exported save JSON here to restore',
    backupExportBtn: 'Export & Copy Save',
    backupImportBtn: 'Import Pasted Save',
    backupExported: 'Save data exported and copied!',
    backupImported: 'Save data restored successfully!',
    backupInvalid: 'Invalid save data format.',
  },
  scenarios: {
    selectHeading: 'Select Mythos Scenario',
    clearedRoutes: 'Cleared Ending Routes',
    elder_spire: {
      title: 'Shadow over Innsmouth & The Elder Spire',
      summary: 'Classic 15F ascent from Innsmouth Crypts through the Archive to R’lyeh.',
    },
    mountains_of_madness: {
      title: 'At the Mountains of Madness',
      summary: 'Brave the Antarctic blizzard and frozen Elder City to face the Shoggoth Lord.',
    },
    dunwich_horror: {
      title: 'The Dunwich Horror',
      summary: 'Track the unseen Spawn from misty Dunwich Village to Sentinel Hill.',
    },
    haunter_of_the_dark: {
      title: 'The Haunter of the Dark',
      summary: 'Confront the Shining Trapezohedron and the winged dark atop Federal Hill.',
    },
    dream_quest_kadath: {
      title: 'The Dream-Quest of Unknown Kadath',
      summary: 'Cross the Dreamlands and Star-Sea to challenge Nyarlathotep in the Onyx Castle.',
    },
  },
  scenarioEndings: {
    mountains_of_madness: {
      lucid_dawn: {
        title: 'Polar Flight Home',
        epilogue:
          'Final SAN {sanity}. Sealing the Shoggoth Lord beneath the glacier, {name} escaped the Antarctic gale with Lake’s records intact. Below the plane’s wings, the black peaks returned to white, forbidden silence.',
      },
      frayed_whisper: {
        title: 'Tekeli-li in the Snowdrift',
        epilogue:
          'Final SAN {sanity}. {name} survived the frozen Star-City and warned the world never to return. Yet whenever winter winds howl past the glass, a faint piping "Tekeli-li!" still threads the storm.',
      },
      madness_ascension: {
        title: 'Sovereign of the Star-City',
        epilogue:
          'Final SAN {sanity}. Beyond mortal frost and reason, {name} carved a final chapter onto the Elder murals. Deep below the polar ice, a new watcher now commands the boiling, thousand-eyed tide.',
      },
    },
    dunwich_horror: {
      lucid_dawn: {
        title: 'Clear Morning over Dunwich',
        epilogue:
          'Final SAN {sanity}. With Armitage’s powder and steadfast wards, {name} banished the unseen Spawn and shut the Sentinel Hill gate. At sunrise, ordinary birdsong finally returned to the Dunwich hills.',
      },
      frayed_whisper: {
        title: 'Echoes on Sentinel Hill',
        epilogue:
          'Final SAN {sanity}. {name} felled the Dunwich Horror and locked the Whateley cipher back inside Miskatonic Library. Still, whenever thunder rolls, a distant cry to "Father" trembles at the edge of hearing.',
      },
      madness_ascension: {
        title: 'Heir to the Gate-Key',
        epilogue:
          'Final SAN {sanity}. Stepping past the ruin of sanity, {name} grasped the threshold law of Yog-Sothoth from the dying Spawn. Sentinel Hill stands quiet, yet the dimensional seam remains open in their gaze.',
      },
    },
    haunter_of_the_dark: {
      lucid_dawn: {
        title: 'Dawn over Federal Hill',
        epilogue:
          'Final SAN {sanity}. Driving back the winged shadow, {name} sealed the Shining Trapezohedron in lead and sank it deep into Narragansett Bay. Across Providence, the streetlights flickered back to life.',
      },
      frayed_whisper: {
        title: 'Afterimage of the Three-Lobed Eye',
        epilogue:
          'Final SAN {sanity}. {name} walked out of the abandoned steeple and closed Robert Blake’s sketchbook. Even so, every pitch-dark room seems to hold a faint, burning crimson spark in the corner.',
      },
      madness_ascension: {
        title: 'Herald of the Shining Facets',
        epilogue:
          'Final SAN {sanity}. No longer afraid of the dark, {name} answered every alien star reflected inside the Trapezohedron. When storm clouds drown Providence, a new herald watches from the obsidian spire.',
      },
    },
    dream_quest_kadath: {
      lucid_dawn: {
        title: 'Return to the Sunset City',
        epilogue:
          'Final SAN {sanity}. Defying the Crawling Chaos, {name} ascended the waking steps with the cats of Ulthar watching over them. The fabled sunset city had waited within memory and waking life all along.',
      },
      frayed_whisper: {
        title: 'Voyager of the Star-Sea',
        epilogue:
          'Final SAN {sanity}. {name} escaped the Onyx Castle and greeted a quiet mortal morning. Yet every night in slumber, the rose clouds of Celephais and black star-galleys call back toward distant Kadath.',
      },
      madness_ascension: {
        title: 'Dream-Monarch of Onyx Kadath',
        epilogue:
          'Final SAN {sanity}. Outlasting even Nyarlathotep’s smile, {name} chose never to wake and claimed the onyx throne atop Kadath. Beneath drifting nebulae, a new monarch now rules the Dreamlands.',
      },
    },
  },
  grandIntro: {
    dialogLabel: 'Grand Opening: Miskatonic Library Summons',
    kicker: 'GRAND PROLOGUE · MISKATONIC SPECIAL COLLECTION',
    title: 'Miskatonic University Emergency Summons',
    location: 'Arkham · Miskatonic Special Collection (Stormy Night)',
    p1: 'As heavy rain lashes the gothic windows of Arkham, five urgent dispatches arrive at Miskatonic University on the exact same night—a sunken spire off Innsmouth, black Antarctic peaks, thunder over Dunwich, a blackout on Federal Hill, and whispers from Unknown Kadath.',
    p2: 'Beneath the warm hearth and emerald banker’s lamp rests an unsealed deck of Elder Runes beside the leather-bound Investigator Ledger. Before choosing which nightmare to confront first, you must sign your name upon the page.',
    ledgerHeading: 'Sign the Miskatonic Investigator Ledger',
    ledgerBody: 'Inscribe your investigator name into the ledger before entering the sanctuary (you can change it anytime on the Title Screen or My Page).',
    ledgerInputLabel: 'Investigator Ledger Signature',
    ledgerPlaceholder: 'Sign your name (e.g. Arthur)',
    ledgerNote: '* Leave blank to enter as "Nameless Seeker"',
    signBtn: 'Sign Ledger & Enter',
    replayBtn: 'Replay Grand Prologue',
    replayShortBtn: 'Prologue',
  },
  cinema: {
    dialogLabel: 'Cinematic Scene',
    openingKicker: 'PROLOGUE · SCENARIO OPENING',
    skip: 'Skip',
    next: 'Next',
    begin: 'Begin Expedition',
    replayEnding: 'Replay Ending Scene',
    interludeStage1Kicker: 'INTERLUDE I · ROAD TO STAGE II',
    interludeStage2Kicker: 'INTERLUDE II · ROAD TO THE SUMMIT',
    interludeEffectWard: 'Recover +{hp} HP & +{san} SAN',
    interludeEffectInsight: '+{awakening}% Awakening for Next Battle',
    openings: {
      elder_spire: {
        location: 'Innsmouth Harbor · Misty Pier & The Obsidian Spire',
        p1: 'As the lighthouse beam slices through thick brine fog, a sunken obsidian spire rises from the churning tide.',
        p2: 'Low chants tremble across the harbor stones. Gripping your deck of runes, you step onto the drowned threshold.',
      },
      mountains_of_madness: {
        location: 'Antarctic Base Camp · Foot of the Black Peaks',
        p1: 'Beyond the polar gale tower black peaks older than humankind, sheltering a cyclopean five-pointed Star-City.',
        p2: 'Radio contact with Lake’s drilling camp went silent. Leaving the kerosene tents behind, you march into the blizzard.',
      },
      dunwich_horror: {
        location: 'Massachusetts · Fog-Choked Dunwich Village',
        p1: 'Summoned by Miskatonic University, you arrive in desolate Dunwich as thunder shakes the darkened hills.',
        p2: 'From the decayed Whateley farmhouse to the standing stones of Sentinel Hill, the hunt for the unseen Spawn begins.',
      },
      haunter_of_the_dark: {
        location: 'Providence · Abandoned Church on Federal Hill',
        p1: 'When lightning kills every streetlamp in Providence, a crimson three-lobed flash flares inside the Federal Hill belfry.',
        p2: 'Within the ruined steeple waits the Shining Trapezohedron. You must seal the winged darkness before your light fails.',
      },
      dream_quest_kadath: {
        location: 'The Dreamlands · Ulthar Harbor & The Star-Sea',
        p1: 'Seeking the fabled sunset city, you descend the steps of slumber to the lantern-lit shores of Ulthar.',
        p2: 'Beyond rose-tinted clouds looms the Onyx Castle of Unknown Kadath. Your Dream-Quest begins tonight.',
      },
    },
    interludes: {
      elder_spire: {
        after_stage1: {
          speaker: 'Old Zadok Allen',
          location: 'Innsmouth Tunnel · Steps to the Archive',
          p1: '"Hey, stranger! Drove back Dagon’s acolyte, did ye? Watch yerself upstairs—the Marsh family’s stolen tomes whisper on their own."',
          p2: '"Take a swig o’ my warded tonic to steady yer hands, or lend an ear to the old harbor tales afore ye climb."',
          choices: {
            aid_ward: 'Accept Zadok’s warded tonic',
            aid_insight: 'Listen to Zadok’s lore of the Spire',
          },
        },
        after_stage2: {
          speaker: 'Miskatonic Field Investigator',
          location: 'Deep Archive · Threshold of R’lyeh',
          p1: '"I’m the last survivor of the advance survey… Beyond this door the stairs twist at impossible angles, and the dreaming avatar stirs."',
          p2: '"Take my spare medical kit and sedatives, or study the decoded R’lyeh star-charts before you ascend. Please make it back alive."',
          choices: {
            aid_ward: 'Take the medical kit & sedatives',
            aid_insight: 'Study the decoded R’lyeh star-charts',
          },
        },
      },
      mountains_of_madness: {
        after_stage1: {
          speaker: 'Prof. William Dyer',
          location: 'Mountains of Madness · Star-City Ramparts',
          p1: '"Thank goodness you made it! Lake’s camp is lost, yet the Elder murals revealed the layout of this cyclopean city."',
          p2: '"Mi-Go patrols circle the spires ahead. Use my polar rations and tonic, or review my notes on their weaknesses before pressing on."',
          choices: {
            aid_ward: 'Use Prof. Dyer’s rations & tonic',
            aid_insight: 'Review the Elder mural field notes',
          },
        },
        after_stage2: {
          speaker: 'Graduate Student Danforth',
          location: 'Star-City Abyss · Subglacial Descent',
          p1: '"Did you hear it—that piping cry of ‘Tekeli-li’ from below?! The primordial Shoggoth Lord that even the Elder Things feared is awake!"',
          p2: '"Take my emergency ampoules to steady your nerves, or memorize the tunnel sketch I drew from the air before descending!"',
          choices: {
            aid_ward: 'Use Danforth’s emergency ampoules',
            aid_insight: 'Memorize the subglacial tunnel sketch',
          },
        },
      },
      dunwich_horror: {
        after_stage1: {
          speaker: 'Dr. Henry Armitage',
          location: 'Outskirts of Dunwich · Whateley Road',
          p1: '"Wilbur has fallen, yet his cipher diary revealed a far graver truth—an unseen twin still grows inside the Whateley farmhouse."',
          p2: '"Take my calming draught to mend your strength, or commit my Necronomicon counter-incantation to memory right now."',
          choices: {
            aid_ward: 'Accept Dr. Armitage’s calming draught',
            aid_insight: 'Study the counter-incantation notes',
          },
        },
        after_stage2: {
          speaker: 'Prof. Warren Rice',
          location: 'Foot of Sentinel Hill · Monolith Path',
          p1: '"The air above the stone ring is tearing apart! The unseen Horror is calling out to Yog-Sothoth from the summit!"',
          p2: '"This is the final climb. Catch your breath with my field satchel, or lock in our sprayer-and-sigil timing before we face it!"',
          choices: {
            aid_ward: 'Tend wounds with Prof. Rice’s satchel',
            aid_insight: 'Drill the counter-sigil battle plan',
          },
        },
      },
      haunter_of_the_dark: {
        after_stage1: {
          speaker: 'Echo of Robert Blake',
          location: 'Federal Hill Church · Belfry Stair',
          p1: '"…So the steeple called to you too. Take a look at my sketchbook—the moment the lights fail up there, the winged dark strikes."',
          p2: '"Rest by the warm glow of my pocket lamp, or trace the Starry Wisdom diagrams I mapped before climbing higher."',
          choices: {
            aid_ward: 'Recover beside Blake’s pocket lamp',
            aid_insight: 'Trace Blake’s Starry Wisdom diagrams',
          },
        },
        after_stage2: {
          speaker: 'Father Ambrose',
          location: 'Upper Belfry · Sanctum Threshold',
          p1: '"Merciful heavens… every streetlamp in Providence has gone dark. Beyond this door waits the Haunter with its three-lobed eye."',
          p2: '"Receive a quiet blessing to fortify your body and mind, or take the consecrated oil ritual passed down to keep the dark at bay."',
          choices: {
            aid_ward: 'Receive Father Ambrose’s blessing',
            aid_insight: 'Learn the consecrated light ritual',
          },
        },
      },
      dream_quest_kadath: {
        after_stage1: {
          speaker: 'Elder Black Cat of Ulthar',
          location: 'Starlit Pier of Ulthar · Black Galley Dock',
          p1: '"Well fought, dreamer. In gratitude for scattering the Zoogs, we shall guide you to the black galley bound across the Star-Sea."',
          p2: '"Warm yourself with Ulthar’s tea and purring wards, or receive our clan’s secret lore against the Moon-Beasts ahead."',
          choices: {
            aid_ward: 'Rest with Ulthar’s tea & cat wards',
            aid_insight: 'Learn feline lore on Moon-Beasts',
          },
        },
        after_stage2: {
          speaker: 'Randolph Carter',
          location: 'Unknown Kadath · Gates of the Onyx Castle',
          p1: '"You have reached the frozen summit of Kadath at last. Be wary—within the onyx halls waits not the mild Earth gods, but Crawling Chaos."',
          p2: '"Let the Silver Key’s calm restore your vigor, or share my dreamer’s focus to pierce Nyarlathotep’s illusions."',
          choices: {
            aid_ward: 'Restore vigor with the Silver Key',
            aid_insight: 'Learn Carter’s illusion-piercing focus',
          },
        },
      },
    },
  },
  campScenes: {
    innsmouth_chapel: {
      location: 'Crumbling Chapel Alcove',
      story:
        'Inside a salt-stained chapel off the stairs, a lone lantern still burns. With pursuers momentarily distant, decide how to spend this brief respite.',
      restStory: 'Catch your breath on a dry pew, tending your wounds and steadying your mind.',
      forgeStory: 'Hold your runes over the altar candle to etch deeper arcane grooves.',
      eventTitle: 'Inspect the Drowned Altar',
      eventDesc: 'Step deeper into the Innsmouth Mythos encounter',
    },
    archive_study: {
      location: 'Hidden Miskatonic Study',
      story:
        'Behind toppled bookshelves lies a makeshift camp left by earlier Miskatonic scholars. Tonics and engraving tools still rest upon the oak desk.',
      restStory: 'Bar the study door and recover vitality and sanity in brief quiet.',
      forgeStory: 'Cross-reference margin notes to temper one rune into a stronger form.',
      eventTitle: 'Inspect the Forbidden Tome',
      eventDesc: 'Investigate the whispering pages nearby',
    },
    rlyeh_alcove: {
      location: 'Quiet Hollow of R’lyeh',
      story:
        'Between impossible stone angles lies a pocket of eerie calm shielded from the star-pulse above. Prepare yourself before the summit.',
      restStory: 'Sit within the quiet pocket to mend flesh and anchor your fading sanity.',
      forgeStory: 'Draw resonance from the carved star-charts to sharpen one key card.',
      eventTitle: 'Inspect the Star-Pulse',
      eventDesc: 'Follow the eerie astral resonance',
    },
    antarctic_tent: {
      location: 'Antarctic Base Windbreak Tent',
      story:
        'While the polar gale batters the canvas, a kerosene stove casts warm amber light across your gear. Recover before pushing toward the mountains.',
      restStory: 'Warm yourself with rations and blankets, restoring body and mind.',
      forgeStory: 'Inlay star-shaped mineral shards into one rune to strengthen it.',
      eventTitle: 'Inspect the Ancient Murals',
      eventDesc: 'Enter the Elder Things mural encounter',
    },
    mural_chamber: {
      location: 'Star-City Mural Gallery',
      story:
        'Beyond the wind-scoured archway lies an eerie alcove illuminated by faint pale frost-light. Take a moment to rest or study the carvings.',
      restStory: 'Lean against the basalt pillar and steady your mind against the cold.',
      forgeStory: 'Trace Elder geometries to refine one card in your deck.',
      eventTitle: 'Examine the Deeper Reliefs',
      eventDesc: 'Venture into the archive of the frozen city',
    },
    glacial_fissure: {
      location: 'Subglacial Ice Fissure',
      story:
        'The piping cry of "Tekeli-li" fades momentarily down the cavern. Prepare for the primordial horror waiting below.',
      restStory: 'Take sedatives and rations to brace for the final descent.',
      forgeStory: 'Infuse glacial crystal power into one decisive card.',
      eventTitle: 'Peer into the Ice Chasm',
      eventDesc: 'Face the whispering resonance below',
    },
    armitage_camp: {
      location: 'Dr. Armitage’s Field Study',
      story:
        'At the edge of Dunwich, Dr. Armitage’s lantern illuminates vials of counter-powder and annotated pages from Miskatonic Library.',
      restStory: 'Drink soothing tonic and dress your wounds before night deepens.',
      forgeStory: 'Inscribe Armitage’s counter-sigils onto a rune in your deck.',
      eventTitle: 'Inspect Whateley’s Cipher Diary',
      eventDesc: 'Enter the Dunwich Mythos encounter',
    },
    whateley_attic: {
      location: 'Whateley Farmhouse Attic',
      story:
        'Behind chalked Elder Signs lies a quiet loft untouched by the devastation below. Use this brief pause wisely.',
      restStory: 'Rest within the chalk ward to recover HP and calm frayed nerves.',
      forgeStory: 'Rework your deck’s runes using confiscated occult notes.',
      eventTitle: 'Examine the Torn Grimoire',
      eventDesc: 'Investigate the whispering tome fragments',
    },
    sentinel_stones: {
      location: 'Shelter of the Standing Stones',
      story:
        'Halfway up Sentinel Hill, ancient monoliths break the storm wind. The unseen horror awaits just beyond the ridge.',
      restStory: 'Catch your breath beneath the stones and steady your sanity.',
      forgeStory: 'Channel the storm-charged air into one final rune upgrade.',
      eventTitle: 'Inspect the Altar Ring',
      eventDesc: 'Step into the astral anomaly atop the hill',
    },
    church_vestry: {
      location: 'Abandoned Church Vestry',
      story:
        'Inside the dust-choked vestry rests Robert Blake’s sketchbook beside a working flashlight. Prepare before the battery fades.',
      restStory: 'Steady your pulse within the flashlight beam and tend your wounds.',
      forgeStory: 'Trace Starry Wisdom sigils by candlelight to temper one rune.',
      eventTitle: 'Inspect the Trapezohedron Box',
      eventDesc: 'Enter the Federal Hill Mythos encounter',
    },
    belfry_ledge: {
      location: 'Belfry Stone Ledge',
      story:
        'Lightning flashes briefly illuminate the blackout city below. Use this fleeting quiet before the winged dark returns.',
      restStory: 'Shelter beside the stone bell frame to recover vitality and calm.',
      forgeStory: 'Etch resonant ward lines into a key card from your deck.',
      eventTitle: 'Inspect the Belfry Tomes',
      eventDesc: 'Investigate the whispering pages in the tower',
    },
    shadow_nave: {
      location: 'Last Emergency Lamp Pool',
      story:
        'One flickering lamp holds back the abyssal dark just below the sanctum. Make your final preparations.',
      restStory: 'Mend your wounds within the narrow halo of light.',
      forgeStory: 'Infuse the lamp’s last radiance into one decisive rune.',
      eventTitle: 'Study the Star-Chart Wall',
      eventDesc: 'Step into the sanctum’s cosmic anomaly',
    },
    ulthar_hearth: {
      location: 'Warm Hearth of Ulthar',
      story:
        'In the cozy town where no man may harm a cat, warm tea and purring guardians welcome weary dreamers.',
      restStory: 'Rest beside the hearth to restore both vitality and dream-sanity.',
      forgeStory: 'Re-ink one rune with silver dream-quills for sharper power.',
      eventTitle: 'Consult the Cats of Ulthar',
      eventDesc: 'Enter the Dreamlands Mythos encounter',
    },
    dream_harbor: {
      location: 'Starlit Pier of Celephais',
      story:
        'Rose-tinted clouds drift above the marble harbor. Prepare your deck before sailing toward the frozen wastes of Kadath.',
      restStory: 'Breathe the tranquil starlit air to heal wounds and calm your mind.',
      forgeStory: 'Have a Dreamlands artisan refine one card to its "+" form.',
      eventTitle: 'Examine the Captain’s Log',
      eventDesc: 'Investigate the forbidden lore aboard ship',
    },
    kadath_terrace: {
      location: 'Star-Gazing Terrace of Kadath',
      story:
        'Nebulae drift beneath the onyx balconies of Unknown Kadath. Beyond the grand doors waits the Crawling Chaos.',
      restStory: 'Hold fast to memories of the sunset city to recover HP and SAN.',
      forgeStory: 'Weave starlight into one final trump card for the throne room.',
      eventTitle: 'Gaze from the Astral Balcony',
      eventDesc: 'Listen to the cosmic resonance atop Kadath',
    },
  },
};
