export const ja = {
  app: {
    title: 'ELDER SPIRE',
    subtitle: 'クトゥルフ神話 × 2Dドット絵 デッキ構築ローグライク',
    prologue:
      '深海に沈むはずの尖塔が、突如として現世にそびえ立った。最上階に眠る古き存在の影を討つため、探索者は魔力を宿すルーンカードを手に15階層の塔へ挑む。',
  },
  title: {
    nameLabel: '探索者の名前',
    namePlaceholder: '名前を入力（例：アーサー）',
    defaultName: '名もなき探索者',
    selectClass: 'アバター（クラス）を選択',
    selectPalette: 'カラーテーマ',
    startRun: '尖塔へ挑む',
    resumeTitle: '中断中の探索データがあります',
    resumeBtn: '続きから再開',
    discardSave: '破棄',
    statAttack: '攻撃',
    statDefense: '防御',
    statMagic: '魔術',
    ultimateLabel: '必殺カード',
    bestRecord: 'これまでの記録',
    runs: '挑戦回数',
    clears: '制覇回数',
    bestFloor: '最高到達',
  },
  palettes: {
    classic: 'クラシック',
    innsmouth: '深海エメラルド',
    crimson: '紅蓮クリムゾン',
    yellow_sign: '黄金アストラル',
    abyss: '漆黒ヴォイド',
  },
  classes: {
    warrior: {
      name: '戦士',
      role: '攻防バランス型',
      desc: '安定した打撃と防御を兼ね備えた前衛の探索者。扱いやすく堅実に塔を登れる。',
    },
    occultist: {
      name: '魔導士',
      role: '高火力・魔術型',
      desc: '防御は低いが、禁断の魔術・毒・ドローを駆使して敵を一気に焼き払う。',
    },
    warden: {
      name: 'ガーディアン',
      role: '鉄壁・反撃型',
      desc: '高いHPと旧き印の結界で攻撃を凌ぎ、溜めたシールドを攻撃力に変えて戦う。',
    },
    heretic: {
      name: '異端の司祭',
      role: 'SAN消費・狂気特化',
      desc: '自らのSAN値を供物に変え、狂気の高火力と覚醒加速を引き出すハイリスク型。',
    },
    detective: {
      name: '私立探偵',
      role: '手札回し・弱体コンボ',
      desc: '0コスト連係・豊富なドロー・敵弱体化で盤面を支配するテクニカル探索者。',
    },
  },
  stages: {
    drowned_crypt: {
      name: 'Stage 1: インスマスの濡れた石段',
      desc: '潮の匂いと異形の気配が漂う下層。まずは基本の戦い方を掴もう。',
    },
    forbidden_archive: {
      name: 'Stage 2: 禁断の古文書庫',
      desc: '狂気の書物が並ぶ中層。敵が防御や弱体を織り交ぜてくる。',
    },
    rlyeh_abyss: {
      name: 'Stage 3: ルルイエの深淵',
      desc: '空間が歪む最上層。高火力と状態異常を潜り抜け、古き影を討て。',
    },
    antarctic_base: {
      name: 'Stage 1: 南極・レイク隊の氷原基地',
      desc: '極寒の吹雪と未確認の化石。狂気の山脈への入口。',
    },
    elder_city: {
      name: 'Stage 2: 旧きものの五芒星氷結都市',
      desc: '数億年前の壁画が沈黙する氷の巨石都市。',
    },
    tekeli_abyss: {
      name: 'Stage 3: 地下氷河・テケリ・リの深淵',
      desc: '地底の暗黒に原生ショゴスの咆哮が響き渡る最深部。',
    },
    dunwich_village: {
      name: 'Stage 1: 霧深いダニッチ村の街道',
      desc: '寂れた谷と不気味な家畜の遠吠えが響く辺境の村。',
    },
    whateley_house: {
      name: 'Stage 2: ウェイトリー家の朽ちた屋敷',
      desc: '異臭と禁書の切れ端が散乱する呪われた農家。',
    },
    sentinel_hill: {
      name: 'Stage 3: センチネル・ヒルの巨石祭壇',
      desc: '雷鳴の下、見えざるヨグ＝ソトースの落とし子が姿を現す。',
    },
    federal_hill_church: {
      name: 'Stage 1: フェデラル・ヒルの廃教会',
      desc: '星の智慧派が遺した黒曜石の尖塔。闇に慣れた視線が追ってくる。',
    },
    bell_tower_void: {
      name: 'Stage 2: 鐘楼の無光回廊',
      desc: '雷雨で街の灯が消えた夜、羽ばたく闇が階段を降りてくる。',
    },
    trapezohedron_sanctum: {
      name: 'Stage 3: トラペゾヘドロン聖域',
      desc: '輝く多面体の前で、三葉の燃える瞳を持つ闇の使者が降臨する。',
    },
    enchanted_wood: {
      name: 'Stage 1: 魅惑の森とウルタールの道',
      desc: 'ドリームランドの入口。猫の街を抜け、月獣の潜む霧の岸辺へ向かう。',
    },
    lunar_galley: {
      name: 'Stage 2: 月の黒船と星海航路',
      desc: '星明かりの海を渡り、冷たい高原レンと凍れる峰々を見据える。',
    },
    onyx_castle: {
      name: 'Stage 3: カダス頂上・縞瑪瑙の城',
      desc: '未知なるカダスの玉座の間。這いよる混沌ニャルラトホテプが微笑む。',
    },
  },
  header: {
    floor: '{floor}F / {total}F',
    deck: 'デッキ ({count}/{max})',
    guide: '遊び方',
    settings: '設定',
    bgmOn: 'BGM ON',
    bgmOff: 'BGM OFF',
    muteOn: 'SE OFF',
    muteOff: 'SE ON',
    giveUp: 'タイトルへ',
  },
  minimap: {
    label: 'タワー進捗マップ',
    combat: '戦闘',
    camp: '休憩キャンプ',
    event: '異界イベント',
    boss: 'ステージボス',
  },
  battle: {
    turn: 'TURN {turn}',
    energy: 'エナジー',
    drawPile: '山札',
    discardPile: '捨て札',
    exhaustPile: '使い捨て',
    endTurn: 'ターン終了 [E]',
    endTurnConfirm: '残エネあり・もう1回で終了 [E]',
    awakening: '覚醒ゲージ',
    awakeningReady: 'MAX! 必殺カード出現',
    bossDreadTag: '威圧 -40%',
    bossDreadTitle: '神話的威圧（ボス戦）',
    bossDreadDesc: '強大な神話生物の威圧により、ボス戦では覚醒ゲージの上昇量が 60%（-40%）へ抑えられます。',
    forecastLabel: '被ダメージ貫通予測',
    forecastBlocked: '完封!',
    forecastPierce: '貫通 -{damage} HP',
    forecastLethal: '致死 -{damage} HP!',
    previewDamage: '予測 -{damage} HP',
    previewLethal: '撃破! (-{damage} HP)',
    previewBlocked: 'シールド -{damage}',
    sanZeroLethalTag: '⚠ 使用でSAN0発狂',
    logToggle: 'ログ ({count})',
    logHeading: '直近の戦闘ログ',
    logEmpty: 'まだ戦闘アクションがありません。',
    log: {
      enemyDamaged: '敵に合計 {amount} ダメージを与えた',
      playerBlock: 'シールド +{amount} を獲得',
      playerHeal: 'HP を {amount} 回復',
      playerSanLoss: '禁断の代償で SAN -{amount}',
      enemyPoison: '毒により敵へ {amount} ダメージ',
      playerPoison: '毒により {amount} ダメージを受けた',
      playerHit: '敵の攻撃で {hpLost} HP 減少（総攻撃 {total}）',
      playerBlockedAll: '敵の攻撃（{total}）をシールドで完封！',
      ultimate: '覚醒MAX！必殺「{card}」が手札に降臨',
    },
    statusDesc: {
      strength: 'すべての攻撃ダメージが +{value} 増加する（連続攻撃は各ヒットに適用）。',
      weak: '与える攻撃ダメージが 25% 減少する（残り {value} ターン）。',
      poison: 'ターン終了時に {value} ダメージを受け、その後 毒 が 1 減少する。',
      retainBlock: '次ターン開始時、残ったシールドの半分（切り捨て）を持ち越す。',
    },
    intentAttack: '攻撃 {damage}',
    intentMultiAttack: '連続攻撃 {damage}×{hits}',
    intentDefend: '防御 +{block}',
    intentBuff: '強化',
    intentDebuff: '弱体化',
    intentDrain: '吸収 {damage}',
    intentPoison: '毒攻撃 {damage}',
    block: 'シールド',
    strength: '筋力',
    weak: '弱体',
    poison: '毒',
    retainBlock: '結界維持',
    bossTag: 'BOSS',
    keyHint: 'PC操作: 数字キー[1-6]でカード使用 / [E]でターン終了',
    ultimateBanner: '覚醒MAX！必殺カード「{card}」が手札に降臨！',
  },
  cardTypes: {
    attack: '攻撃',
    defense: '防御',
    skill: 'スキル',
    ultimate: '必殺',
  },
  cardRarities: {
    starter: '基本',
    common: '通常',
    rare: 'レア',
    ultimate: '必殺',
  },
  cardBadges: {
    rare: 'レア',
    fused: '★融合',
  },
  cards: {
    strike: { name: 'ストライク', desc: '{damage}ダメージを与える。' },
    guard: { name: 'ガード', desc: 'シールドを{block}得る。' },
    ward: { name: '魔力障壁', desc: 'シールドを{block}得る。' },
    elder_ward: { name: '旧き印の盾', desc: 'シールドを{block}得る。' },
    eldritch_bolt: { name: '異界の矢', desc: '{damage}ダメージを与える。' },
    crimson_rite: { name: '紅の祈祷', desc: '{damage}ダメージを与える。' },
    penance_ward: { name: '贖罪の障壁', desc: 'シールドを{block}得る。' },
    revolver_shot: { name: '回転式拳銃', desc: '{damage}ダメージを与える。' },
    trench_evade: { name: 'トレンチ回避', desc: 'シールドを{block}得る。' },
    heavy_slash: { name: 'ヘビースラッシュ', desc: '{damage}ダメージを与える。' },
    twin_strike: { name: '二連斬り', desc: '{damage}ダメージを{hits}回与える。' },
    pommel_blow: { name: '柄打ち', desc: '{damage}ダメージ。カードを{draw}枚引く。' },
    battle_stance: { name: '戦士の構え', desc: '筋力+{strength}。シールドを{block}得る。' },
    iron_cleave: { name: '鉄壁斬', desc: '{damage}ダメージ。シールドを{block}得る。' },
    blood_war_cry: { name: '血戦の雄叫び', desc: '筋力+{strength}。カードを{draw}枚引く。' },
    furious_flurry: { name: '怒涛の三連撃', desc: '{damage}ダメージを{hits}回与える。' },
    miasma_curse: { name: '深淵の瘴気', desc: '敵に毒を{poison}付与する。' },
    forbidden_page: { name: '禁書の断片', desc: 'カードを{draw}枚引き、エナジー+{energy}。' },
    void_spark: { name: '虚無の閃光', desc: '{damage}ダメージ。敵に弱体{weak}付与。' },
    abyssal_flame: { name: '深淵の蒼炎', desc: '{damage}ダメージ。敵に毒{poison}付与。' },
    eldritch_surge: { name: '秘術の奔流', desc: '筋力+{strength}。カードを{draw}枚引く。' },
    miasma_surge: { name: '瘴気増幅', desc: '敵の現在の毒を{multiplier}倍にする。（使い捨て）' },
    forbidden_chant: { name: '禁断の詠唱', desc: '0コストで{draw}枚引き、敵に毒{poison}付与。' },
    shield_bash: { name: 'シールドバッシュ', desc: '現在シールド+{damage}分のダメージを与える。' },
    iron_resolve: { name: '鋼の意志', desc: 'シールドを{block}得て、{draw}枚引く。' },
    fortress_seal: { name: '要塞の結界', desc: 'シールドを{block}得る。' },
    elder_sign: { name: 'エルダーサイン', desc: 'シールド{block}。敵に弱体{weak}付与。' },
    bastion_counter: { name: '報復の盾壁', desc: 'シールド{block}獲得後、シールド分のダメージ。' },
    enduring_ward: { name: '不滅の結界', desc: 'シールド{block}。次ターンに残りシールドの半分を持ち越す。' },
    sigil_hammer: { name: '聖印の鉄槌', desc: '{damage}ダメージ。シールド{block}、敵に弱体{weak}付与。' },
    blood_offering: { name: '血の供物', desc: 'SANを{sanCost}消費し、{damage}ダメージを与える。' },
    abyssal_prayer: { name: '深淵への祈り', desc: 'SANを{sanCost}消費。シールド{block}、覚醒+{awakening}。' },
    sanity_siphon: { name: '魂の吸精', desc: '{damage}ダメージを与え、HPを{heal}回復する。' },
    zealot_frenzy: { name: '狂信の昂揚', desc: 'SANを{sanCost}消費。筋力+{strength}（強化で1枚ドロー）。' },
    ecstasy_burst: { name: '法悦の二連撃', desc: 'SANを{sanCost}消費し、{damage}ダメージを{hits}回与える。' },
    absolution_vow: { name: '免罪の誓い', desc: 'シールド{block}、HP{heal}・SAN+{sanRestore}回復。（使い捨て）' },
    quick_clue: { name: '現場の手掛かり', desc: '0コスト。カードを{draw}枚引き、シールド{block}。' },
    expose_weakness: { name: '弱点の看破', desc: '{damage}ダメージ。敵に弱体{weak}付与。' },
    flash_deduction: { name: '閃きの推理', desc: '0コスト。{damage}ダメージを与え、カードを{draw}枚引く。' },
    stakeout_plan: { name: '張り込み計画', desc: 'シールド{block}を得て、カードを{draw}枚引く。' },
    silver_barrage: { name: '銀弾の三連射', desc: '{damage}ダメージを{hits}回与え、敵に弱体{weak}付与。' },
    case_breakthrough: { name: '事件の突破口', desc: 'エナジー+{energy}。カードを{draw}枚引く。（使い捨て）' },
    focus_breath: { name: '精神統一', desc: 'シールド{block}。カードを{draw}枚引く。' },
    silver_dagger: { name: '銀の短剣', desc: '0コストで{damage}ダメージを与える。' },
    sanity_tonic: { name: '鎮静の霊薬', desc: 'HPを{heal}回復しシールド{block}。（使い捨て）' },
    lunar_ritual: { name: '月の儀式', desc: 'エナジー+{energy}。カードを{draw}枚引く。' },
    curse_bind: { name: '呪縛の一撃', desc: '{damage}ダメージ。敵に弱体{weak}付与。' },
    eldritch_pact: { name: '深淵の契約', desc: 'SANを{sanCost}消費し、{damage}ダメージを与える。' },
    forbidden_vision: {
      name: '禁断の啓示',
      desc: '0コスト。SANを{sanCost}消費し、{draw}枚引きエナジー+{energy}。',
    },
    madness_channel: {
      name: '狂気の導管',
      desc: 'SANを{sanCost}消費。覚醒+{awakening}、筋力+{strength}。',
    },
    ult_eldritch_cleave: {
      name: '【必殺】ブレイブ・クリーヴ',
      desc: '{damage}ダメージ＋シールド{block}＋筋力+{strength}。（使い捨て）',
    },
    ult_starfall_rite: {
      name: '【必殺】星辰の審判',
      desc: '{damage}ダメージ＋毒{poison}＋弱体{weak}を付与。（使い捨て）',
    },
    ult_elder_aegis: {
      name: '【必殺】イージス・シール',
      desc: 'シールド{block}を得た後、シールド全量分のダメージ。（使い捨て）',
    },
    ult_abyssal_choir: {
      name: '【必殺】深淵の聖歌隊',
      desc: '{damage}ダメージ＋HP{heal}・SAN+{sanRestore}回復。（使い捨て）',
    },
    ult_grand_deduction: {
      name: '【必殺】大推理・真実の弾丸',
      desc: '{damage}ダメージ＋弱体{weak}＋{draw}枚ドロー＋エナジー+{energy}。（使い捨て）',
    },
  },
  enemies: {
    deep_one: '深きもの',
    cultist: '狂信者',
    mi_go: 'ミ＝ゴ',
    dagon_acolyte: 'ダゴンの使徒',
    nightgaunt: '夜鬼',
    shoggoth: 'ショゴス',
    star_vampire: '星の精',
    formless_spawn: '無形の落とし子',
    hound_of_tindalos: 'ティンダロスの猟犬',
    star_spawn: '星の子',
    elder_thing: '古のもの',
    avatar_of_cthulhu: '旧支配者の影',
    giant_penguin: '盲目の巨大ペンギン',
    whateley_acolyte: 'ウェイトリーの信奉者',
    shoggoth_lord: '凍土の原生ショゴス王',
    dunwich_horror: '見えざるダニッチの怪',
    starry_acolyte: '星の智慧派の信徒',
    moon_beast: '月獣',
    haunter_of_the_dark: '闇をさまようもの',
    nyarlathotep_chaos: '這いよる混沌ニャルラトホテプ',
    elder_scientist: '覚醒した古のもの',
    mi_go_warden: '極地のミ＝ゴ群隊長',
    wilbur_whateley: '異形のウィルバー',
    whateley_patriarch: '老魔術師ウェイトリー',
    starry_priest: '星の智慧派の高司祭',
    shadow_stalker: '鐘楼の影翼獣',
    zoog_chieftain: '魅惑の森のズーグ長老',
    moon_beast_captain: '月の黒船の月獣船長',
  },
  bossIntro: {
    warning: '⚠ WARNING · {floor}F BOSS ENCOUNTER · 深淵より現る ⚠',
    skipHint: 'クリックまたはキー入力でスキップ',
    bosses: {
      dagon_acolyte: {
        epithet: '深海の狂信司祭',
        quote: '「大いなるダゴンの名の下に、汝を海底へ沈めん……」',
      },
      formless_spawn: {
        epithet: '禁書庫に蠢く漆黒',
        quote: '「形なき闇が、お前の理性を喰らい尽くす……」',
      },
      avatar_of_cthulhu: {
        epithet: 'ルルイエの夢見る支配者',
        quote: '「Ph’nglui mglw’nafh... 永劫の眠りより古き影が目覚める！」',
      },
      shoggoth_lord: {
        epithet: '南極地下に蠢く原生不定形',
        quote: '「テケリ・リ！ テケリ・リ！ 氷結の底より万眼の濁流が迫る！」',
      },
      dunwich_horror: {
        epithet: 'ヨグ＝ソトースの見えざる落とし子',
        quote: '「父よ……門を開け……センチネル・ヒルの空が裂ける！」',
      },
      haunter_of_the_dark: {
        epithet: '三葉の瞳を持つ闇の化身',
        quote: '「灯りが消えたな……輝くトラペゾヘドロンが闇を解き放つ！」',
      },
      nyarlathotep_chaos: {
        epithet: '千の顔を持つ這いよる混沌',
        quote: '「ようこそ、夢見人よ。カダスの玉座で我が真の姿を拝むがいい！」',
      },
      elder_scientist: {
        epithet: '南極氷塊より蘇りし星型知性体',
        quote: '「数億年の眠りから目覚めた……異邦の標本を解体する！」',
      },
      mi_go_warden: {
        epithet: '狂気山脈の向こうより飛来せし甲殻隊長',
        quote: '「脳髄を円筒へ収めよ……氷結都市の秘密は渡さん！」',
      },
      wilbur_whateley: {
        epithet: 'ネクロノミコンを渇望する半神の双子',
        quote: '「大学の本をよこせ……俺の兄弟が丘の上で飢えているんだ！」',
      },
      whateley_patriarch: {
        epithet: 'ダニッチの丘に門を築きし老魔術師',
        quote: '「星々が満ちた……ウェイトリー家の儀式を妨げる者は焼き払う！」',
      },
      starry_priest: {
        epithet: 'プロヴィデンス廃教会の狂信導師',
        quote: '「星の智慧に跪け……輝く多面体の光はお前を逃がさない！」',
      },
      shadow_stalker: {
        epithet: '停電の鐘楼を舞う漆黒の眷属',
        quote: '「灯りが消えれば、鐘楼の闇はすべて我が領土だ……！」',
      },
      zoog_chieftain: {
        epithet: '魅惑の森を統べる狡猾なる長老',
        quote: '「ウルタールへ通すものか！ 迷い込んだ夢見人を森の糧にしてやろう！」',
      },
      moon_beast_captain: {
        epithet: '黒船を率いる無慈悲なる月獣船長',
        quote: '「星海の奴隷船へようこそ……カダスへ辿り着く夢はここで終わる！」',
      },
    },
  },
  bossFinisher: {
    kicker: 'SLOW-MOTION LAST BLOW',
    title: 'FINISH!! ボス撃破！',
    finalKicker: 'FINAL BLOW · 15F SUMMIT',
    finalTitle: '深淵制覇！！',
  },
  reward: {
    victory: '{floor}F 撃破！',
    stageClear: 'STAGE {stage} 制覇！HPが{heal}回復した。',
    subtitle: '抽選された3枚から1枚をデッキに加えよう',
    deckCount: '現在のデッキ枚数: {count} / {max}枚',
    deckFullNote: '上限（{max}枚）到達中：新カードを選ぶと既存カード1枚と入れ替えます',
    swapTitle: '入れ替える既存カードを選択',
    swapSubtitle: '「{card}」を加える代わりにデッキから外すカードを選んでください',
    swapIncoming: '新しく加わるカード',
    swapCancel: '報酬選択に戻る',
    skip: '追加せず次の階へ',
  },
  camp: {
    title: '深淵の休息地 ({floor}F)',
    storyKicker: '物語の幕間 · {floor}F',
    subtitle: '揺れるランタンの明かりの下で、次の戦いに備えよう。',
    restTitle: '休息する',
    restDesc: '最大HPの35%（+{heal} HP）を回復する',
    forgeTitle: 'ルーンを強化する',
    forgeDesc: 'デッキのカード1枚を「+」に強化する',
    pickUpgrade: '強化するカードを選択',
    upgradeSummary: '強化可能: {upgradable}枚 / 強化済み: {upgraded}枚（全デッキ表示）',
    upgradedBadge: '強化済み (MAX)',
    previewTitle: '強化プレビュー',
    beforeLabel: '強化前',
    afterLabel: '強化後 (+)',
    confirmUpgrade: 'このカードを強化する',
    reselect: '選び直す',
    diffCost: 'コスト',
    diffDamage: 'ダメージ',
    diffBlock: 'シールド',
    diffDraw: 'ドロー',
    diffStrength: '筋力',
    diffWeak: '弱体',
    diffPoison: '毒',
    diffMultiplier: '毒倍率',
    diffHeal: '回復',
    diffEnergy: 'エナジー',
    diffAwakening: '覚醒',
    cancel: '戻る',
    noUpgradable: '強化できるカードがありません',
    fuseBonusLabel: '別枠アクション：ルーン融合（1キャンプ1回）',
    fuseTitle: 'ルーンを融合する',
    fuseDoneBtn: '融合済み',
    fuseDoneNote: 'このキャンプのルーン融合は完了しました。続けて休息または強化を選べます。',
    fuseDesc: '同名カード2枚を1枚へ圧縮しコスト -1（融合可能な種類: {count}）',
    noFusable: '同名カードが2枚以上揃うと融合できます',
    pickFuse: '融合する同名カード（2枚→1枚）を選択',
    fuseRuleHint: 'コスト1以上のカードはコスト -1（0コスト・ドロー＆エナジー系はシールド +4 付与）。強化(+)とも併用可能。',
    fusePreviewTitle: '融合プレビュー',
    fuseBeforeLabel: '融合前（同カード 2枚）',
    fuseAfterLabel: '融合後（1枚・★）',
    fuseDeckTrim: 'デッキ枚数: {before}枚 → {after}枚',
    fuseAltDiff: '融合ボーナス: シールド +{block}',
    fusionAltBonusTag: '★融合: シールド +4',
    confirmFuse: '2枚を融合する（キャンプは継続）',
    altarTitle: '濡れた祭壇を調べる',
    altarDesc: '休息の代わりにインスマスの神話イベントへ挑む',
  },
  sanity: {
    tier: {
      lucid: '明晰',
      frayed: '揺らぎ',
      madness: '狂気',
    },
    tooltip: {
      lucid: '正気度は安定している（通常状態）',
      frayed: 'SAN低下：カード使用時の覚醒ゲージ +3 ボーナス',
      madness: '狂気状態：覚醒 +6 & 戦闘開始時 筋力+1 / 被弾時追加 2 ダメージ',
    },
  },
  sanityModal: {
    title: 'SAN値（正気度）& エンディング分岐ガイド',
    currentRoute: '現在の到達予定ルート',
    tiersHeading: 'SAN 値ティア別の戦闘効果 & 15F エンディング分岐',
    howToLowerTitle: 'SAN 値を意図的に減らす方法（裏ルート向け）',
    howToLowerBody:
      '禁断カード（深淵の契約・禁断の啓示・狂気の導管）の使用、神話イベントでの危険な選択（SAN -10〜-25）、または敵からのHP被弾で減少します。',
    howToRestoreTitle: 'SAN 値を回復・維持する方法（明晰ルート向け）',
    howToRestoreBody:
      'キャンプでの休息（+25）、鎮静の霊薬（+15）、遺物「ミスカトニックの提灯」（勝利時 +8）、神話イベントでの穏健な選択（+10〜+12）で回復できます。',
    highDepthTitle: '高難易度ルール（深淵深度 Lv3〜Lv5）：SAN 0 で発狂ロスト',
    highDepthBody:
      '深淵深度 Lv3 以上では、戦闘中に SAN 値が 0 になると永久的狂気（ロスト）となり即敗北します。狂気ルート（END C）を狙う場合は SAN 1〜29 を維持してください。',
    highDepthActiveBadge: '適用中',
  },
  settings: {
    title: 'ゲーム設定（音量・演出）',
    bgmVolume: 'BGM 音量',
    sfxVolume: 'SE（効果音）音量',
    animSpeedTitle: '演出スピード',
    speedNormal: '標準',
    speedFast: '高速（周回向け）',
    animSpeedDesc: '高速にすると戦闘・ボス登場・カットイン・フロア移動の演出が約 1.8 倍速になります。',
    reducedMotionTitle: '画面揺れ・フラッシュ軽減',
    reducedMotionDesc: 'オンにすると画面シェイクや強い閃光エフェクトを抑えて目に優しい表示にします。',
    tutorialTitle: '初回チュートリアル',
  },
  guide: {
    title: 'ELDER SPIRE 遊び方ガイド',
    replayTutorial: '初回ガイドを次回1Fで再表示する',
    tabs: {
      basics: {
        label: '基本バトル',
        heading: 'ターン制カード戦闘とデッキ構築',
        p1: '毎ターン配られる手札をエナジーの範囲内で使い、敵のHPを0にすれば勝利です。敵頭上のアイコン（攻撃・防御・毒など）は次の行動予告なので、大攻撃が来るターンはシールドで防ぎましょう。',
        p2: '勝利ごとに抽選3枚から1枚をデッキに追加できます。デッキ上限は18枚で、上限到達後は既存カード1枚と入れ替えて理想のデッキを磨けます。',
        p3: '戦闘中の「山札」「捨て札」チップを押すと中身を確認できます（山札はネタバレ防止のため種別順表示）。',
      },
      awakening: {
        label: '覚醒・必殺',
        heading: '覚醒ゲージと0コスト必殺カード',
        p1: 'カード使用で +12（0コストは半分の +6）、HP被弾で +15 ずつ覚醒ゲージが溜まり、100%で0コスト必殺カードが手札に降臨します。次戦へは残りゲージの半分を持ち越します。',
        p2: '5F / 10F / 15F のボス戦では「神話的威圧」により覚醒上昇量が 60%（-40%）へ抑えられるため、必殺カードは切り札として温存しましょう。',
        p3: '5F / 10F のステージボスを倒すと、HP25%回復に加えてパッシブ効果を持つ「クトゥルフ遺物（レリック）」を獲得できます。',
      },
      sanity: {
        label: 'SAN・分岐',
        heading: 'SAN値（正気度）と15Fの3つの結末',
        p1: 'SAN値が高い「明晰（60〜100）」は安定して戦え、15F制覇で正統エンド（END A）へ到達します。',
        p2: '「揺らぎ（30〜59）」は覚醒+3、「狂気（0〜29）」は覚醒+6＆開始時筋力+1の代わりに被弾時追加2ダメージを受け、それぞれ専用エンド（END B / SECRET END C）へ分岐します。',
        p3: 'ヘッダーのSANバッジを押すと現在ルートと増減手段をいつでも確認できます。禁断カードやイベント選択で意図的にSANを削ることも可能です。',
      },
      controls: {
        label: '操作・コツ',
        heading: 'ショートカット操作と探索のコツ',
        p1: 'PC操作：数字キー [1〜6] で左から順に手札を使用、[E] キーでターン終了、[Esc] で各種モーダルを閉じられます。',
        p2: '3F / 8F / 13F のキャンプでは「休息（HP35% & SAN+25回復）」または「ルーン強化（Before/After比較付き）」を選べます。',
        p3: '途中でブラウザを閉じても自動セーブされるため、次回タイトル画面から続きを再開できます。',
      },
    },
  },
  tutorial: {
    label: '初回バトルチュートリアル',
    badge: 'GUIDE {step} / {total}',
    prev: '戻る',
    next: '次へ',
    finish: '探索を開始！',
    skip: 'スキップしてすぐ遊ぶ',
    lockNote: '※ ガイド完了またはスキップまで他の操作はロックされています',
    badges: {
      attack: '攻撃・ダメージ',
      defense: '防御・シールド',
      energy: 'エナジー消費',
      deck: '山札・デッキ管理',
      awakening: '覚醒ゲージ',
      ultimate: '0コスト必殺',
      turn: 'ターン進行',
      sanity: 'SAN値・3分岐',
      guide: '常設ガイド',
    },
    step1: {
      title: '① 敵の行動予告を見よう',
      body: '敵の頭上に表示されたアイコンが「次のターンに敵がしてくる行動」です。剣マークの攻撃が来るときは防御カードでシールドを張り、バフや防御のターンは一気に攻撃しましょう。',
    },
    step2: {
      title: '② エナジーと手札カードを使おう',
      body: '左の「エナジー」を消費して手札のカードをクリック（PCなら数字キー [1-6]）で使います。カード右下の数値は筋力や弱体を反映したリアルタイム実ダメージ予測です。',
    },
    step3: {
      title: '③ 山札・捨て札ボタンで残りを確認',
      body: '「山札」「捨て札」ボタンを押すと、まだ引いていないカードや使用済みカードの中身を確認できます。次のターンに何が引けそうか作戦を立てるときに役立ちます。',
    },
    step4: {
      title: '④ 覚醒ゲージ 100% で必殺カード降臨',
      body: 'カード使用(+12・0コストは半分)や被弾(+15)で覚醒ゲージが溜まり、次戦へ半分持ち越されます。ボス戦は神話的威圧で上昇が60%になるため、100%で得る0コスト必殺を好機で切りましょう。',
    },
    step5: {
      title: '⑤ ターン終了ボタンで敵のターンへ',
      body: '使いたいカードを使い終えたら「ターン終了 [E]」ボタンを押します。敵の行動後、次のターンにはエナジーが全回復し、新しく5枚のカードが配られます。',
    },
    step6: {
      title: '⑥ SAN・デッキ・遊び方ボタン',
      body: '上部の「SAN」で正気度と15Fの3エンディング分岐、「デッキ (10/18)」で全カード一覧（上限18枚）、「? 遊び方」でいつでもルール詳細やこのガイドの再表示ができます。',
    },
  },
  relics: {
    label: '所持レリック',
    acquired: 'クトゥルフ遺物を獲得',
    elder_pendant: {
      name: '旧き印のペンダント',
      desc: '毎戦闘の開始時にシールド +5 を得る。',
    },
    silver_key: {
      name: '銀の鍵',
      desc: '毎戦闘の1ターン目にカードを1枚多く引く。',
    },
    shining_trapezohedron: {
      name: '輝くトラペゾヘドロン',
      desc: '毎戦闘の開始時に覚醒ゲージ +20 を得る。',
    },
    innsmouth_tiara: {
      name: 'インスマスの宝冠',
      desc: '毎戦闘の開始時に筋力 +1 を得る。',
    },
    miskatonic_lantern: {
      name: 'ミスカトニックの提灯',
      desc: '戦闘勝利時に HP +4・SAN +8 を回復する。',
    },
    elder_star_crystal: {
      name: '古のものの星型結晶',
      desc: '【狂気の山脈】毎戦闘の開始時にシールド +4 を得て、敵に弱体 1 を付与する。',
    },
    armitage_powder: {
      name: 'アーミテイジの秘粉',
      desc: '【ダニッチの怪】毎戦闘の 1 ターン目にエナジー +1 を得る。',
    },
    federal_hill_lamp: {
      name: 'フェデラル・ヒルの非常灯',
      desc: '【闇をさまようもの】ターン開始時、SAN 60 未満ならシールド +4。戦闘勝利時に SAN +5 回復。',
    },
    ulthar_cat_bell: {
      name: 'ウルタールの猫の鈴',
      desc: '【カダス夢求】0 コストのカードを使用するたび、シールド +2 を得る。',
    },
    necronomicon_codex: {
      name: 'ネクロノミコン原典',
      desc: '【深淵Lv5真実報酬】毎戦闘 1 ターン目にエナジー +1・覚醒 +15 を得る（代償：戦闘開始時に SAN -5、下限 1）。',
    },
  },
  events: {
    kicker: 'クトゥルフ神話イベント · {floor}F',
    drowned_altar: {
      title: 'インスマスの濡れた祭壇',
      body: '潮風に濡れた石段の脇に、深海の神へ捧げられた古い祭壇が佇んでいる。黒曜石の器からは青白い燐光が立ち上っている。',
      choices: {
        pray: { label: '血を捧げて祈る', effect: 'HP -6 / SAN -18 / クラス別レアカード1枚獲得' },
        meditate: { label: '潮騒に耳を澄ます', effect: 'SAN -10 / 覚醒ゲージ +40 で次の戦いへ' },
        leave: { label: '静かに立ち去る', effect: 'HP +6 / SAN +10 回復' },
      },
    },
    necronomicon_fragment: {
      title: 'ネクロノミコンの断片',
      body: '禁断の古文書庫の奥で、革装丁から千切れた数頁が宙に浮かびながら囁いている。読む者の理性を削る代わりに強大な秘術を授けるという。',
      choices: {
        decipher: { label: '禁書を解読する', effect: 'HP -8 / SAN -22 / ランダム1枚強化 + レアカード1枚獲得' },
        seal: { label: '旧き印で封印する', effect: 'HP +12 / SAN +12 回復' },
        burn: { label: '異端の頁を焼き払う', effect: '初期カード1枚を削除（デッキ圧縮）' },
      },
    },
    whispering_stars: {
      title: '囁く星辰の祭壇',
      body: 'ルルイエの歪んだ回廊に星々の軌道が投影されている。深淵の鼓動と共鳴すれば、秘めた覚醒の力が一気に溢れ出しそうだ。',
      choices: {
        embrace: { label: '星辰の声を受け入れる', effect: 'HP -6 / SAN -25 / 覚醒ゲージ +60' },
        purge: { label: '雑念を祓う', effect: '初期カード1枚削除 + HP +8 / SAN +12 回復' },
        fortify: { label: 'ルーンを練り上げる', effect: 'デッキのランダム1枚を「+」強化' },
      },
    },
    elder_murals: {
      title: '旧きものの古代壁画',
      body: '氷結都市の壁面に、人類誕生以前の地球史とショゴス反乱の記録が精巧な星型浮彫りで刻まれている。直視すれば正気を削られるが、古代の知恵を得られそうだ。',
      choices: {
        study: { label: '壁画の真実を解読する', effect: 'HP -6 / SAN -20 / ランダム1枚強化 + レアカード獲得' },
        sketch: { label: '距離を置いて記録する', effect: 'HP +8 / SAN +10 回復' },
        shatter: { label: '不要な装備を氷隙へ捨てる', effect: '初期カード1枚を削除（デッキ圧縮）' },
      },
    },
    whateley_diary: {
      title: 'ウィルバー・ウェイトリーの日記',
      body: '崩れた農家の床下から、奇妙な暗号文字で綴られた分厚い手帳が見つかった。センチネル・ヒルの儀式を解き明かす記述が震える筆致で並んでいる。',
      choices: {
        invoke: { label: '禁断の儀式文を唱える', effect: 'HP -8 / SAN -22 / 覚醒 +50 + レアカード獲得' },
        bless: { label: 'アーミテイジの薬粉を撒く', effect: 'HP +10 / SAN +12 回復' },
        burn_pages: { label: '呪われた頁を燃やし術式を練る', effect: '初期カード1枚削除 + ランダム1枚強化' },
      },
    },
    trapezohedron_spire: {
      title: '輝くトラペゾヘドロンの小箱',
      body: '廃教会の壇上に据えられた異様な金属箱。蓋を開ければ、宇宙の彼方を映す紅黒の多面体が妖しく脈動している。',
      choices: {
        gaze: { label: '多面体の深淵を覗き込む', effect: 'HP -6 / SAN -24 / ランダム1枚強化 + レアカード獲得' },
        extinguish: { label: '懐中電灯で闇を退け休む', effect: 'HP +10 / SAN +12 回復' },
        seal_box: { label: '箱を閉ざし覚醒の力を留める', effect: '初期カード1枚削除 + 覚醒 +40' },
      },
    },
    kadath_gate: {
      title: 'ウルタールの猫と夢の門',
      body: '星明かりの石門の前で、古の知恵を宿した猫の群れが静かに見上げている。夢の道先案内人として取引を持ちかけてきたようだ。',
      choices: {
        bargain: { label: '夢の対価を払い星々の秘術を得る', effect: 'HP -6 / SAN -18 / 覚醒 +55 + レアカード獲得' },
        ulthar_rest: { label: 'ウルタールの炉辺で安らぐ', effect: 'HP +12 / SAN +14 回復' },
        shed_dream: { label: '迷いの記憶を夢に置いていく', effect: '初期カード1枚削除 + ランダム1枚強化' },
      },
    },
  },
  deckModal: {
    title: '現在のデッキ（{count} / {max}枚）',
    close: '閉じる',
  },
  pileModal: {
    titleDraw: '山札の内容（{count}枚）',
    titleDiscard: '捨て札の内容（{count}枚）',
    titleExhaust: '使い捨て札の内容（{count}枚）',
    tabDraw: '山札 ({count})',
    tabDiscard: '捨て札 ({count})',
    tabExhaust: '使い捨て ({count})',
    drawOrderNote: '※ ネタバレ防止のためカード種別順で表示しています（実際のドロー順とは異なります）',
    exhaustNote: '※ 今回の戦闘中に使い捨てたカードです（必殺技を除き、次の戦闘で再び使えます）',
    empty: 'この山にカードはありません。',
  },
  analytics: {
    openBtn: '戦績・分析',
    title: '戦績 & ダメージソース分析',
    classBreakdown: 'クラス別戦績',
    damageRanking: '全ラン累計 ダメージソースランキング',
    recentRuns: '直近の探索履歴（最大10件）',
    noRuns: 'まだ探索履歴がありません',
    win: '制覇',
    loss: '敗北',
  },
  ascension: {
    heading: '深淵深度（高難易度オプション）',
    badge: '深淵 Lv{level}',
    standard: '標準',
    lockedHint: '15F を 1 回制覇すると Lv 1 が解放されます',
    summary: '選択中: Lv {level}（敵HP +{hpPct}% / 敵筋力 +{str} / XP +{xpPct}%）',
    profileBest: '最高クリア深淵深度：Lv {level} / 5',
    levels: {
      1: 'Lv 1 浅き深淵：すべての敵の HP +12%（クラスXP +20%）',
      2: 'Lv 2 蠢く影：敵HP +18%・全敵の開始時 筋力 +1（クラスXP +35%）',
      3: 'Lv 3 侵食する狂気：敵HP +24%・筋力 +1・HP被弾時のSAN減少 +4・戦闘中 SAN 0 で発狂ロスト（クラスXP +50%）',
      4: 'Lv 4 旧支配者の威圧：敵HP +32%・通常敵 筋力+1 / ボス 筋力+2・被弾SAN減少 +4・SAN 0 で発狂ロスト（クラスXP +70%）',
      5: 'Lv 5 星辰の極致：敵HP +40%・通常敵 筋力+2 / ボス 筋力+3・被弾SAN減少 +6・SAN 0 で発狂ロスト（クラスXP +100%）',
    },
    truthUnlockedBadge: '真実断片 {level} 解放済み',
    truthLockedBadge: '制覇で真実断片 {level} を解放',
    lore: {
      0: {
        title: '表層の観測（標準深度）',
        body: '目に見える怪異と向き合う標準の探索。深淵深度を上げるほど空間の歪みが濃くなり、5つの神話事件を繋ぐ「深淵の真実アーカイブ」が解放されていく。',
      },
      1: {
        title: '深度 I · 潮霧のほころび',
        body: '現実の皮膜がわずかに裂け、敵の肉体が異界の再生力を帯び始める。なぜ遠く離れた5つの土地で同時に尖塔の影が現れたのか、最初の手がかりが沈んでいる。',
      },
      2: {
        title: '深度 II · 夢と現の境界崩壊',
        body: 'ドリームランドと覚醒世界の境界が融け、あらゆる眷属が最初から殺意（筋力+1）を宿して襲いかかる。古のものたちが恐れた共通の波動が観測され始めた。',
      },
      3: {
        title: '深度 III · 星辰の逆行',
        body: '夜空の星座が非ユークリッドの軌道を描き、一撃ごとの衝撃が探索者の理性を深く削る。すべての事件の背後に「輝く多面体」の共鳴があると判明しつつある。',
      },
      4: {
        title: '深度 IV · 尖塔の設計者の視線',
        body: '各階層を統べるボスたちが「観測者」の視線を受けて覚醒する。インスマスも南極もダニッチも、巨大な試練盤の一面に過ぎないことが見えてくる。',
      },
      5: {
        title: '深度 V · 外宇宙の直視（真実の最奥）',
        body: '理性の防壁が剥がれ落ちた最深領域。ここを制覇した探索者だけが、5つの神話事件と「ELDER SPIRE」そのものの正体を記した『真の深淵手記』へ到達する。',
      },
    },
  },
  truthArchive: {
    tabLabel: '深淵の真実 ({unlocked}/{total})',
    intro: '各シナリオで深淵深度 Lv1〜Lv5 を制覇するごとに、その事件の裏に隠された専用記録（全5シナリオ×5断片＝計25断片）が解放されます。',
    fragmentBadge: '真実の断片 {level} / 5',
    unlockReq: '解放条件：このシナリオを深淵深度 Lv {level} 以上で制覇（15F）する',
    newlyUnlocked: '深淵の真実アーカイブを新たに解放！',
    trueArchiveTitle: 'TRUE ARCHIVE · 真の深淵手記',
    trueArchiveLockedDesc: 'いずれかのシナリオで深淵深度 Lv 5 を制覇すると、全5シナリオを繋ぐシネマティック真実演出が解放されます。',
    trueArchiveUnlockedDesc: '深淵の最奥へ到達した探索者へ贈られる最終記録。いつでもシネマティック画面で再生できます。',
    watchTrueArchive: '真の深淵手記を再生する',
    lv5RewardsLabel: 'Lv5 真実到達報酬を解放',
    lv5RewardsBody:
      '初期持ち込みレリック 2 枠解放・特別レリック『ネクロノミコン原典』・全クラス Rank 6 上限解放（初期カード 1 枚最初から「+」強化）',
    byScenario: {
      elder_spire: {
        1: {
          title: '断片 I · マーシュ家の海底交易台帳',
          body: 'インスマス港の税関倉庫から押収された古台帳には、黄金と引き換えに「海溝の尖塔を起動する星図」をオベド・マーシュへ渡した異邦人の記録が残っていた。',
        },
        2: {
          title: '断片 II · 黒曜石尖塔とトラペゾヘドロン',
          body: '海底から隆起した黒曜石の石材成分は、プロヴィデンスの廃教会に封じられていた『輝くトラペゾヘドロン』と完全に一致していた。尖塔は建築物ではなく、外宇宙を映す巨大な多面体レンズである。',
        },
        3: {
          title: '断片 III · ザドック・アレンが言い淀んだ夜',
          body: '老漁師ザドックが震えて語らなかった真実――尖塔が海面へ現れた夜は、南極・ダニッチ・プロヴィデンス・夢幻境カダスの四地点でも同時に空間が裂けた星辰周期だった。',
        },
        4: {
          title: '断片 IV · ルルイエの夢を覗く千の貌',
          body: '最上階で目覚めかけていた旧支配者の影は、実は誰かが意図的に「浅い眠り」へ留め置いていたものだった。海底の夢を実験装置として観測していた黒幕の気配が色濃い。',
        },
        5: {
          title: '断片 V · 海底の鏡を逆転させた探索者',
          body: '深度 V の圧殺を跳ね返した探索者のルーン共鳴は、尖塔の焦点を海底から外宇宙へと反転させた。もはやインスマスの海溝は一方的な観測窓ではなくなったのだ。',
        },
      },
      mountains_of_madness: {
        1: {
          title: '断片 I · レイク隊の解剖記録と星型記号',
          body: 'レイク教授が絶命直前に残した解剖メモの余白には、古のものの体表に刻まれた未知の星型幾何学が写し取られていた。それはインスマス沖の石碑と同じ座標系を示している。',
        },
        2: {
          title: '断片 II · 壁画から削り取られた最終章',
          body: '五芒星都市の回廊奥で発見された削り跡には、古のものたちがショゴス叛乱よりも恐れた「凍土のさらに向こうの山脈から降り立つ黒い使者」の姿が描かれていた。',
        },
        3: {
          title: '断片 III · 「テケリ・リ」の真の意味',
          body: '地下氷河に反響するショゴスたちの叫びは単なる模倣語ではない。音響解析の結果、それは星海の扉を閉じるために古のものたちが最後に残した警告詠唱の断片だった。',
        },
        4: {
          title: '断片 IV · 五芒星都市と尖塔の幾何学一致',
          body: '南極の五芒星都市を真上から測量した図面を重ねると、五つの頂点がそのまま世界の五つの神話事件――インスマス、南極、ダニッチ、プロヴィデンス、カダス――を指し示していた。',
        },
        5: {
          title: '断片 V · 狂気の山脈の向こう側',
          body: 'ダンフォースが観測機の窓から見て錯乱した「黒い山脈のさらに奥の蜃気楼」――深度 V を制したあなただけが、そこに聳える縞瑪瑙の城と笑う混沌の輪郭を直視した。',
        },
      },
      dunwich_horror: {
        1: {
          title: '断片 I · ウィルバーの暗号日記・破られた三頁',
          body: 'ミスカトニック大学が回収した暗号日記から破り取られていた三頁が見つかった。そこには「我ら双子を呼び下ろす儀式を唆した黒衣の旅人」への謝辞が綴られている。',
        },
        2: {
          title: '断片 II · ウェイトリー屋敷の星辰座標',
          body: '屋敷の屋根裏にチョークで描かれた非ユークリッドの陣は、単なる召喚陣ではなく「ヨグ＝ソトースの門」を他地域の尖塔と同期させる中継器として組まれていた。',
        },
        3: {
          title: '断片 III · 見えざる双子が求めた鍵',
          body: 'センチネル・ヒルの巨石環で双子が叫び続けた「父よ」という声の奥には、門の向こうから人間の理性が砕ける瞬間を計測する別の観測者の干渉が混ざっていた。',
        },
        4: {
          title: '断片 IV · アーミテイジの秘粉の由来',
          body: '見えざる怪物を可視化した秘粉の調合書は、実は数百年前にドリームランドから持ち帰られた『銀の鍵』の断片研究から導き出された対抗術式だった。',
        },
        5: {
          title: '断片 V · 巨石環の向こうに微笑む影',
          body: '深度 V の嵐を制して門を完全に閉ざした瞬間、雷雲の割れ目から千の貌を持つ混沌がわずかに拍手を送る幻影が過ぎった――ダニッチの試練はあなたの勝利で幕を閉じた。',
        },
      },
      haunter_of_the_dark: {
        1: {
          title: '断片 I · ブレイクの失われた最後のスケッチ',
          body: '廃教会の聖具室から発見された破れ頁には、ロバート・ブレイクが最期に描いた「三葉の瞳の奥に広がる五つの異界風景」が生々しく鉛筆で刻まれていた。',
        },
        2: {
          title: '断片 II · 星の智慧派のエジプト方位図',
          body: '輝くトラペゾヘドロンをプロヴィデンスへ運んだ星の智慧派の古文書には、この多面体がかつてエジプトの闇のファラオ――ニャルラトホテプの化身から授けられたと記されている。',
        },
        3: {
          title: '断片 III · 大停電を引き起こした共鳴波',
          body: 'プロヴィデンス全域の街灯を一斉に落とした雷撃は自然現象ではない。廃教会の多面体が、海底の尖塔や南極の氷結都市と星辰共鳴を起こした余波だったのだ。',
        },
        4: {
          title: '断片 IV · 三葉の紅い瞳に映る五つの現場',
          body: '闇をさまようものの三葉の瞳を深度 IV で直視した記録によれば、瞳の三つの葉にはそれぞれ「海」「氷」「丘」の惨劇と、そこに立つ探索者自身の背中が映っていた。',
        },
        5: {
          title: '断片 V · 多面体の視線を砕いた光',
          body: '深度 V の無光聖堂で最後まで灯りを守り抜いたあなたのルーンは、トラペゾヘドロンを通じた外宇宙からの一方的な覗き込みを焼き切った。闇の使者は二度と街へ降りられない。',
        },
      },
      dream_quest_kadath: {
        1: {
          title: '断片 I · ウルタールの猫族が伝える七十段',
          body: 'ウルタールの黒猫長老が明かした口伝によれば、深き眠りの階段を降りてカダスへ挑む探索者は、覚醒世界の四つの惨劇と表裏一体の夢を歩んでいるという。',
        },
        2: {
          title: '断片 II · 月の黒船の積荷目録',
          body: '月獣船長から奪取した黒船の船倉には、インスマスの黄金像、南極の星型鉱石、ダニッチの禁書断片など、覚醒世界から集められた「実験標本」が積まれていた。',
        },
        3: {
          title: '断片 III · カーターが銀の鍵で見失った記憶',
          body: 'ランドルフ・カーター自身も気づいていなかった事実――彼が追い求めた「夕陽の都」の記憶は、ニャルラトホテプが探索者を五面の試練盤へ誘うための美しい餌でもあった。',
        },
        4: {
          title: '断片 IV · 縞瑪瑙の城は五面の試練盤',
          body: 'カダス頂上の玉座の間から見下ろす星海には、インスマス・南極・ダニッチ・プロヴィデンスの四つの夜が鏡面のように浮かび、すべての糸が這いよる混沌の手へ集まっていた。',
        },
        5: {
          title: '断片 V · 設計者の玉座を覆す夢見人',
          body: '深度 V で這いよる混沌の幻惑を完全に打ち破ったとき、五面の実験盤の主導権は探索者へ移った。あなたが守った夕陽の都の輝きは、外宇宙の悪意すら寄せつけない。',
        },
      },
    },
    cinema: {
      kicker: 'TRUE ARCHIVE · 深淵深度 Lv5 制覇記念',
      location: '未知なるカダス星海 · 五面の多面体回廊',
      p1: '深淵深度 V の最果てで、五つの事件を結ぶ星図がついに一点へ収束した。インスマスの潮霧も、南極の吹雪も、ダニッチの雷鳴も、プロヴィデンスの闇も――すべては一つの多面体「ELDER SPIRE」が映し出す五つの顔に過ぎなかった。',
      p2: '縞瑪瑙の玉座の彼方で、千の貌を持つ混沌が微かに眉をひそめる。人間が恐怖と狂気の中でどこまで抗えるかを愉しむはずの実験盤で、あなたはその理不尽な法則ごと踏み破ってしまったのだ。',
      p3: '探索者よ、あなたの名はミスカトニックの禁書にも、星海の彼方にも深く刻まれた。再び尖塔が海面へ現れる夜があっても、闇を照らすルーンの灯火はもう二度と消えることはない。',
    },
  },
  compendium: {
    openBtn: 'カード図鑑',
    title: 'ルーンカード図鑑',
    upgradePreview: '+強化版表示',
    undiscovered: '未発見のルーン（探索で入手・使用すると解放）',
    filter: {
      all: 'すべて',
      warrior: '戦士',
      occultist: '魔導士',
      warden: 'ガーディアン',
      heretic: '異端の司祭',
      detective: '私立探偵',
      shared: '共通',
      ultimate: '必殺',
    },
  },
  titlesModal: {
    openBtn: '称号',
    title: '探索者の称号 & 実績',
    equip: '装備する',
    equipped: '装備中',
    newlyUnlocked: '新しい称号を獲得！',
  },
  titles: {
    abyss_witness: { name: '深淵の目撃者', desc: '5F（Stage 1 ボス）に到達する' },
    archive_scholar: { name: '禁書庫の踏破者', desc: '10F（Stage 2 ボス）に到達する' },
    elder_banisher: { name: '旧支配者を退けし者', desc: '15F 尖塔を初制覇する' },
    three_faces: { name: '三つの顔を持つ探索者', desc: '戦士・魔導士・ガーディアン全3クラスで制覇する' },
    iron_bastion: { name: '鉄壁の封印者', desc: '1バトル中にシールドを 30 以上蓄積する' },
    awakened_herald: { name: '覚醒の導き手', desc: '必殺カードを累計 5 回発動する' },
    rune_collector: { name: 'ルーン収集家', desc: 'ルーンカードを 15 種類以上発見する' },
    madness_seeker: { name: '狂気の深淵を覗く者', desc: 'いずれかのシナリオで SECRET END C（狂気ルート）を達成する' },
    mythos_voyager: { name: '神話全編の踏破者', desc: '全 5 つのクトゥルフ神話シナリオをすべて制覇する' },
    chronicle_keeper: { name: '十五の結末を記す者', desc: 'シナリオ別エンディング図鑑を 10 種以上解放する' },
    master_archivist: { name: '禁書庫の大収集家', desc: 'ルーンカードを 25 種類以上発見する' },
    veteran_investigator: { name: '歴戦の探索者', desc: '累計 5 回以上 15F を制覇する' },
    heretic_martyr: { name: '狂気を統べる異端司祭', desc: '異端の司祭で 15F を制覇する' },
    master_detective: { name: '名探偵アーカムの瞳', desc: '私立探偵で 15F を制覇する' },
  },
  result: {
    victoryTitle: 'ELDER SPIRE 制覇！',
    victorySub: '{name} は古き影を退け、尖塔の頂へ到達した。',
    defeatTitle: '探索失敗...',
    defeatSub: '{name} は {floor}F で深淵に飲まれた。',
    madnessDefeatTitle: '発狂・探索不能...',
    madnessDefeatSub: '{name} は {floor}F で正気を完全に失い、深淵の狂気に呑み込まれた。',
    floorReached: '到達階層',
    totalTurns: '総ターン数',
    totalDamage: '累計与ダメージ',
    totalBlock: '累計ブロック',
    score: 'スコア',
    damageSources: 'ダメージソース記録（カード別与ダメージ）',
    noDamageData: '記録されたダメージデータはありません',
    uses: '{count}回使用',
    playAgain: '同じクラスで再挑戦',
    shareCopy: '戦績をコピー',
    shareCopied: '戦績をコピーしました！',
    backToTitle: 'タイトルに戻る',
  },
  actionFeedback: {
    reward: 'カード獲得：{card} をデッキに加えた',
    rest: '焚き火で休息：HP +{heal} / SAN +25 回復',
    upgrade: 'ルーン鍛錬：{card}+ に強化完了！',
    fuse: 'ルーン融合：{card} ★ を生成！',
    event: '{label}（{effect}）',
  },
  floorTransition: {
    ascending: '尖塔を昇る...',
    battle: '戦闘フロア',
    camp: '休息キャンプ',
    event: '神話イベント',
    boss: 'ボス階層',
  },
  story: {
    dismissNote: '手記を閉じる',
    chapters: {
      drowned_crypt: {
        chapter: 'CHAPTER I · 沈没墓所',
        note: '探索手記: 潮の臭いが石階段を満たす。この尖塔の礎は、人間が築くより遥か昔から海溝に沈んでいたらしい。',
      },
      forbidden_archive: {
        chapter: 'CHAPTER II · 禁書回廊',
        note: '探索手記: 崩れた書架の奥から、紙頁が擦れる音とも囁き声ともつかぬ響きが絶えず聞こえてくる。',
      },
      rlyeh_abyss: {
        chapter: 'CHAPTER III · ルルイエ深淵',
        note: '探索手記: 柱の角度が視覚を拒む。星辰が正位置に近づくたび、頂上で眠る巨影の鼓動が胸を打つ。',
      },
      antarctic_base: {
        chapter: 'CHAPTER I · 南極ベースキャンプ',
        note: '探索手記: 吹雪の向こうに黒くそびえる狂気の山脈。レイク隊との通信が途絶えた氷原へ足を踏み入れる。',
      },
      elder_city: {
        chapter: 'CHAPTER II · 氷結都市',
        note: '探索手記: 五芒星を模した巨大な石塔群。壁画はかつてこの地を支配した古のものたちの栄枯を語っている。',
      },
      tekeli_abyss: {
        chapter: 'CHAPTER III · テケリ・リの深淵',
        note: '探索手記: 地底洞窟の奥から「テケリ・リ」の異様な笛音が響く。氷塊を溶かすほどの巨大な原生体を目視した。',
      },
      dunwich_village: {
        chapter: 'CHAPTER I · ダニッチ村',
        note: '探索手記: ミスカトニック大学からの要請で霧深いダニッチへ到着。村人たちはウェイトリー家の丘を恐れている。',
      },
      whateley_house: {
        chapter: 'CHAPTER II · ウェイトリー屋敷',
        note: '探索手記: 家の二階部分が内側から拡張された跡がある。見えない巨体が何かを喰らい続けていた痕跡だ。',
      },
      sentinel_hill: {
        chapter: 'CHAPTER III · センチネル・ヒル',
        note: '探索手記: アーミテイジ博士の粉を握りしめ、雷鳴轟く巨石の頂へ登る。大気が歪み、見えざる怪物が咆えた。',
      },
      federal_hill_church: {
        chapter: 'CHAPTER I · フェデラル・ヒル廃教会',
        note: '探索手記: ロバート・ブレイクの遺したスケッチを頼りに、星の智慧派の古い尖塔へ潜入した。',
      },
      bell_tower_void: {
        chapter: 'CHAPTER II · 無光の鐘楼',
        note: '探索手記: プロヴィデンスの街灯が停電で一斉に消えた。光なき闇が翼を広げる気配がすぐ上にある。',
      },
      trapezohedron_sanctum: {
        chapter: 'CHAPTER III · トラペゾヘドロン聖域',
        note: '探索手記: 鐘楼の最上階、紅い閃光とともに三葉の瞳が開いた。光を絶やせばすべてが終わる。',
      },
      enchanted_wood: {
        chapter: 'CHAPTER I · 魅惑の森',
        note: '探索手記: 夕陽の都を追い求め、ランドルフ・カーターと同じく深き眠りの階段を七十段降りた。',
      },
      lunar_galley: {
        chapter: 'CHAPTER II · 月の黒船',
        note: '探索手記: 蒼白い海原をゆく黒船の甲板。月獣の笛音をかいくぐり、星の海を越えてカダスを目指す。',
      },
      onyx_castle: {
        chapter: 'CHAPTER III · 未知なるカダス',
        note: '探索手記: 凍れる頂にそびえる縞瑪瑙の城。そこに待ち受けていたのは地球の古神ではなく、笑う混沌だった。',
      },
    },
    bossClear: {
      1: {
        title: '撃破手記 · ダゴンの使徒を退く',
        body: '三叉槍が砕け、潮の唸りが引いた。階段の先に広がる湿った冷気の奥には、無数の書物が眠る第二層が口を開けている。',
      },
      2: {
        title: '撃破手記 · 無形の落とし子を封ず',
        body: '黒い不定形の影が霧散し、禁書庫に静寂が戻った。残された石門の向こうでは、非ユークリッドの螺旋階段が最深部へと続いている。',
      },
    },
    bossClearByBoss: {
      elder_scientist: {
        title: '撃破手記 · 古のものの覚醒個体を制圧',
        body: '星型の頭部が氷雪へ沈み、ベースキャンプの通信機が静けさを取り戻した。吹雪の向こうに五芒星の氷結都市がそびえている。',
      },
      mi_go_warden: {
        title: '撃破手記 · 極地のミ＝ゴ群隊長を撃墜',
        body: '桃色の翼が氷壁へ叩きつけられ、山脈の上空から異様な羽音が遠ざかった。都市の地下へと続く氷穴から「テケリ・リ」の響きが昇ってくる。',
      },
      wilbur_whateley: {
        title: '撃破手記 · 異形のウィルバーを打倒',
        body: 'コートの下の異形が霧のように崩れ落ちた。しかし真の脅威はウェイトリー家の朽ちた屋敷の奥でまだ成長を続けている。',
      },
      whateley_patriarch: {
        title: '撃破手記 · 老魔術師ウェイトリーを退く',
        body: '呪術の杖が折れ、屋敷を覆っていた異臭が薄れた。残るは雷鳴渦巻くセンチネル・ヒルの頂上決戦のみだ。',
      },
      starry_priest: {
        title: '撃破手記 · 星の智慧派の高司祭を退く',
        body: '司祭の首飾りが砕け、廃教会の礼拝堂に束の間の静寂が戻った。鐘楼の上階から街の停電を告げる落雷が響き渡る。',
      },
      shadow_stalker: {
        title: '撃破手記 · 鐘楼の影翼獣を払う',
        body: '漆黒の翼が非常灯の光に焼かれて霧散した。最上階のトラペゾヘドロン聖域から紅い三葉の瞳がこちらを見下ろしている。',
      },
      zoog_chieftain: {
        title: '撃破手記 · ズーグ長老を退け森を抜ける',
        body: '魅惑の森の包囲が解け、ウルタールの灯りと星海へ続く港が視界に開けた。次は月の黒船が待つ星海航路へ乗り出す刻だ。',
      },
      moon_beast_captain: {
        title: '撃破手記 · 月獣船長を制し黒船を奪取',
        body: '無慈悲な船長が星海へ転落し、黒船は未知なるカダスの凍れる峰へと舵を切った。縞瑪瑙の城がすぐ目の前に迫っている。',
      },
    },
  },
  endings: {
    lucid_dawn: {
      badge: 'END A · 明晰ルート',
      title: '夜明けの水平線',
      epilogue:
        '残存SAN {sanity}。{name} は深淵の囁きに屈することなく旧き影を封じ込めた。崩れゆく尖塔を後にしたとき、冷たい潮風の向こうに確かな朝焼けが差し込んでいた。',
    },
    frayed_whisper: {
      badge: 'END B · 揺らぎルート',
      title: '残響の彼方',
      epilogue:
        '残存SAN {sanity}。{name} は確かに尖塔の頂を制し、海底へ沈みゆく神殿を見届けた。だが穏やかな日常に戻った今も、雨音の奥にルルイエの低い詠唱が微かに響いている。',
    },
    madness_ascension: {
      badge: 'SECRET END C · 狂気ルート',
      title: '深淵の観測者',
      epilogue:
        '残存SAN {sanity}。理性の檻を焼き切った {name} は、崩れる化身から溢れ出た星辰の残滓をその身へ取り込んだ。尖塔は消えたが、新たな深淵の観測者が静かに目を開いた。',
    },
    classPostscript: {
      warrior: {
        lucid: '折れぬ剣は確かな生還の証となり、やがて港町の語り草となった。',
        frayed: '鞘に収めた刃は時折、星のない夜にだけ青白く震えるという。',
        madness: 'その大剣は今や、深海の王座を守る異形の銀光を宿している。',
      },
      occultist: {
        lucid: '持ち帰った禁書の断片は厳重に封印され、二度と開かれることはなかった。',
        frayed: '手記の余白には、記憶にない未知のルーンが幾つも書き足されていた。',
        madness: '星々の軌道を読む瞳は、もはや人の世の理を必要としなくなった。',
      },
      warden: {
        lucid: '旧き印の盾は最後まで揺るがず、深淵の扉を再び海底へ閉ざした。',
        frayed: '盾に刻まれた印章の隙間に、乾かぬ海塩の結晶が残り続けている。',
        madness: '永遠の結界は外敵を拒むためではなく、深淵そのものを抱く殻となった。',
      },
      heretic: {
        lucid: '禁断の聖歌を封じた香炉は静かに冷え、異端の司祭は人の理を取り戻した。',
        frayed: '祈りの言葉の端々に、まだ名状しがたい星々の讃美歌が混じっている。',
        madness: '理性を捧げ尽くした司祭は、深淵の聖堂に響く永遠の聖歌隊を指揮し始めた。',
      },
      detective: {
        lucid: 'すべての証拠は調査報告書へ綴じられ、不可解な事件はひとまず決着を見た。',
        frayed: '事件簿の末尾には、探偵自身の筆跡で「まだ黒幕が残っている」と記されていた。',
        madness: '真実を追い過ぎた瞳は、もはや人の法の届かぬ宇宙の事件簿を読み解いている。',
      },
    },
  },
  mypage: {
    openBtn: 'マイページ',
    title: 'マイページ（探索者拠点）',
    tabClasses: 'クラス育成 & 編成',
    tabEndings: 'エンディング図鑑 ({unlocked}/{total})',
    tabProfile: 'プロフィール & 記録',
    rankMax: 'MAX RANK (累計 {xp} XP)',
    xpEarned: '獲得クラスXP',
    perkHp: '最大HP +{value}',
    perkSwap: '初期カード1枚をクラスカードへ換装可能',
    perkRank4: 'さらに最大HP +{hp} / 開始時覚醒 +{awakening}',
    perkRelic: '初期レリック1つを持ち込み可能',
    perkRank6: 'Lv5 真実到達で解放：初期カード 1 枚を最初から「+」強化済みで開始（累計 950 XP）',
    loadoutSwapTitle: '初期デッキ換装（初期カード1枚を置換）',
    loadoutSwapLocked: 'クラス Rank 3 または 1回制覇で解放',
    loadoutDefault: '標準（初期のまま）',
    loadoutRelicTitle: '初期持ち込みレリック',
    loadoutRelicSlotBadge: '{selected}/{max} 枠',
    loadoutRelicTruthHint: 'いずれかのシナリオを深淵深度 Lv5 で制覇すると 2 枠解放＆『ネクロノミコン原典』が解禁されます',
    loadoutRelicTruthActive: 'Lv5 真実報酬適用中：別種のレリックを最大 2 つまで持ち込めます',
    loadoutRelicLocked: 'クラス Rank 5 または 2回制覇で解放',
    loadoutNone: '持ち込みなし',
    endReqLucid: '解放条件：SAN 60 以上（明晰）で 15F を制覇する',
    endReqFrayed: '解放条件：SAN 30〜59（揺らぎ）で 15F を制覇する',
    endReqMadness: '解放条件：SAN 29 以下（狂気）で 15F を制覇する',
    defaultNameLabel: '探索者のデフォルト名（タイトル画面へ自動反映）',
    backupTitle: 'セーブデータ引き継ぎ（書き出し / 読み込み）',
    backupDesc: 'クラス Rank・エンディング図鑑・深淵の真実アーカイブを文字列として保存し、PC・スマホ間へ移行できます。',
    backupPlaceholder: '書き出したセーブデータ JSON をここへ貼り付けて読み込みます',
    backupExportBtn: 'セーブを書き出し＆コピー',
    backupImportBtn: '貼り付けたセーブを読み込む',
    backupExported: 'セーブデータを書き出してコピーしました！',
    backupImported: 'セーブデータを読み込みました！',
    backupInvalid: 'セーブデータの形式が正しくありません。',
  },
  scenarios: {
    selectHeading: 'クトゥルフ神話シナリオを選択',
    clearedRoutes: 'クリア済みエンディングルート',
    elder_spire: {
      title: 'インスマスと深淵の尖塔',
      summary: '『インスマスの影』『クトゥルフの呼び声』を巡る基本 15F シナリオ。',
    },
    mountains_of_madness: {
      title: '狂気の山脈にて',
      summary: '南極の吹雪と旧きものの氷結都市を踏み破り、原生ショゴス王に挑む。',
    },
    dunwich_horror: {
      title: 'ダニッチの怪',
      summary: '霧深いダニッチ村からセンチネル・ヒルへ。見えざる落とし子を追え。',
    },
    haunter_of_the_dark: {
      title: '闇をさまようもの',
      summary: 'フェデラル・ヒルの廃教会で輝くトラペゾヘドロンと闇の化身に対峙する。',
    },
    dream_quest_kadath: {
      title: '未知なるカダスを夢に求めて',
      summary: 'ドリームランドと星海を旅し、縞瑪瑙の城で這いよる混沌へ挑む。',
    },
  },
  scenarioEndings: {
    mountains_of_madness: {
      lucid_dawn: {
        title: '極光の帰還便',
        epilogue:
          '残存SAN {sanity}。{name} はショゴス王を氷底へ封じ、レイク隊の記録を胸に南極の猛吹雪を抜け出した。観測機から見下ろした狂気の山脈は、二度と人が近づいてはならぬ白き沈黙へと戻った。',
      },
      frayed_whisper: {
        title: '白雪に響くテケリ・リ',
        epilogue:
          '残存SAN {sanity}。{name} は氷結都市から生還し、学会へ南極再調査の中止を訴え続けた。だが吹雪の夜になると、窓の外で五芒星を刻む風音に混じり、微かな「テケリ・リ」が聞こえる気がしてならない。',
      },
      madness_ascension: {
        title: '星型都市の新たな主',
        epilogue:
          '残存SAN {sanity}。凍土の理を超えた {name} は、古のものたちが遺した壁画の最後の章を自らの手で書き換えた。南極の地下氷河で、新たな観測者が万眼の群れを静かに統べている。',
      },
    },
    dunwich_horror: {
      lucid_dawn: {
        title: '霧晴れるダニッチの丘',
        epilogue:
          '残存SAN {sanity}。{name} はアーミテイジ博士の秘粉と術式で見えざる怪物を霧散させ、センチネル・ヒルの門を完全に閉ざした。夜明けのダニッチ村には、ようやく穏やかな鳥の声が戻った。',
      },
      frayed_whisper: {
        title: 'センチネル・ヒルの残響',
        epilogue:
          '残存SAN {sanity}。{name} はダニッチの怪を退け、ウェイトリー家の禁書をミスカトニック大学へ持ち帰った。しかし雷鳴の響く夜には、丘の石環の向こうから「父よ」と呼ぶ低い声がまだ耳奥に残る。',
      },
      madness_ascension: {
        title: '門を開く鍵の継承者',
        epilogue:
          '残存SAN {sanity}。理性の境界を踏み越えた {name} は、崩れゆく落とし子の残滓からヨグ＝ソトースへ通じる扉の法則を悟った。センチネル・ヒルの空は閉じたが、その瞳には次元の裂け目が映り続けている。',
      },
    },
    haunter_of_the_dark: {
      lucid_dawn: {
        title: 'フェデラル・ヒルの黎明',
        epilogue:
          '残存SAN {sanity}。{name} は闇をさまようものを退け、輝くトラペゾヘドロンを鉛の箱へ封じてナラガンセット湾の深みへ沈めた。プロヴィデンスの街灯が再び灯り、長い停電の夜は終わりを告げた。',
      },
      frayed_whisper: {
        title: '消えぬ三葉の残光',
        epilogue:
          '残存SAN {sanity}。{name} は廃教会から生還し、ロバート・ブレイクのスケッチブックを閉じた。それでも部屋が暗くなるたび、紅い三葉の瞳が闇の隅で瞬いているような錯覚から逃れられない。',
      },
      madness_ascension: {
        title: '輝く多面体の使徒',
        epilogue:
          '残存SAN {sanity}。闇を恐れなくなった {name} は、トラペゾヘドロンの深淵に映る星々の声をすべて受け入れた。鐘楼の尖塔に翼ある影が舞う夜、新たな使徒がプロヴィデンスを見下ろしている。',
      },
    },
    dream_quest_kadath: {
      lucid_dawn: {
        title: '夕陽の都への帰還',
        epilogue:
          '残存SAN {sanity}。{name} は這いよる混沌の幻惑を退け、ウルタールの猫たちに見送られながら目覚めの階段を昇り切った。探し求めていた夕陽の都は、自らの記憶と日常の輝きの中にあったのだ。',
      },
      frayed_whisper: {
        title: '星海を渡る夢見人',
        epilogue:
          '残存SAN {sanity}。{name} は縞瑪瑙の城から無事に戻り、再び現世の朝を迎えた。だが眠りに落ちるたび、セレファイスの薔薇色の雲と黒船の帆影が、遠いカダスの頂へと心を誘い続けている。',
      },
      madness_ascension: {
        title: 'カダス玉座の夢想王',
        epilogue:
          '残存SAN {sanity}。ニャルラトホテプの笑みすら呑み込んだ {name} は、現世へ戻ることなく縞瑪瑙の玉座へ腰を下ろした。星雲が流れるドリームランドの果てで、新たな夢想王の物語が始まる。',
      },
    },
  },
  grandIntro: {
    dialogLabel: 'グランドオープニング：ミスカトニック書庫の招集状',
    kicker: 'GRAND PROLOGUE · ミスカトニック大学 特別書庫',
    title: 'ミスカトニック大学 緊急招集状',
    location: 'アーカム · ミスカトニック大学 特別書庫（嵐の夜）',
    p1: '激しい雨がアーカムの窓を叩く夜、ミスカトニック大学の特別書庫に五通の急報が同時に届いた――インスマス沖に浮上した黒曜石の尖塔、南極の五芒星廃墟、ダニッチの雷鳴、フェデラル・ヒルの停電、そして夢幻境カダスからの呼び声。',
    p2: '暖炉の火と緑のランプに照らされた樫の机の上には、封印を解かれた『ルーンカード』の束と、歴代探索者の名を刻んだ古びた名簿が開かれている。いずれの事件へ踏み出すにせよ、まずはあなた自身の名を名簿へ記さねばならない。',
    ledgerHeading: 'ミスカトニック探索者名簿への署名',
    ledgerBody: 'これから深淵へ挑む探索者として、あなたの名前を名簿へ記入してください（タイトル画面やマイページからいつでも変更できます）。',
    ledgerInputLabel: '探索者名簿への署名欄',
    ledgerPlaceholder: '探索者の名前を記入（例：アーサー）',
    ledgerNote: '※ 空欄のまま署名すると「名もなき探索者」として拠点へ進みます',
    signBtn: '名簿に署名して拠点へ',
    replayBtn: 'グランドプロローグを再再生',
    replayShortBtn: 'プロローグ',
  },
  cinema: {
    dialogLabel: 'シネマティックシーン',
    openingKicker: 'PROLOGUE · シナリオ導入',
    skip: 'スキップ',
    next: '次へ',
    begin: '探索を開始する',
    replayEnding: 'エンディング演出を再生',
    interludeStage1Kicker: 'INTERLUDE I · 第二階層への道標',
    interludeStage2Kicker: 'INTERLUDE II · 最深部への道標',
    interludeEffectWard: 'HP +{hp} / SAN +{san} 回復',
    interludeEffectInsight: '次戦の覚醒ゲージ +{awakening}%',
    openings: {
      elder_spire: {
        location: 'インスマス港 · 霧の桟橋と黒曜石の尖塔',
        p1: '灯台の光が濃い潮霧を切り裂いた瞬間、海底に沈んでいたはずの黒曜石の尖塔が沖合に姿を現した。',
        p2: '港町の静寂を破る低い詠唱が響く。ルーンカードを懐に収め、あなたは湿った石段の入口へと足を踏み出した。',
      },
      mountains_of_madness: {
        location: '南極ベースキャンプ · 狂気の山脈の麓',
        p1: '猛吹雪の向こう、人類史より遥かに古い漆黒の山脈と五芒星の廃墟が氷原を見下ろしている。',
        p2: '先行したレイク隊との無線は途絶えた。防風テントの灯りを背に、あなたは凍てつく氷結都市への調査行を開始した。',
      },
      dunwich_horror: {
        location: 'マサチューセッツ州 · 霧深いダニッチ村',
        p1: 'ミスカトニック大学からの急報を受け、霧に閉ざされたダニッチの丘陵へ到着した。雷鳴の奥で何か巨大なものが蠢いている。',
        p2: '朽ちたウェイトリー家の屋敷、そして巨石の環が立つセンチネル・ヒル――見えざる災厄の正体を追う夜が始まる。',
      },
      haunter_of_the_dark: {
        location: 'プロヴィデンス · フェデラル・ヒル廃教会',
        p1: '嵐がプロヴィデンスの街灯を奪った夜、フェデラル・ヒルの黒き尖塔の鐘楼に紅い閃光が走った。',
        p2: '星の智慧派が遺した「輝くトラペゾヘドロン」と三葉の瞳。光が尽きる前に闇の化身を封じなければならない。',
      },
      dream_quest_kadath: {
        location: 'ドリームランド · ウルタールの岸辺と星海',
        p1: '夕陽の都を夢見たあなたは、深き眠りの階段を降り、星明かりが波打つウルタールの港へと降り立った。',
        p2: '薔薇色の雲の彼方にそびえる縞瑪瑙の城――未知なるカダスの頂を目指し、夢見人の旅が今幕を開ける。',
      },
    },
    interludes: {
      elder_spire: {
        after_stage1: {
          speaker: '港の老人 ザドック・アレン',
          location: 'インスマス地下道 · 禁書庫への石段',
          p1: '「おい、よそ者！ ダゴンの使徒を退けたか……だが上の書庫はもっと厄介だ。マーシュの連中が集めた古書が、勝手に囁きかけてくるぞ。」',
          p2: '「わしの懐にある護符の酒で息を整えるか、それとも旧支配者の弱点についてわしの知る話を聞いていくか、選びな！」',
          choices: {
            aid_ward: 'ザドックの護符と薬酒を受け取る',
            aid_insight: '尖塔の古い言い伝えを聞き出す',
          },
        },
        after_stage2: {
          speaker: 'ミスカトニック大学 調査員',
          location: '禁書庫の奥 · ルルイエ回廊の入口',
          p1: '「先遣隊の生き残りは私だけです……この先の螺旋階段は幾何学が狂っています。頂上では深海の化身が目覚めかけている。」',
          p2: '「残った救急箱と鎮静剤を託します。あるいは、解読し終えたルルイエの星図を共有しましょう。どうか生きて戻ってください。」',
          choices: {
            aid_ward: '救急箱と鎮静剤を受け取る',
            aid_insight: '解読済みのルルイエ星図を受け取る',
          },
        },
      },
      mountains_of_madness: {
        after_stage1: {
          speaker: 'ミスカトニック探検隊 ダイアー教授',
          location: '狂気の山脈 · 五芒星都市の外壁',
          p1: '「無事だったか！ レイク隊の野営地は惨憺たる有様だったが、古のものたちの壁画からこの氷結都市の全体像が掴めた。」',
          p2: '「この先は極地のミ＝ゴ群が飛び交っている。防寒薬で体勢を整えるか、壁画の弱点記録に目を通していくか選んでくれ。」',
          choices: {
            aid_ward: 'ダイアー教授の防寒薬と鎮静剤を使う',
            aid_insight: '古のものの壁画記録を確認する',
          },
        },
        after_stage2: {
          speaker: '探検隊助手 ダンフォース',
          location: '氷結都市の地下氷穴 · 下降口',
          p1: '「聞きましたか……地下から響く『テケリ・リ』の声を！ 古のものたちさえ恐れた原生ショゴス王が、氷底の奥で目を覚ましています。」',
          p2: '「僕が持ち帰った非常用アンプルを使うか、飛行中に見えた地下通路の地図を頭に叩き込んでから降りてください……！」',
          choices: {
            aid_ward: '非常用アンプルで傷と心を落ち着ける',
            aid_insight: '地下氷河の地形図を共有してもらう',
          },
        },
      },
      dunwich_horror: {
        after_stage1: {
          speaker: 'ミスカトニック大学 アーミテイジ博士',
          location: 'ダニッチ村外れ · ウェイトリー屋敷への岐路',
          p1: '「ウィルバーを止めてくれたか。だが暗号日記の解読で恐ろしい事実が判明した――屋敷の奥に、彼よりも遥かに巨大な『双子』が隠されている。」',
          p2: '「私が調合した鎮静薬で消耗を癒やすか、対抗術式の詠唱手順を今のうちに頭へ刻み込んでおきたまえ。」',
          choices: {
            aid_ward: '博士の鎮静薬と包帯を受け取る',
            aid_insight: 'ネクロノミコン対抗術式の要点を得る',
          },
        },
        after_stage2: {
          speaker: 'ミスカトニック大学 ライス教授',
          location: 'センチネル・ヒルの麓 · 巨石の参道',
          p1: '「丘の頂上で大気が歪んでいる！ 見えざるダニッチの怪が、石環の祭壇からヨグ＝ソトースの門を開こうとしているんだ。」',
          p2: '「最後の決戦だ。救急鞄で息を整えるか、散布機に合わせた必殺の照準手順を確認してから登ろう！」',
          choices: {
            aid_ward: '救急鞄で体と正気を整える',
            aid_insight: '散布機と術式の連携手順を確認する',
          },
        },
      },
      haunter_of_the_dark: {
        after_stage1: {
          speaker: 'ロバート・ブレイクの残像',
          location: '廃教会の中層 · 鐘楼の螺旋階段',
          p1: '「……君も、あの尖塔に呼ばれたのか。僕のスケッチブックを見てくれ。鐘楼の上階は光が消えた瞬間に闇の翼が襲ってくる。」',
          p2: '「残していった常夜灯の温もりで正気を保つか、僕の描き残した星の智慧派の配置図を頼りに上を目指すといい。」',
          choices: {
            aid_ward: '常夜灯の光で傷と恐怖を鎮める',
            aid_insight: 'ブレイクのスケッチブックから洞察を得る',
          },
        },
        after_stage2: {
          speaker: '教区司祭 アンブローズ神父',
          location: '鐘楼の最上階手前 · 無光聖堂の扉前',
          p1: '「神よ……街の灯りがすべて消えてしまいました。この扉の奥に、紅い三葉の瞳を持つ『闇をさまようもの』が潜んでいます。」',
          p2: '「せめてもの祈りと祝福を授けましょう。あるいは、かつて教会が封じた聖油の扱いをお伝えします。どうか闇を退けてください。」',
          choices: {
            aid_ward: 'アンブローズ神父の祝福と手当てを受ける',
            aid_insight: '闇を払う聖油の術理を授かる',
          },
        },
      },
      dream_quest_kadath: {
        after_stage1: {
          speaker: 'ウルタールの黒猫長老',
          location: 'ウルタールの星見港 · 黒船の桟橋',
          p1: '「見事だ、夢見人よ。魅惑の森のズーグ共を退けた礼に、月の黒船が停泊する桟橋まで案内してやろう。」',
          p2: '「星海を渡る前にウルタールの暖かい茶と毛並みで癒やされるか、月獣どもの弱点を我ら猫族の記憶から授かるか選ぶがいい。」',
          choices: {
            aid_ward: 'ウルタールの茶と猫たちの癒やしを受ける',
            aid_insight: '猫族が知る月獣の弱点を教わる',
          },
        },
        after_stage2: {
          speaker: '夢見人 ランドルフ・カーター',
          location: '未知なるカダス · 縞瑪瑙の城門前',
          p1: '「ついにカダスの凍れる頂まで辿り着いたね。だが気をつけてほしい――玉座に座るのは地球の神々ではなく、千の貌を持つ這いよる混沌だ。」',
          p2: '「銀の鍵の輝きで心身を癒やしていくか、幻惑を見破るための夢見人の呼吸法を共有しよう。夕陽の都はきっと取り戻せる。」',
          choices: {
            aid_ward: '銀の鍵の輝きで体と正気を整える',
            aid_insight: 'カーターから幻惑を見破る秘訣を学ぶ',
          },
        },
      },
    },
  },
  campScenes: {
    innsmouth_chapel: {
      location: '崩れた礼拝堂の片隅',
      story:
        '潮風が吹き抜ける古い礼拝堂に、まだ温もりの残るランタンが吊るされていた。追手の気配が遠のいたわずかな合間に、次の行動を選ぼう。',
      restStory: '湿った長椅子に身を預け、包帯を巻き直して呼吸を整える。',
      forgeStory: '祭壇の蝋燭にかざし、ルーンカードの印章を深く刻み直す。',
      eventTitle: '濡れた祭壇を調べる',
      eventDesc: '礼拝堂の奥に潜むインスマスの神話イベントへ進む',
    },
    archive_study: {
      location: '禁書庫の隠し書斎',
      story:
        '崩壊を免れた閲覧室の奥に、ミスカトニック大学の探索隊が残した野営跡を見つけた。机には鎮静剤とルーン彫りの道具が置かれている。',
      restStory: '書斎の扉に閂を掛け、温かい珈琲と仮眠で正気を取り戻す。',
      forgeStory: '古文書の注釈を照らし合わせ、手持ちのルーンを上位術式へ昇華する。',
      eventTitle: '禁書の断片を調べる',
      eventDesc: '古文書庫の異変へ踏み込む',
    },
    rlyeh_alcove: {
      location: 'ルルイエ回廊の静寂',
      story:
        '非ユークリッドの石柱が囲む窪みだけは、不思議と星辰の唸りが届かない。頂上の決戦を前に、最後の支度を整える刻だ。',
      restStory: '静寂の結界に座し、傷と揺らぐ精神を必死に繋ぎ止める。',
      forgeStory: '石壁の星図から魔力を吸い上げ、切り札のルーンを研ぎ澄ます。',
      eventTitle: '星辰の異変を調べる',
      eventDesc: 'ルルイエ深淵の啓示に耳を傾ける',
    },
    antarctic_tent: {
      location: '南極ベースキャンプの防風テント',
      story:
        '猛吹雪が帆布を叩く中、灯油ストーブのオレンジ色の炎がわずかな温もりを灯している。凍えた指を温めながら体勢を整えよう。',
      restStory: '熱いスープと防寒毛布で凍傷と疲労を癒やし、理性を保ち直す。',
      forgeStory: '発掘した星型鉱石を削り、ルーンカードの魔力を補強する。',
      eventTitle: '古代壁画の石室を調べる',
      eventDesc: '旧きものの壁画イベントへ進む',
    },
    mural_chamber: {
      location: '氷結都市の壁画回廊',
      story:
        '風雪が途絶えた五芒星回廊の奥で、青白い燐光を放つ石卓を見つけた。ここなら束の間の休息か、ルーンの解読ができそうだ。',
      restStory: '氷壁の陰に身を寄せ、深呼吸して凍てつく幻覚を振り払う。',
      forgeStory: '壁画の幾何学紋様を写し取り、手持ちのルーンを強化する。',
      eventTitle: '壁画の奥を調べる',
      eventDesc: '古代都市の深部イベントへ進む',
    },
    glacial_fissure: {
      location: '地下氷河の裂け目',
      story:
        '「テケリ・リ」の残響が遠ざかった静かな氷穴。最深部のショゴス王と対峙する前に、最後の一手を決めよう。',
      restStory: '携帯食と鎮静剤を口にし、震える手と精神を立て直す。',
      forgeStory: '氷結結晶のエネルギーを注ぎ込み、切り札を極限まで鍛える。',
      eventTitle: '氷穴の奥を調べる',
      eventDesc: '地下深淵の異変へ踏み込む',
    },
    armitage_camp: {
      location: 'アーミテイジ博士の野営書斎',
      story:
        'ダニッチ村外れの小屋に、ミスカトニック大学のアーミテイジ博士が残した調査機材と秘薬が置かれている。霧が晴れる前に備えよう。',
      restStory: '博士の鎮静薬を服用し、傷の手当てと休息を取る。',
      forgeStory: 'ネクロノミコンの対抗術式をルーンカードへ書き加える。',
      eventTitle: 'ウェイトリーの日記を調べる',
      eventDesc: 'ダニッチの神話イベントへ進む',
    },
    whateley_attic: {
      location: 'ウェイトリー家の屋根裏部屋',
      story:
        '崩れた梁の隙間に、旧き印で守られた小部屋が残っていた。階下から響く不気味な足音が遠のく間に支度を整えよう。',
      restStory: '結界の内で息を整え、体と心の摩耗を癒やす。',
      forgeStory: '古びた儀式具を使い、手持ちのルーンを強化する。',
      eventTitle: '屋根裏の禁書を調べる',
      eventDesc: '禁断の古文書イベントへ進む',
    },
    sentinel_stones: {
      location: 'センチネル・ヒルの巨石の陰',
      story:
        '雷雲が渦巻く丘の中腹、古の石環が不思議と風雨を遮っている。頂上で待つ見えざる怪物との決戦へ備える刻だ。',
      restStory: '石環の加護を借りて傷を癒やし、正気を固める。',
      forgeStory: '稲妻の帯びた空気をルーンへ封じ込め、切り札を研ぎ澄ます。',
      eventTitle: '巨石祭壇の異常を調べる',
      eventDesc: '丘の異変へ踏み込む',
    },
    church_vestry: {
      location: '廃教会の聖具室',
      story:
        '星の智慧派が去った聖具室に、まだ電池の残る懐中電灯とロバート・ブレイクの手記が残されていた。光が絶える前に備えよう。',
      restStory: '懐中電灯の輪の中で呼吸を整え、傷と恐怖を鎮める。',
      forgeStory: '聖具室の蝋燭と印章を使い、手持ちのルーンを強化する。',
      eventTitle: 'トラペゾヘドロンの小箱を調べる',
      eventDesc: '廃教会の神話イベントへ進む',
    },
    belfry_ledge: {
      location: '鐘楼の石棚',
      story:
        '稲妻が雲を裂くたび、プロヴィデンスの夜景が一瞬だけ浮かび上がる。闇の羽音が遠のいた隙に体勢を立て直そう。',
      restStory: '石壁の陰で光を掲げ、心身を落ち着かせる。',
      forgeStory: '鐘楼の刻文をなぞり、ルーンの威力を引き上げる。',
      eventTitle: '鐘楼の禁書を調べる',
      eventDesc: '星の智慧派の記録へ踏み込む',
    },
    shadow_nave: {
      location: '無光聖堂の灯り溜まり',
      story:
        '最後の非常灯が照らすわずかな安全圏。その先の闇には三葉の瞳がこちらを見据えている。',
      restStory: '光の縁で傷を処置し、理性の防壁を固め直す。',
      forgeStory: '残された灯りの魔力をルーンへ注ぎ、決戦の切り札を鍛える。',
      eventTitle: '聖堂奥の星図を調べる',
      eventDesc: '闇の聖域の異変へ踏み込む',
    },
    ulthar_hearth: {
      location: 'ウルタールの暖炉宿',
      story:
        '猫たちが穏やかに丸まるウルタールの宿で、香ばしい茶と星明かりが旅の疲れを包んでくれる。夢の旅路を整えよう。',
      restStory: '暖炉の前で眠り、肉体と正気を深く癒やす。',
      forgeStory: '夢見人の銀ペンでルーンの紋様を鮮やかに描き直す。',
      eventTitle: 'ウルタールの猫と語らう',
      eventDesc: 'ドリームランドの神話イベントへ進む',
    },
    dream_harbor: {
      location: 'セレファイスの星明かり桟橋',
      story:
        '薔薇色の雲が漂う港の桟橋。月の黒船が出帆する前に、船倉で最後の準備を整えよう。',
      restStory: '穏やかな潮風と星明かりに身を委ね、心身を回復する。',
      forgeStory: '異界の職人に頼み、手持ちのルーンを上位術式へ鍛える。',
      eventTitle: '船倉の古文書を調べる',
      eventDesc: '星海の異変へ踏み込む',
    },
    kadath_terrace: {
      location: '縞瑪瑙の城・星見回廊',
      story:
        '未知なるカダスの頂、星雲が足元を流れる静かな回廊。玉座で微笑む這いよる混沌と向き合う前の最後の休息だ。',
      restStory: '夕陽の都の記憶を胸に、傷と正気を極限まで整える。',
      forgeStory: '星屑の輝きを宿らせ、切り札のルーンを完成させる。',
      eventTitle: '星見台で星辰を仰ぐ',
      eventDesc: 'カダス頂上の啓示に耳を傾ける',
    },
  },
};
