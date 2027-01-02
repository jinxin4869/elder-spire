# ELDER SPIRE

> A **2D pixel-art Cthulhu Mythos turn-based roguelike deck-builder** built with **pure JavaScript (ES2022) + React 19 + Vite 6 + GSAP + Tone.js**, featuring **13 high-detail dark-fantasy motion-comic WebP illustrations**, **14-track 5-scenario SAN-reactive gothic BGM**, Playwright E2E CI, mobile portrait UX, and zero external audio files.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=fff)](https://elder-spire.vercel.app)
[![CI](https://github.com/jinxin4869/elder-spire/actions/workflows/ci.yml/badge.svg)](https://github.com/jinxin4869/elder-spire/actions/workflows/ci.yml)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-f7df1e?logo=javascript&logoColor=000)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=000)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=fff)
![GSAP](https://img.shields.io/badge/GSAP-3-88ce02?logo=greensock&logoColor=000)
![Tone.js](https://img.shields.io/badge/Tone.js-15-ff4f8b?logoColor=fff)
![Vitest](https://img.shields.io/badge/Tests-48_files_%2F_164_passed-6e9f18?logo=vitest&logoColor=fff)
![Playwright](https://img.shields.io/badge/E2E-Playwright_Desktop_%2B_Mobile-2ead33?logo=playwright&logoColor=fff)

**Play Now:** [https://elder-spire.vercel.app](https://elder-spire.vercel.app)

## Documentation / 設計・仕様ドキュメント

| ドキュメント | 内容 |
|---|---|
| [PRODUCT.md](PRODUCT.md) | プロダクト仕様・コアゲームループ・全 5 シナリオ／5 クラス／SAN／深淵深度／音響・UX 要件 |
| [DESIGN.md](DESIGN.md) | アーキテクチャ設計・責務分離・決定論的純粋エンジン・永続化スキーマ・Tone.js 14 曲音響・3 層テスト戦略 |
| [CHANGELOG.md](CHANGELOG.md) | `v0.1.0`（MVP）〜`v1.0.0` までのリリース変更履歴 |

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

### Rune Card Compendium — 55 Cards, Keyword Highlighting & Rarity Frames
![Card Compendium](docs/screenshots/compendium.png)

---

## Overview / 概要

**ELDER SPIRE** は、H.P. ラヴクラフトのクトゥルフ神話作品を題材にした 2D ドット絵のターン制デッキ構築ローグライクゲームです。
**16×16 マルチフレーム主人公 5 クラス・全 15 体の固有 20×20 ボス・10 体の固有 16×16 シナリオ NPC・28 種の 8×8 ピクセル SVG アイコン・GSAP＋高精細イラストによるモーションコミック OP/ED 演出（最適化 WebP 13 枚＋前面透過 Canvas パーティクル）・Tone.js 6 曲ゴシックシンセ BGM（SAN 値連動オーディオ変調付き）＆ Web Audio 効果音・決定論的戦闘エンジン**を純粋な JavaScript で構築しています。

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
- **5 Playable Investigator Classes + My Page & Abyss Depth（5 クラス・マイページ・深淵深度＆真実アーカイブ）**
  - **Warrior（戦士）** / **Occultist（魔導士）** / **Warden（ガーディアン）** / **Heretic Priest（異端の司祭：SAN 消費＆狂気特化）** / **Detective（私立探偵：ドロー＆弱体コンボ特化）** の **5 クラス**（16×16 マルチフレームドット絵＆5 色カラーカスタマイズ）
  - 探索でクラス XP・Rank 1〜5 が成長し、マイページから **初期カード換装**・**初期レリック持ち込み**・**全 15 種のシナリオ別エンディング図鑑**・**シナリオ別「深淵の真実アーカイブ」（全 5 シナリオ×5 深度＝計 25 断片＋Lv5 シネマティック真実演出）**・**デフォルト名** を管理可能
  - 初制覇後に解放されるエンドコンテンツ高難易度 **「深淵深度 Lv0〜Lv5（アセンション）」**（深度ごとの物語解説付き・敵 HP/筋力/SAN 減少増／最大 XP +100%・Lv1〜Lv5 制覇ごとに 5 シナリオの繋がりを明かす禁断手記を解放）
- **Tactical Battle UX, Boss Dread & Locked Spotlight Tutorial（戦略バトル UX・ボス戦「神話的威圧」・チュートリアル）**
  - 『Slay the Spire』×『Balatro』着想の **6 ステップ・スポットライト完全ロック型チュートリアル**＋ヘッダー常設 4 タブ遊び方ガイド
  - 覚醒ゲージは戦闘間半減持ち越し＆0 コストカード半減、さらに **5F / 10F / 15F ボス戦では神話生物の「神話的威圧 (-40%)」** により覚醒上昇が抑えられる切り札設計
  - 敵の攻撃予告と現在シールドを照合する **リアルタイム被ダメージ貫通予測（`完封!` / `貫通 -X HP` / `致死`）** に加え、手札の攻撃カードをホバー／フォーカスすると敵 HP バー上へ減少予定幅・残シールド・`撃破!` バッジを重ねる **敵 HP 減少ホバープレビュー** を搭載
  - レリック・初期換装カード・戦闘中状態異常（筋力・弱体・毒・結界維持・神話的威圧）の **即時ホバーツールチップ**
  - 残エナジー時の **ターン終了 2 段階誤操作ガード**、折りたたみ式 **直近戦闘ログ**、山札/捨て札/使い捨て確認モーダル、デッキ上限 18 枚＆入替 UI
- **Camp Rune Fusion & Scenario-Specific Mythos Relics（ルーン融合＆シナリオ固有レリック全 9 種）**
  - キャンプの通常行動（休息 / 強化 / イベント）を消費しない別枠として、重複カード 2 枚を 1 枚の `★` カードへ合成する **「ルーン融合」**（コスト `-1`、0 コスト／ドロー・エナジー系は無限ループ防止のためシールド `+4` 付与、Before/After 比較付き）
  - 共通レリック 5 種＋原作シナリオ固有レリック 4 種（**全 9 種**。各シナリオの中ボス撃破時に固有レリックを優先ドロップ）
- **Motion-Comic Grand Opening, Scenario Openings & Inter-Stage NPCs（モーションコミック OP・ED＆NPC 会話）**
  - 初回起動時に **3 カット連続の高精細ピクセル調ダークファンタジーイラスト**（嵐のミスカトニック外観→5 通の急報とルーンカード→暖炉と探索者名簿）を GSAP カメラワーク（ズーム・パン・稲妻フラッシュ・画面揺れ）＋前面透過 Canvas パーティクル＋タイプライター字幕＋SE 同期で再生し、そのまま探索者名簿へ署名可能
  - 全 5 シナリオそれぞれに専用の高精細 16:9 場所イラストを備え、オープニング・15F エンディング（明晰/揺らぎ/狂気のムード別カラーグレーディング）・リプレイ・ステージ間 NPC 10 名の会話シーンへ統合
- **Tone.js 6-Track Gothic BGM, SAN-Reactive Audio & Settings Modal（Tone.js ゴシック BGM・SAN 連動音響・設定モーダル）**
  - 外部音声ファイル不要の **Tone.js 4 声部ゴシックシンセ BGM（タイトル・キャンプ・通常戦・中ボス・15F 最終ボス・勝利の 6 曲・64 ステップ構成・大聖堂リバーブ＆ディレイ・遅延ロード分割）**
  - **SAN 値（明晰 / 揺らぎ / 狂気）** に連動して BGM のローパスフィルタ・リバーブ深度・デチューン・不穏なビブラートがリアルタイムに変化
  - ヘッダーの **設定（⚙）モーダル** から BGM/SE 個別音量スライダー（0〜100%）、演出速度（標準 / 高速）、演出軽減モード（画面揺れ・フラッシュ無効）、チュートリアル再表示をいつでも調整可能
- **SAN Branches, 14 Titles & Bilingual UI（SAN 値分岐・全 14 称号・日英対応）**
  - 禁断 SAN 消費カード＆SAN 分岐ガイドモーダル、全 55 枚カード図鑑（`+` 強化プレビュー付き）、全 14 種の称号・実績、戦績＆ダメージソース分析、途中セーブ再開、リザルトスコア評価

---

## Architecture & Engineering Highlights / 設計構成・技術ポイント

```text
src/
├── audio/            # Tone.js 6-track SAN-reactive gothic BGM synthesizer & Web Audio API SFX engine
├── components/       # Presentational React UI (BattleScreen, SettingsModal, TutorialOverlay, HoverTooltip, MyPageModal, BossIntroCanvas, etc.)
├── data/             # Immutable game data (5 classes, 55 cards, 5 scenarios, 15 unique bosses, 10 relics, events, 14 titles, 8x8 SVG icons)
│   └── sprites/      # Category-split pixel matrices (5 heroes 16x16, enemies 12x12, 15 bosses 20x20, 10 NPCs 16x16, props)
├── engine/           # Pure JS core (combat, battleUx, settings, ascension, sanity, relics, deck, run, ending, progression, tutorial, intro, stats, rng)
├── hooks/            # Stateful orchestration hooks (useGameRun, useBattleCinematics, useModals)
├── i18n/             # Full JP / EN localization dictionaries with automated coverage tests
└── styles/           # Design tokens + modular role-based stylesheets (tokens, base, title, battle, cinematics, modals)
tests/                # 48 Vitest suites / 164 tests (pure engine unit tests + Testing Library UI integration tests)
e2e/                  # Playwright Chromium E2E suite (Desktop 1280x800 + Mobile 390x844, unmuted BGM verification)
```

---

## Getting Started / ローカル起動

```bash
npm install
npm run dev
```

### Scripts
- `npm run dev` — Start local Vite dev server
- `npm test` — Run all 48 Vitest suites (164 tests)
- `npm run test:e2e` — Run Playwright Chromium E2E tests (Desktop + Mobile)
- `npm run lint` — Run ESLint checks (0 errors / 0 warnings)
- `npm run build` — Create production bundle in `dist/`

---

## Completed Milestones / 実装済みマイルストーン

- [x] **MVP & Wave 1–4**: 3 クラス・15F 戦闘・デッキ構築・必殺ゲージ・16×16 アニメアバター・5 色パレット・VFX・ボス登場＆スローモーション・ミニマップ・セーブ再開・戦績分析・デイリー・図鑑・称号・SAN＆レリック
- [x] **Phase A–C**: カスタムフック＆CSS モジュール分離、28 種の 8×8 ピクセル SVG アイコン、1 画面統合 HUD、カード装飾、山札確認モーダル、クラスコンボカード 6 枚、章手記＆SAN 分岐エンディング
- [x] **Phase D–E**: キャンプ全デッキ表示＆Before/After 比較、デッキ上限 18 枚＆入替 UI、禁断 SAN カード＆分岐ガイド、GSAP＋Canvas ボス登場演出、マイページ＆クラス育成 Rank 1–5、物語統合キャンプ、原作シナリオ 4 本（全 5 シナリオ）
- [x] **Phase F (UX Polish, 15 Unique Bosses, Ascension & 8-bit BGM)**: 6 ステップ・スポットライト完全ロックチュートリアル、レリック＆状態異常即時ホバーツールチップ、全 5 シナリオ別 A/B/C エンディング（全 15 種）、被ダメージ貫通予測＆誤操作ガード＆戦闘ログ、全 5 シナリオ 5F/10F 中ボス 8 体追加（全 15 体重複ゼロ）＆計 12 称号、高難易度「深淵深度 Lv0〜Lv5」、Web Audio 8-bit ループ BGM＆BGM/SE 個別ミュート
- [x] **Phase G (Relics, Rune Fusion & Cinematic Storytelling)**: シナリオ固有レリック 4 種（全 9 種）＆優先ドロップ、キャンプ別枠「ルーン融合（`★` コスト `-1`／無限ループ防止）」、全 5 シナリオ専用ピクセル場所イラスト付きシネマティック OP＆ED 演出＋リプレイ、ステージ間（5F→6F / 10F→11F）のシナリオ NPC 10 名の会話シーン＆支援選択肢
- [x] **Phase H (Boss Dread, Abyss Truth Archive, 5-Class Roster & Grand Opening)**: 覚醒ゲージ頻度調整（半減持ち越し・0 コスト半減）＆ボス戦「神話的威圧 (-40%)」、深淵深度 Lv0〜Lv5 の物語解説＆「深淵の真実アーカイブ（全 5 断片＋Lv5 シネマティック真実演出）」、新規クラス 2 種（異端の司祭・私立探偵／計 5 クラス・55 カード・14 称号）、初回起動グランドオープニング＆ミスカトニック探索者名簿への署名演出
- [x] **Phase I (Motion-Comic Cinematics, Per-Scenario Truth Archive & Streamlined Mode)**: デイリー・アビス削除＆通常探索への一本化（リザルトスコア評価維持）、高精細ダークファンタジー・ピクセルイラスト 8 枚（グランド OP 3 カット＋全 5 シナリオ）× GSAP カメラワーク × 透過 Canvas パーティクル × タイプライター字幕、シナリオ別「深淵の真実アーカイブ（全 5 シナリオ×5 深度＝計 25 断片）」
- [x] **Phase J (Mobile Portrait UX, Multi-Cut NPC Cinematics & GSAP/Canvas Combat Upgrade)**: スマホ縦画面 UX 完全対応（`viewport-fit=cover`・`touch-action: manipulation`・`100dvh`＋safe-area・ツールチップのタップ開閉・3×2 深淵深度グリッド）、全 5 シナリオ 4 カット構成＆NPC スライドイン／発話モーション、15F 最終ボス 5 体の高精細背景連動登場＆スローモーション Canvas 粉砕フィニッシュ、全 5 クラス固有 GSAP＋60fps Canvas 必殺技カットイン演出
- [x] **Phase K (High-Depth Madness Loss & Lv5 Truth Endgame Rewards)**: 深淵深度 Lv3〜Lv5 での戦闘中 SAN 0 発狂ロスト（専用リザルト・致死 SAN カード警告・イベント下限 1）、および Lv5 真実到達の特別報酬 3 点セット（初期持ち込みレリック 2 枠解放・特別レリック『ネクロノミコン原典』追加・クラス Rank 6 上限解放＆初期カード 1 枚最初から `+` 強化）
- [x] **Phase L (Public Release Polish, Floor/Choice Animations & Save Transfer)**: OGP 画像・ドット絵 Favicon・リザルト戦績ワンクリックコピー、GSAP フロア昇降トランジション演出（石段＆アバター歩行）、報酬・キャンプ・融合・イベント選択フィードバックトースト＆手札スタッガードロー演出、マイページからのセーブデータ書き出し／読み込み＆バンドル分割軽量化
- [x] **Phase M (Tone.js Gothic BGM, SAN-Reactive Audio, Settings Modal & Battle Hover UX)**: 全 5 シナリオ Cut 2 専用イラスト完備（計 13 枚 WebP）、Tone.js 6 曲 4 声部ゴシックシンセ BGM エンジン（遅延ロード分割）、SAN 値（明晰 / 揺らぎ / 狂気）連動の動的オーディオ変調、設定（⚙）モーダル（BGM/SE 音量スライダー・高速演出・演出軽減モード・チュートリアル再表示）、バトル中の手札ホバー敵 HP 減少＆撃破プレビュー
