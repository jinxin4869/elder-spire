# ELDER SPIRE

> A **2D pixel-art Cthulhu Mythos turn-based roguelike deck-builder** built with pure JavaScript and React.

![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-f7df1e?logo=javascript&logoColor=000)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=000)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=fff)
![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6e9f18?logo=vitest&logoColor=fff)

---

## Overview / 概要

**ELDER SPIRE** は、クトゥルフ神話をモチーフにした 2D ドット絵のターン制デッキ構築ローグライクゲームです。
外部画像や音声素材を使わず、**ドット絵スプライト・背景パーティクル・8bit 効果音（Web Audio API）・戦闘エンジン**をすべて JavaScript で実装しています。

### Key Features / 主な機能
- **3 Playable Investigator Classes + 16×16 Motion Avatars & 5 Color Palettes**
  - **Warrior（戦士）**: 攻防バランスの良い安定型
  - **Occultist（魔導士）**: 攻撃・毒・ドロー特化の高火力型（防御低め）
  - **Warden（ガーディアン）**: 高HP＆結界シールドを攻撃に変える鉄壁型
  - 待機・攻撃・防御・被弾のマルチフレームドット絵＆5色のクトゥルフカラーカスタマイズ対応
- **Awakening Gauge & Ultimate Cut-In（必殺技ゲージ & カットイン演出）**: カード使用や被弾でゲージが 100% になると、クラス固有の **0コスト必殺カード** が手札に降臨。発動時は帯状カットイン＋画面シェイク演出が発生します。
- **Card Action VFX & Dynamic Damage Preview**: 斬撃・魔弾飛翔・盾突撃・結界・毒霧のドット絵 VFX と、筋力・弱体・現在シールドを反映したリアルタイム実ダメージ表示に対応。
- **3-Stage / 15-Floor Mythos Tower + 20×20 Bosses & Story Events**:
  - `Stage 1 (1F–5F)`: インスマスの濡れた石段（入門）
  - `Stage 2 (6F–10F)`: 禁断の古文書庫（中級・神話イベント）
  - `Stage 3 (11F–15F)`: ルルイエの深淵（上級・旧支配者の影）
  - 15階層ミニマップバー、各ステージ固有のクトゥルフ神話ストーリーイベント、ボス撃破時の崩壊エフェクトを搭載
- **SAN (Sanity) & Mythos Relics（SAN値 & クトゥルフ遺物）**: 低SANほど覚醒ゲージが加速するハイリスク・ハイリターン設計と、ボス撃破で獲得できる 5 種のパッシブ遺物。
- **Analytics, Compendium, Titles, Mid-Run Save & Daily Abyss**:
  - クラス別勝率・累計カード別ダメージソースランキング・探索履歴
  - ルーンカード図鑑（クラスフィルタ・`+`強化プレビュー）＆7種の称号・実績システム
  - 自動途中セーブ再開＆日付シード固定の「デイリー・アビス」チャレンジモード
- **Bilingual UI (JP / EN)** & **Web Audio API 8-bit SFX** & **Responsive PC/Mobile Layout**

---

## Architecture / 設計構成

UI（React）と純粋なゲームロジック（JavaScript）を分離し、決定的なシード乱数（Mulberry32）による単体テストが可能な設計にしています。

```text
src/
├── audio/       # Web Audio API 8-bit chiptune SFX synthesizer
├── components/  # React UI screens, pixel SVG renderer, Canvas stage particles
├── data/        # Classes, cards, Cthulhu Mythos enemies, 15F stages, JS pixel sprites
├── engine/      # Pure JS core (seeded RNG, deck, combat, tower run, stats tracker)
└── i18n/        # Japanese & English localization dictionaries
tests/           # Vitest unit tests for RNG, deck, combat, run progression, stats
```

---

## Getting Started / ローカル起動

```bash
npm install
npm run dev
```

### Scripts
- `npm run dev` — Start local Vite dev server
- `npm test` — Run Vitest unit test suite
- `npm run lint` — Run ESLint checks
- `npm run build` — Create production build in `dist/`

---

## Roadmap / 実装済みマイルストーン

- [x] **Wave 1 (Visual & VFX)**: 16×16 マルチフレームアバター、5色カラーパレット、攻撃/防御/魔法 VFX、必殺カットイン＆シェイク、20×20 ボス＆崩壊演出
- [x] **Wave 2 (UX & Replayability)**: 動的ダメージプレビュー、15F ミニマップ、途中セーブ再開、戦績＆ダメージソース詳細分析、デイリー・アビス
- [x] **Wave 3 (Collection)**: ルーンカード図鑑（`+`プレビュー付き）、7種の称号・実績＆装備機能
- [x] **Wave 4 (Cthulhu Mythos Depth)**: クトゥルフ神話ストーリーイベント（3種）、SAN値（正気度）＆ 5種の神話レリック
- [ ] **Future Ideas**: Vercel Functions を用いたデイリー・アビスのオンラインランキング、8bit ステージ別 BGM

---

## Development Workflow / 開発フロー

1. **Issue 起票**: `.github/ISSUE_TEMPLATE/` を使って機能やバグの Issue を作成
2. **ブランチ作成**: `main` から `feat/<topic>` / `fix/<topic>` / `chore/<topic>` ブランチを切る
3. **実装 & テスト**: `npm run lint && npm test && npm run build` でローカル検証
4. **Pull Request**: `Closes #<Issue番号>` を記載して PR を作成し、GitHub Actions CI 通過後にマージ

