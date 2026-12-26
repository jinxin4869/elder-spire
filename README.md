# ELDER SPIRE

> A **2D pixel-art Cthulhu Mythos turn-based roguelike deck-builder** built with **pure JavaScript (ES2022) + React 19 + Vite 6** — zero external image or audio assets.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=fff)](https://elder-spire.vercel.app)
[![CI](https://github.com/jinxin4869/elder-spire/actions/workflows/ci.yml/badge.svg)](https://github.com/jinxin4869/elder-spire/actions/workflows/ci.yml)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-f7df1e?logo=javascript&logoColor=000)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=000)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=fff)
![Vitest](https://img.shields.io/badge/Tests-28_files_%2F_96_passed-6e9f18?logo=vitest&logoColor=fff)

**Play Now:** [https://elder-spire.vercel.app](https://elder-spire.vercel.app)

---

## Screenshots / プレイ画面

### Battle Arena — 1-Screen Tactical HUD & 8×8 Pixel UI
![Battle Screen](docs/screenshots/battle.png)

### Investigator Selection — 16×16 Motion Avatars & 5 Color Palettes
![Title Screen](docs/screenshots/title.png)

### Rune Card Compendium — 34 Cards, Keyword Highlighting & Rarity Frames
![Card Compendium](docs/screenshots/compendium.png)

---

## Overview / 概要

**ELDER SPIRE** は、クトゥルフ神話を題材にした 2D ドット絵のターン制デッキ構築ローグライクゲームです。
外部の画像ファイル・音声ファイルを一切使わず、**16×16 マルチフレーム主人公・20×20 ボス・28 種の 8×8 ピクセル SVG アイコン・Canvas パーティクル背景・Web Audio API 8bit 効果音・決定論的戦闘エンジン**をすべて純粋な JavaScript で実装しています。

### Key Features / 主な機能
- **3 Playable Investigator Classes + 16×16 Motion Avatars & 5 Color Palettes**
  - **Warrior（戦士）**: 筋力バフと連撃コンボ（`血戦の雄叫び` + `怒涛の三連撃`）で押し切るバランス型
  - **Occultist（魔導士）**: 毒スタック倍増（`禁断の詠唱` + `瘴気増幅`）とドロー加速に特化した高火力型
  - **Warden（ガーディアン）**: シールド半減持ち越し（`不滅の結界`）と盾反撃で耐え抜く鉄壁型
  - 待機・攻撃・防御・被弾のマルチフレームドット絵＆5 色のクトゥルフカラーカスタマイズ対応
- **Cinematic Boss & Ultimate Presentation（ボス＆必殺演出）**
  - 5F / 10F / 15F ボス戦突入時の警告カットイン登場演出＆ラストアタックのスローモーション崩壊フィニッシュ
  - 覚醒ゲージ 100% で降臨するクラス専用 0 コスト必殺カード＋専用大型ドット VFX・帯状カットイン
- **3-Stage / 15-Floor Mythos Tower & Story Branches（神話ストーリー & SAN 値分岐）**
  - `Stage 1 (1F–5F)`: インスマスの濡れた石段 / `Stage 2 (6F–10F)`: 禁断の古文書庫 / `Stage 3 (11F–15F)`: ルルイエの深淵
  - 各ステージ突入時の探索手記・5F/10F ボス撃破手記・3 種の異界ストーリーイベント
  - 15F 制覇時の **SAN 値ティア別 3 エンディング**（明晰エンド / 揺らぎエンド / 狂気裏エンド）＋ **クラス別 9 パターン結び文**
- **Tactical UX & Replayability（戦略 UX & やり込み要素）**
  - 1 画面フィットの統合タクティカル HUD（エナジー・山札/捨て札/廃棄確認モーダル・覚醒ゲージ・ターン終了）
  - カード上のリアルタイム実ダメージ予測・JP/EN キーワード色分け強調・レアリティ枠装飾
  - 5 種のクトゥルフ神話レリック、ルーンカード図鑑（全 34 枚・`+`強化プレビュー）、7 種の称号・実績、戦績＆ダメージソース分析、途中セーブ再開、日付シード固定の **デイリー・アビス**
- **Bilingual UI (JP / EN)** & **Web Audio API 8-bit SFX** & **Desktop Shortcuts (`[1-6]` / `[E]`) & Mobile 44px Touch UI**

---

## Architecture & Engineering Highlights / 設計構成・技術ポイント

UI レイヤー（React コンポーネント・カスタムフック）と純粋関数ベースのゲームエンジン（決定論的シード乱数 Mulberry32）を明確に分離し、単体テスト・結合テスト・CI 検証が高速に回る構成にしています。

```text
src/
├── audio/            # Web Audio API 8-bit chiptune SFX synthesizer (no audio assets)
├── components/       # Presentational React UI (BattleScreen, PileModal, CardView, PixelSprite, PixelIcon, etc.)
├── data/             # Immutable game definitions (classes, 34 cards, enemies, relics, events, titles, 8x8 icons)
│   └── sprites/      # Category-split pixel matrices (heroes 16x16, enemies 12x12, bosses 20x20, props)
├── engine/           # Pure JS core (combat, sanity, relics, deck, run, ending, cardText, vfx, stats, persistence, rng)
├── hooks/            # Stateful orchestration hooks (useGameRun, useBattleCinematics, useModals)
├── i18n/             # Full JP / EN localization dictionaries with automated coverage tests
└── styles/           # Design tokens + modular role-based stylesheets (tokens, base, title, battle, cinematics, modals)
tests/                # 28 Vitest suites / 96 tests (pure engine unit tests + Testing Library UI integration tests)
```

### Engineering Highlights
- **Pure JavaScript Modular Architecture**: 592 行だった `App.jsx` をカスタムフックへ分離（188 行）、2,242 行だった `App.css` をトークン＋役割別 6 ファイルへ分割し、機能追加時の変更範囲を局所化。
- **Automated Quality Gates (28 Suites / 96 Tests)**: コア戦闘・SAN・レリック・エンディング分岐・カードコンボの単体テストに加え、全スプライト/8×8 アイコンの寸法・パレット整合性テスト、日英翻訳キー網羅テスト、React Testing Library による画面遷移結合テストを GitHub Actions CI で自動実行。
- **Strict Issue → Branch → PR → CI → Vercel Preview Flow**: すべての機能追加・リファクタリングを GitHub Issue 単位で設計し、ESLint + Vitest + Vite Build + Vercel Preview デプロイを通過した上で Squash Merge を継続。

---

## Getting Started / ローカル起動

```bash
npm install
npm run dev
```

### Scripts
- `npm run dev` — Start local Vite dev server
- `npm test` — Run all 28 Vitest suites (96 tests)
- `npm run lint` — Run ESLint checks (0 errors / 0 warnings)
- `npm run build` — Create production bundle in `dist/`

---

## Completed Milestones / 実装済みマイルストーン

- [x] **MVP**: 3 クラス選択・15F タワー戦闘・デッキ構築ドラフト・必殺技ゲージ・日英対応・8bit 効果音
- [x] **Wave 1–4**: 16×16 マルチフレームアバター、5 色パレット、攻撃/魔法/必殺 VFX、20×20 ボス登場＆スローモーション崩壊演出、動的ダメージ予測、15F ミニマップ、途中セーブ再開、戦績分析、デイリー・アビス、カード図鑑、称号・実績、SAN 値＆神話レリック
- [x] **Phase A (Architecture & Tests)**: UI 結合テスト拡充、`App.jsx` カスタムフック分離、`App.css` トークン＆役割別分割、`combat.js` / `sprites.js` モジュール分割
- [x] **Phase B (Visual & UX)**: 28 種の 8×8 自作ピクセル SVG アイコン統一、1 画面フィット統合 HUD、カードドットアート枠＆キーワード色分け＆レアリティ枠
- [x] **Phase C (Depth & Story)**: 戦闘中の山札/捨て札/廃棄確認モーダル、クラス別コンボカード 6 枚追加（毒倍増・結界半減持ち越し）＆15F バランス調整、章導入手記・ボス撃破手記・SAN 値別＆クラス別エンディング分岐
