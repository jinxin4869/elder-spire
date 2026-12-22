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
- **3 Playable Investigator Classes (アバター選択 & 名前入力)**
  - **Warrior（戦士）**: 攻防バランスの良い安定型
  - **Occultist（魔導士）**: 攻撃・毒・ドロー特化の高火力型（防御低め）
  - **Warden（ガーディアン）**: 高HP＆結界シールドを攻撃に変える鉄壁型
- **Awakening Gauge（必殺技ゲージ）**: カード使用や被弾でゲージが 100% になると、各クラス固有の **0コスト必殺スキルカード** が手札に降臨します。
- **3-Stage / 15-Floor Mythos Tower**:
  - `Stage 1 (1F–5F)`: インスマスの濡れた石段（入門）
  - `Stage 2 (6F–10F)`: 禁断の古文書庫（防御・弱体の駆け引き）
  - `Stage 3 (11F–15F)`: ルルイエの深淵（高火力・状態異常・旧支配者の影）
- **Card Drafting & Sanctuary Camps**: 戦闘勝利ごとに抽選3枚から1枚をデッキへ追加。各ステージ3Fのキャンプで HP 回復またはカード強化（`+`）が可能。
- **Damage Source Telemetry（ダメージソース記録）**: カード別の累計与ダメージ・使用回数をトラッキングし、リザルト画面に可視化。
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

## Roadmap / 今後の拡張予定

- **Phase 2**: ダメージソース詳細ダッシュボード & クリア履歴一覧
- **Phase 3**: カード図鑑（入手・使用履歴）& 称号・実績システム
- **Phase 4**: クトゥルフ神話ストーリーイベント（遭遇選択肢）& SAN値（正気度） / レリックシステム

---

## Development Workflow / 開発フロー

1. **Issue 起票**: `.github/ISSUE_TEMPLATE/` を使って機能やバグの Issue を作成
2. **ブランチ作成**: `main` から `feat/<topic>` / `fix/<topic>` / `chore/<topic>` ブランチを切る
3. **実装 & テスト**: `npm run lint && npm test && npm run build` でローカル検証
4. **Pull Request**: `Closes #<Issue番号>` を記載して PR を作成し、GitHub Actions CI 通過後にマージ

