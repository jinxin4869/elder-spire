# ELDER SPIRE

> A **2D pixel-art Cthulhu Mythos turn-based roguelike deck-builder** built with **pure JavaScript (ES2022) + React 19 + Vite 6 + GSAP** — zero external image or audio assets.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=fff)](https://elder-spire.vercel.app)
[![CI](https://github.com/jinxin4869/elder-spire/actions/workflows/ci.yml/badge.svg)](https://github.com/jinxin4869/elder-spire/actions/workflows/ci.yml)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-f7df1e?logo=javascript&logoColor=000)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=000)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=fff)
![GSAP](https://img.shields.io/badge/GSAP-3-88ce02?logo=greensock&logoColor=000)
![Vitest](https://img.shields.io/badge/Tests-34_files_%2F_110_passed-6e9f18?logo=vitest&logoColor=fff)

**Play Now:** [https://elder-spire.vercel.app](https://elder-spire.vercel.app)

---

## Screenshots / プレイ画面

### Battle Arena — 1-Screen Tactical HUD & 8×8 Pixel UI
![Battle Screen](docs/screenshots/battle.png)

### Investigator Selection — 16×16 Motion Avatars, Class Ranks & 5 Color Palettes
![Title Screen](docs/screenshots/title.png)

### 5 Playable Lovecraft Mythos Scenarios
![Mythos Scenarios](docs/screenshots/scenarios.png)

### My Page — Class Rank Progression, Starter Loadout & Ending Gallery
![My Page](docs/screenshots/mypage.png)

### Rune Card Compendium — 37 Cards, Keyword Highlighting & Rarity Frames
![Card Compendium](docs/screenshots/compendium.png)

---

## Overview / 概要

**ELDER SPIRE** は、H.P. ラヴクラフトのクトゥルフ神話作品を題材にした 2D ドット絵のターン制デッキ構築ローグライクゲームです。
外部の画像ファイル・音声ファイルを一切使わず、**16×16 マルチフレーム主人公・20×20 ボス（全 7 体）・28 種の 8×8 ピクセル SVG アイコン・Canvas パーティクル＆稲妻演出・GSAP タイムライン演出・Web Audio API 8bit 効果音・決定論的戦闘エンジン**をすべて純粋な JavaScript で実装しています。

### 5 Playable Cthulhu Mythos Scenarios / 5 つのクトゥルフ神話シナリオ

各シナリオは専用の 3 階層（15F）・天候パーティクル（泡 / 吹雪 / 嵐 / 闇 / 星屑）・固有敵・20×20 専用ボス・神話ストーリーイベント・章別ストーリーキャンプを備えています。

| シナリオ | 原作モチーフ | 背景演出 | 15F 最終ボス |
|---|---|---|---|
| **インスマスと深淵の尖塔** | 『インスマスの影』『クトゥルフの呼び声』 | 深海 / 胞子 | 旧支配者の影 (`Avatar of Cthulhu`) |
| **狂気の山脈にて** | 『狂気の山脈にて』 | 南極の吹雪 (`blizzard`) | 凍土の原生ショゴス王 (`Shoggoth Lord`) |
| **ダニッチの怪** | 『ダニッチの怪』 | 雷雨の嵐 (`storm`) | 見えざるダニッチの怪 (`The Dunwich Horror`) |
| **闇をさまようもの** | 『闇をさまようもの』 | 無光の闇 (`void`) | 闇をさまようもの (`The Haunter of the Dark`) |
| **未知なるカダスを夢に求めて** | 『未知なるカダスを夢に求めて』 | ドリームランド星屑 (`starlight`) | 這いよる混沌ニャルラトホテプ (`Nyarlathotep`) |

### Key Features / 主な機能
- **3 Playable Investigator Classes + My Page Progression（マイページ & クラス育成）**
  - **Warrior（戦士）**: 筋力バフと連撃コンボ（`血戦の雄叫び` + `怒涛の三連撃`）で押し切るバランス型
  - **Occultist（魔導士）**: 毒スタック倍増（`禁断の詠唱` + `瘴気増幅`）とドロー加速に特化した高火力型
  - **Warden（ガーディアン）**: シールド半減持ち越し（`不滅の結界`）と盾反撃で耐え抜く鉄壁型
  - 探索結果に応じてクラス XP・ランク（Rank 1〜5）が成長し、マイページから **初期カード換装**・**初期レリック持ち込み**・**エンディング図鑑**・**デフォルト名設定** を管理可能（デイリー・アビスでは公平性のため標準ルール固定）
- **GSAP + HTML5 Canvas Cinematic Boss & Ultimate Presentation（豪華ボス＆必殺演出）**
  - 5F / 10F / 15F ボス戦突入時、GSAP 4 段階タイムライン＋HTML5 Canvas（触手・収束パーティクル・稲妻・衝撃波リング）＋ Web Audio 雷鳴・咆哮シンセで迫力ある登場演出を再生
  - ボス撃破時のスローモーション崩壊フィニッシュ、覚醒ゲージ 100% による 0 コスト必殺カード＆帯状カットイン演出
- **SAN Mechanics, Deck Cap 18 & Story-Integrated Camps（SAN 戦略・デッキ上限 18 枚・物語キャンプ）**
  - 禁断 SAN 消費カード 3 種（`深淵の契約`・`禁断の啓示`・`狂気の導管`）や神話イベント選択で意図的に SAN を増減でき、ヘッダーの SAN バッジから **SAN 値別 3 エンディング条件**（明晰 / 揺らぎ / 狂気裏エンド）をいつでも確認可能
  - デッキ上限 18 枚制（上限到達時は報酬画面で既存カードと入れ替え可能）
  - 3F / 8F / 13F キャンプを各章の物語シーンへ統合。強化画面は全デッキ一覧（`強化済み (MAX)` バッジ付き）と **Before / After 数値比較プレビュー** に対応
- **Onboarding & Tactical UX（チュートリアル・ガイド・戦略 UI）**
  - 初回 1F 3 ステップチュートリアル（スキップ可）＋ヘッダー常設の 4 タブ遊び方ガイド（`? 遊び方`）
  - 1 画面フィットの統合タクティカル HUD（山札 / 捨て札 / 廃棄確認モーダル、リアルタイム与ダメージ予測、JP/EN キーワード色分け強調、レアリティ枠）
  - 全 37 枚カード図鑑（`+` 強化プレビュー付き）、7 種の称号・実績、戦績＆ダメージソース分析、途中セーブ再開、日付シード固定の **デイリー・アビス**
- **Bilingual UI (JP / EN)** & **Web Audio API 8-bit SFX** & **Desktop Shortcuts (`[1-6]` / `[E]` / `[Esc]`)**

---

## Architecture & Engineering Highlights / 設計構成・技術ポイント

UI レイヤー（React コンポーネント・カスタムフック）と純粋関数ベースのゲームエンジン（決定論的シード乱数 Mulberry32）を明確に分離し、単体テスト・結合テスト・CI 検証が高速に回る構成にしています。

```text
src/
├── audio/            # Web Audio API 8-bit chiptune & boss thunder/roar SFX synthesizer
├── components/       # Presentational React UI (BattleScreen, CampScreen, MyPageModal, GuideModal, SanityModal, BossIntroCanvas, etc.)
├── data/             # Immutable game definitions (classes, 37 cards, enemies, 5 scenarios, relics, events, titles, 8x8 SVG icons)
│   └── sprites/      # Category-split pixel matrices (heroes 16x16, enemies 12x12, 7 bosses 20x20, props)
├── engine/           # Pure JS core (combat, sanity, relics, deck, run, ending, progression, tutorial, cardText, vfx, stats, persistence, rng)
├── hooks/            # Stateful orchestration hooks (useGameRun, useBattleCinematics, useModals)
├── i18n/             # Full JP / EN localization dictionaries with automated coverage tests
└── styles/           # Design tokens + modular role-based stylesheets (tokens, base, title, battle, cinematics, modals)
tests/                # 34 Vitest suites / 110 tests (pure engine unit tests + Testing Library UI integration tests)
```

### Engineering Highlights
- **Pure JavaScript Modular Architecture**: `App.jsx` をカスタムフックへ分離、`App.css` をトークン＋役割別 6 ファイルへ分割し、Vite `manualChunks` による `vendor-react` / `vendor-gsap` 分離ビルドを適用。
- **Automated Quality Gates (34 Suites / 110 Tests)**: コア戦闘・SAN・レリック・デッキ上限 18 枚・クラス育成・5 シナリオ整合性の単体テストに加え、全スプライト（16×16 / 12×12 / 20×20）＆8×8 アイコン寸法テスト、日英翻訳網羅テスト、React Testing Library 結合テストを GitHub Actions CI で自動実行。
- **Strict Issue → Branch → PR → CI → Vercel Preview Flow**: 全 9 件の Phase D/E 機能追加を含むすべての変更を GitHub Issue 単位で設計し、ESLint + Vitest + Vite Build + Vercel Preview デプロイを通過した上で Squash Merge を徹底。

---

## Getting Started / ローカル起動

```bash
npm install
npm run dev
```

### Scripts
- `npm run dev` — Start local Vite dev server
- `npm test` — Run all 34 Vitest suites (110 tests)
- `npm run lint` — Run ESLint checks (0 errors / 0 warnings)
- `npm run build` — Create production bundle in `dist/`

---

## Completed Milestones / 実装済みマイルストーン

- [x] **MVP**: 3 クラス選択・15F タワー戦闘・デッキ構築ドラフト・必殺技ゲージ・日英対応・8bit 効果音
- [x] **Wave 1–4**: 16×16 マルチフレームアバター、5 色パレット、攻撃/魔法/必殺 VFX、20×20 ボス登場＆スローモーション崩壊演出、動的ダメージ予測、15F ミニマップ、途中セーブ再開、戦績分析、デイリー・アビス、カード図鑑、称号・実績、SAN 値＆神話レリック
- [x] **Phase A (Architecture & Tests)**: UI 結合テスト拡充、`App.jsx` カスタムフック分離、`App.css` トークン＆役割別分割、`combat.js` / `sprites.js` モジュール分割
- [x] **Phase B (Visual & UX)**: 28 種の 8×8 自作ピクセル SVG アイコン統一、1 画面フィット統合 HUD、カードドットアート枠＆キーワード色分け＆レアリティ枠
- [x] **Phase C (Depth & Story)**: 戦闘中の山札/捨て札/廃棄確認モーダル、クラス別コンボカード 6 枚追加＆15F バランス調整、章導入手記・ボス撃破手記・SAN 値別＆クラス別エンディング分岐
- [x] **Phase D (UX Polish & Cinematics)**: キャンプ全デッキ表示＋強化 Before/After 比較、デッキ上限 18 枚＆入れ替え UI、禁断 SAN 消費カード 3 種＆SAN 分岐ガイドモーダル、初回チュートリアル＋常設 4 タブ遊び方ガイド、GSAP＋HTML5 Canvas ボス登場演出＆雷鳴/咆哮 SE
- [x] **Phase E (Meta-Progression & Lovecraft Scenarios)**: マイページ（クラス育成 Rank 1–5・初期デッキ換装・初期レリック・エンディング図鑑）、物語統合キャンプ、原作準拠クトゥルフ神話シナリオ 4 本追加（全 5 シナリオ・専用 20×20 ボス全 7 体）
