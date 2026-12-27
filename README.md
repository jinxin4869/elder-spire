# ELDER SPIRE

> A **2D pixel-art Cthulhu Mythos turn-based roguelike deck-builder** built with **pure JavaScript (ES2022) + React 19 + Vite 6 + GSAP** — zero external image or audio assets.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=fff)](https://elder-spire.vercel.app)
[![CI](https://github.com/jinxin4869/elder-spire/actions/workflows/ci.yml/badge.svg)](https://github.com/jinxin4869/elder-spire/actions/workflows/ci.yml)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-f7df1e?logo=javascript&logoColor=000)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=000)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=fff)
![GSAP](https://img.shields.io/badge/GSAP-3-88ce02?logo=greensock&logoColor=000)
![Vitest](https://img.shields.io/badge/Tests-40_files_%2F_131_passed-6e9f18?logo=vitest&logoColor=fff)

**Play Now:** [https://elder-spire.vercel.app](https://elder-spire.vercel.app)

---

## Screenshots / プレイ画面

### Battle Arena — 1-Screen Tactical HUD, Damage Forecast & 8×8 Pixel UI
![Battle Screen](docs/screenshots/battle.png)

### Investigator Selection — 16×16 Motion Avatars, Class Ranks & 5 Color Palettes
![Title Screen](docs/screenshots/title.png)

### 5 Playable Lovecraft Mythos Scenarios (15 Unique 20×20 Bosses)
![Mythos Scenarios](docs/screenshots/scenarios.png)

### My Page — Class Ranks, Loadouts & 15-Ending Gallery
![My Page](docs/screenshots/mypage.png)

### Rune Card Compendium — 37 Cards, Keyword Highlighting & Rarity Frames
![Card Compendium](docs/screenshots/compendium.png)

---

## Overview / 概要

**ELDER SPIRE** は、H.P. ラヴクラフトのクトゥルフ神話作品を題材にした 2D ドット絵のターン制デッキ構築ローグライクゲームです。
外部の画像ファイル・音声ファイルを一切使わず、**16×16 マルチフレーム主人公・全 15 体の固有 20×20 ボス・10 体の固有 16×16 シナリオ NPC・純 JS ピクセル場所イラスト（全 5 シナリオ×4 ライティング）・28 種の 8×8 ピクセル SVG アイコン・Canvas パーティクル＆稲妻演出・GSAP タイムライン演出・Web Audio API 8-bit BGM＆効果音・決定論的戦闘エンジン**をすべて純粋な JavaScript で実装しています。

### 5 Playable Cthulhu Mythos Scenarios / 5 つのクトゥルフ神話シナリオ（ボス重複ゼロ）

各シナリオは専用の 3 階層（15F）・天候パーティクル（霧 / 吹雪 / 嵐 / 闇 / 星屑）・**重複なしの固有 20×20 ボス 3 体（計 15 体）**・神話ストーリーイベント・章別ストーリーキャンプ・固有 A/B/C エピローグ（計 15 種）を備えています。

| シナリオ | 背景演出 | 5F ボス | 10F ボス | 15F 最終ボス |
|---|---|---|---|---|
| **インスマスと深淵の尖塔** | 霧・胞子 | ダゴンの使徒 | 無形の落とし子 | 旧支配者の影 |
| **狂気の山脈にて** | 南極の吹雪 (`blizzard`) | 覚醒した古のもの | 極地のミ＝ゴ群隊長 | 凍土の原生ショゴス王 |
| **ダニッチの怪** | 雷雨の嵐 (`storm`) | 異形のウィルバー | 老魔術師ウェイトリー | 見えざるダニッチの怪 |
| **闇をさまようもの** | 無光の闇 (`void`) | 星の智慧派の高司祭 | 鐘楼の影翼獣 | 闇をさまようもの |
| **未知なるカダスを夢に求めて** | 星屑 (`starlight`) | 魅惑の森のズーグ長老 | 月の黒船の月獣船長 | 這いよる混沌ニャルラトホテプ |

### Key Features / 主な機能
- **3 Playable Investigator Classes + My Page & Abyss Depth（クラス育成・マイページ・深淵深度）**
  - **Warrior（戦士）** / **Occultist（魔導士）** / **Warden（ガーディアン）** の 3 クラス（マルチフレームドット絵＆5 色カラーカスタマイズ）
  - 探索でクラス XP・Rank 1〜5 が成長し、マイページから **初期カード換装**・**初期レリック持ち込み**・**全 15 種のシナリオ別エンディング図鑑**・**デフォルト名** を管理可能
  - 初制覇後に解放されるエンドコンテンツ高難易度 **「深淵深度 Lv0〜Lv5（アセンション）」**（敵 HP・筋力・被弾 SAN 減少増／最大クラス XP +100%、デイリー・アビスは公平性のため Lv0 固定）
- **Tactical Battle UX & Locked Spotlight Tutorial（戦略バトル UX ＆ 6 ステップチュートリアル）**
  - 『Slay the Spire』×『Balatro』着想の **6 ステップ・スポットライト完全ロック型チュートリアル**（完了またはスキップまで他操作を遮断）＋ヘッダー常設 4 タブ遊び方ガイド
  - 敵の攻撃予告と現在シールドを照合する **リアルタイム被ダメージ貫通予測（`完封!` / `貫通 -X HP` / `致死`）**
  - レリック・初期換装カード・戦闘中状態異常（筋力・弱体・毒・結界維持）の **即時ホバーツールチップ**
  - 残エナジー時の **ターン終了 2 段階誤操作ガード**、折りたたみ式 **直近戦闘ログ**、山札/捨て札/廃棄確認モーダル、デッキ上限 18 枚＆入替 UI
- **Camp Rune Fusion & Scenario-Specific Mythos Relics（ルーン融合＆シナリオ固有レリック全 9 種）**
  - キャンプの通常行動（休息 / 強化 / イベント）を消費しない別枠として、重複カード 2 枚を 1 枚の `★` カードへ合成する **「ルーン融合」**（コスト `-1`、0 コスト／ドロー・エナジー系は無限ループ防止のためシールド `+4` 付与、Before/After 比較付き）
  - 共通レリック 5 種＋原作シナリオ固有レリック 4 種（**全 9 種**。各シナリオの中ボス撃破時に固有レリックを優先ドロップ）
- **Cinematic Location Scenes & Inter-Stage Scenario NPCs（シネマティック場所演出＆NPC 会話シーン）**
  - 上下レターボックス＋240×112 純 JS Canvas ピクセル風景＋GSAP フェード字幕による **全 5 シナリオ専用オープニング＆エンディング演出**（マイページのエンディング図鑑から解放済みシーンをいつでもリプレイ可能）
  - ステージ間（5F→6F・10F→11F）に **全 5 シナリオ×2 名（計 10 名）の固有 16×16 NPC 会話シーン**（ザドック・アレン／ダイアー教授／アーミテイジ博士／ロバート・ブレイクの残像／ウルタールの黒猫長老／ランドルフ・カーター等）を挿入（支援選択肢＆1 クリック SKIP 対応）
- **GSAP + Canvas Cinematics & Pure-JS 8-bit Audio（演出＆純粋 JS サウンド）**
  - GSAP 4 段階タイムライン＋HTML5 Canvas（触手・収束パーティクル・稲妻・衝撃波）＋ Web Audio 雷鳴/咆哮 SE によるボス登場演出＆スローモーション崩壊フィニッシュ
  - 外部音声ファイル不要の **Web Audio API 8-bit ループ BGM（タイトル・通常戦・ボス戦の 3 曲自動切替）**＋ヘッダーの **BGM / SE 個別ミュート**
- **SAN Branches, 12 Titles & Bilingual UI（SAN 値分岐・全 12 称号・日英対応）**
  - 禁断 SAN 消費カード 3 種＆SAN 分岐ガイドモーダル、全 37 枚カード図鑑（`+` 強化プレビュー付き）、全 12 種の称号・実績、戦績＆ダメージソース分析、途中セーブ再開、**デイリー・アビス**

---

## Architecture & Engineering Highlights / 設計構成・技術ポイント

```text
src/
├── audio/            # Pure JS Web Audio API 8-bit BGM sequencer (3 tracks) & SFX synthesizer
├── components/       # Presentational React UI (BattleScreen, TutorialOverlay, HoverTooltip, MyPageModal, BossIntroCanvas, etc.)
├── data/             # Immutable game data (classes, 37 cards, 5 scenarios, 15 unique bosses, relics, events, 12 titles, 8x8 SVG icons)
│   └── sprites/      # Category-split pixel matrices (heroes 16x16, enemies 12x12, 15 bosses 20x20, 10 NPCs 16x16, props)
├── engine/           # Pure JS core (combat, battleUx, ascension, sanity, relics, deck, run, ending, progression, tutorial, stats, rng)
├── hooks/            # Stateful orchestration hooks (useGameRun, useBattleCinematics, useModals)
├── i18n/             # Full JP / EN localization dictionaries with automated coverage tests
└── styles/           # Design tokens + modular role-based stylesheets (tokens, base, title, battle, cinematics, modals)
tests/                # 40 Vitest suites / 131 tests (pure engine unit tests + Testing Library UI integration tests)
```

---

## Getting Started / ローカル起動

```bash
npm install
npm run dev
```

### Scripts
- `npm run dev` — Start local Vite dev server
- `npm test` — Run all 40 Vitest suites (131 tests)
- `npm run lint` — Run ESLint checks (0 errors / 0 warnings)
- `npm run build` — Create production bundle in `dist/`

---

## Completed Milestones / 実装済みマイルストーン

- [x] **MVP & Wave 1–4**: 3 クラス・15F 戦闘・デッキ構築・必殺ゲージ・16×16 アニメアバター・5 色パレット・VFX・ボス登場＆スローモーション・ミニマップ・セーブ再開・戦績分析・デイリー・図鑑・称号・SAN＆レリック
- [x] **Phase A–C**: カスタムフック＆CSS モジュール分離、28 種の 8×8 ピクセル SVG アイコン、1 画面統合 HUD、カード装飾、山札確認モーダル、クラスコンボカード 6 枚、章手記＆SAN 分岐エンディング
- [x] **Phase D–E**: キャンプ全デッキ表示＆Before/After 比較、デッキ上限 18 枚＆入替 UI、禁断 SAN カード＆分岐ガイド、GSAP＋Canvas ボス登場演出、マイページ＆クラス育成 Rank 1–5、物語統合キャンプ、原作シナリオ 4 本（全 5 シナリオ）
- [x] **Phase F (UX Polish, 15 Unique Bosses, Ascension & 8-bit BGM)**: 6 ステップ・スポットライト完全ロックチュートリアル、レリック＆状態異常即時ホバーツールチップ、全 5 シナリオ別 A/B/C エンディング（全 15 種）、被ダメージ貫通予測＆誤操作ガード＆戦闘ログ、全 5 シナリオ 5F/10F 中ボス 8 体追加（全 15 体重複ゼロ）＆計 12 称号、高難易度「深淵深度 Lv0〜Lv5」、Web Audio 8-bit ループ BGM＆BGM/SE 個別ミュート
- [x] **Phase G (Relics, Rune Fusion & Cinematic Storytelling)**: シナリオ固有レリック 4 種（全 9 種）＆優先ドロップ、キャンプ別枠「ルーン融合（`★` コスト `-1`／無限ループ防止）」、全 5 シナリオ専用ピクセル場所イラスト付きシネマティック OP＆ED 演出＋リプレイ、ステージ間（5F→6F / 10F→11F）のシナリオ NPC 10 名の会話シーン＆支援選択肢
