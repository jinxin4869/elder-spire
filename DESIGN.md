# DESIGN.md — ELDER SPIRE アーキテクチャ設計

## 1. 設計方針

ELDER SPIRE は **純粋な JavaScript（ES2022）＋React 19＋Vite 6** で構築し、以下の 4 原則を貫いています。

1. **責務の厳密な分離**: ゲームルール・戦闘計算・永続化を React 非依存の純粋モジュール（`src/engine/`）へ閉じ込め、UI を描画専念（`src/components/`）に保つ。
2. **決定論的シミュレーション**: すべての抽選・シャッフルにシード付き擬似乱数（Mulberry32）を注入可能とし、単体テストで再現性 100% を保証する。
3. **ゼロ外部音声資産＆最適化静的資産**: BGM/SE は Tone.js / Web Audio API でリアルタイム合成し、画像資産は最適化 WebP（13 枚）＋インライン SVG ドット絵（28 アイコン＋マトリクススプライト）に統一する。
4. **品質ゲートの自動化**: ESLint（0 warning）・Vitest（48 ファイル / 164 テスト）・Playwright 実ブラウザ E2E（Desktop 1280×800 / Mobile 390×844）・Vite プロダクションビルド（チャンク警告ゼロ）を毎 PR で検証する。

---

## 2. ディレクトリ構成とレイヤー依存関係

```text
src/
├── data/          # [不変データ層] 18 ファイル（5 クラス・55 カード・28 敵 / 15 ボス・10 レリック・5 シナリオ・14 称号・スプライト）
├── engine/        # [純粋ロジック層] 21 ファイル（React 非依存。戦闘・デッキ・SAN・深淵深度・永続化・スコア・進行管理）
├── audio/         # [音響合成層] 3 ファイル（Tone.js 14 曲 BGM エンジン・楽譜データ・Web Audio 効果音）
├── hooks/         # [状態接続層] 4 ファイル（useGameRun・useBattleCinematics・useModals・useTypewriter）
├── components/    # [描画 UI 層] 43 ファイル（画面・battle/mypage サブコンポーネント・モーダル・Canvas/GSAP 演出）
├── i18n/          # [多言語辞書層] 3 ファイル（ja.js・en.js・補間ヘルパー t()）
└── styles/        # [スタイル層] 11 ファイル（tokens・base・title・battle・cinematics・panels・modals・tutorial・mypage・settings・responsive）
tests/             # [単体・統合テスト] 48 ファイル / 164 テスト（Vitest + Testing Library）
e2e/               # [実ブラウザ E2E] Playwright Chromium（Desktop + Mobile）
```

### 依存方向（単方向データフロー）

```mermaid
flowchart TD
  Data["src/data (Immutable Definitions)"] --> Engine["src/engine (Pure Domain Logic)"]
  Engine --> Hooks["src/hooks (State & Orchestration)"]
  Audio["src/audio (Tone.js BGM & Web Audio SFX)"] --> Hooks
  Hooks --> App["src/App.jsx"]
  App --> Components["src/components (Presentational UI)"]
  Engine --> Components
  I18n["src/i18n (JP / EN)"] --> Components
```

- `src/engine/*` は `react`・DOM・`AudioContext` へ直接依存しません（`localStorage` を使う関数も `storage` 引数を DI 可能にし、テストからモック注入できます）。
- `src/hooks/useGameRun.js` がエンジン関数を呼び出して不変状態（`run`・`lifetimeStats`）を更新し、`useBattleCinematics.js` が GSAP/Canvas 演出のタイマーと表示状態を独立管理します。

---

## 3. 純粋戦闘エンジンと決定論的設計

- **乱数 (`src/engine/rng.js`)**: `createRng(seed)`（Mulberry32）を提供し、`shuffle`・敵抽選・カード報酬抽選・戦闘ドローへ明示的に渡します。
- **戦闘エンジン (`src/engine/combat.js`)**:
  - `startBattle` / `playCard` / `endPlayerTurn` はすべて入力状態を変更せず新しい `{ battle, stats }` と構造化イベント列（`events`）を返します。
  - `previewCardDamage` と `src/engine/battleUx.js` の `calculateEnemyHpPreview` / `calculateIncomingDamageForecast` は同じ計算式（`calculateAttackDamage`）を共有し、プレビュー値と実ダメージの乖離を防いでいます。
- **状態異常・覚醒・SAN**:
  - 覚醒チャージ（`computeCardAwakeningGain` / `computeHitAwakeningGain`）は 0 コスト半減およびボス戦「神話的威圧（`BOSS_DREAD_AWAKENING_MULT = 0.6`）」を一元管理します。
  - 高深度（`abyssDepth >= 3`）で戦闘中 SAN が 0 になった場合は `status: 'defeat'`, `defeatReason: 'madness'` を返し、イベント由来の SAN 減少は下限 1 でクランプして理不尽な即死を防ぎます。

---

## 4. 永続化スキーマと互換性設計

すべての永続データはブラウザ `localStorage` にバージョン付きキーで保存し、破損 JSON・容量上限・旧バージョンからのマイグレーションを安全に吸収します。

| `localStorage` キー | 担当モジュール | 保存内容と互換性方針 |
|---|---|---|
| `elder_spire_active_run_v1` | `src/engine/persistence.js` | 途中セーブ（`{ version: 1, savedAt, run }`）。スキーマ不一致時は `null` を返して安全に破棄 |
| `elder_spire_stats_v1` | `src/engine/stats.js` | 累計戦績・クラス XP・ロードアウト・シナリオ別エンディング＆深度記録。`normalizeLifetimeStats` が旧セーブ形式（グローバル `unlockedEndings` / `maxAbyssDepthCleared`・単一 `startingRelicId`）を最新構造へ自動移行。JSON 書き出し／読み込みバックアップにも対応 |
| `elder_spire_settings_v1` | `src/engine/settings.js` | BGM/SE 音量（0〜100%）・演出速度（`normal`/`fast`）・軽減モード（`reducedMotion`） |
| `elder_spire_bgm_muted_v1` | `src/audio/bgm.js` | BGM ミュート状態（`'1'` / `'0'`） |
| `elder_spire_sfx_muted_v1` | `src/audio/sfx.js` | SE ミュート状態（`'1'` / `'0'`） |
| `elder_spire_lang` | `src/i18n/index.js` | 表示言語（`'ja'` / `'en'`） |
| `elder_spire_grand_intro_v1` | `src/engine/intro.js` | 初回グランド OP 完了フラグ（`'done'`） |
| `elder_spire_tutorial_done_v1` | `src/engine/tutorial.js` | 6 ステップチュートリアル完了フラグ（`'1'`） |

---

## 5. Tone.js 14 曲オーディオパイプライン設計

`src/audio/bgm.js` と `src/audio/bgmTracks.js` は、外部音声ファイルなしで 14 曲（5 シナリオ別タイトル＋5 シナリオ別通常戦＋キャンプ＋中ボス＋15F 最終ボス＋勝利）をリアルタイム合成します。

```text
[Lead Voices: organ / crystal / folkBrass / harpsichord / dreamFlute / celesta / chiptune / brass]
       │
       ├──► FeedbackDelay ──┐
                            ├──► Cathedral Reverb ──► Vibrato (SAN連動) ──► Lowpass Filter (SAN連動) ──► MasterGain ──► Destination
[Pads: strings / arp / harp / pizz] ────────────────┘
[Bass / Kick / Hat / Tick] ───────────────────────────────────────────────────────────────────────────┘
```

### 信頼性・競合防止メカニズム
1. **遅延ロード分割**: `window.AudioContext` 存在時かつ初回ユーザー操作後にのみ `import('tone')` を実行します。これにより初期バンドルから Tone.js（`vendor-tone` チャンク）を切り離し、Vitest/jsdom 環境でも安全に無音フォールバックします。
2. **単一 `Transport.scheduleRepeat` ＆世代トークン (`playbackToken`)**:
   - 曲切替・ミュート・停止の瞬間に `stopActiveSequence()` を同期実行し、`playbackToken++`・`transport.clear`・`transport.stop`・`transport.cancel(0)`・`transport.position = 0`・全シンセのリリース（`releaseAll` / `triggerRelease`）を徹底します。
   - 非同期の `await loadToneEngine()`・`await Tone.start()` の前後および毎ステップのコールバック内で `token === playbackToken && currentTrackId === trackId` を検証するため、非同期レースによる 2 曲重複再生は発生しません。
3. **音名バリデーションと FM 音量補正**:
   - Tone.js の `ModulationSynth` 内部の `-10 dB` キャリア減衰を補正したゲイン設計とし、全 14 曲の音名は単体テストで `/^[A-G][#b]?[0-8]$/` を網羅検証しています（不正音名による `triggerAttack` 例外→サスティン張り付き防止）。

---

## 6. 演出・バンドル最適化設計

- **モーションコミック＆バトル演出**: `public/images/openings/` の 13 枚の高精細 WebP（合計約 1.6 MB）に対し、GSAP タイムラインと前面透過 HTML5 Canvas パーティクルを重ねてシネマティック演出を構成しています。
- **演出速度・アクセシビリティ**: `settings.animSpeed === 'fast'` で `gsap.globalTimeline.timeScale(1.85)`＋`.is-fast-anim`、`settings.reducedMotion` で `.is-reduced-motion`（画面揺れ・フラッシュ無効）を一括適用します。
- **Vite バンドル分割 (`vite.config.js`)**: `manualChunks` により `vendor-react`・`vendor-gsap`・`vendor-tone`・`i18n-ja`・`i18n-en`・`game-sprites`・本体 `index` の 7 チャンクへ分離し、全チャンク 500 kB 未満（警告 0 件）を維持しています。

---

## 7. テスト・CI 戦略（3 層防御）

| 層 | ツール | 対象と役割 |
|---|---|---|
| **静的解析** | ESLint 9 (`npm run lint`) | React Hooks ルール・未使用変数・構文エラーを 0 Warning で検査 |
| **単体・統合テスト** | Vitest + Testing Library (`npm test`) | 48 ファイル / 164 テスト。戦闘ロジック・SAN・レリック・ルーン融合・i18n 日英キー一致・全 55 カード補間・全 14 曲 BGM 音名＆レース条件・UI 統合を高速検証 |
| **実ブラウザ E2E** | Playwright Chromium (`npm run test:e2e`) | Desktop（1280×800）＋Mobile（390×844）で実 Vite サーバを起動し、BGM 実音声オンでの 5 シナリオ切替・グランド OP・全モーダル・バトルホバープレビュー・モバイルヘッダー高さ＆タップ領域・横溢れ 0 を検証 |

GitHub Actions（`.github/workflows/ci.yml`）では `quality`（lint / Vitest / build）と `e2e`（Playwright Desktop + Mobile）の 2 ジョブを毎 Push / PR で並列実行しています。
