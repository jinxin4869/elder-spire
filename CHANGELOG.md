# Changelog

All notable changes to **ELDER SPIRE** are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [1.0.1] - 2027-01-02

### Changed
- **Component & Stylesheet Modularization (#177, #178, #179 / PRs #180, #181, #182)**:
  - Extracted 4 battle subcomponents (`EnemyIntentBadge`, `CombatantHpBar`, `StatusTagRow`, `BattleLogDrawer`) under `src/components/battle/`, reducing `src/components/BattleScreen.jsx` from 748 to 458 lines.
  - Extracted 4 My Page tab subcomponents (`ClassLoadoutTab`, `EndingGalleryTab`, `TruthArchiveTab`, `ProfileBackupTab`) under `src/components/mypage/`, reducing `src/components/MyPageModal.jsx` from 720 to 191 lines.
  - Split `src/styles/modals.css` (1,974 lines) into role-based stylesheets (`panels.css`, `modals.css`, `tutorial.css`, `mypage.css`, `settings.css`, `responsive.css`) while preserving exact CSS cascade order and updating `DESIGN.md`.

## [1.0.0] - 2027-01-02

### Added
- **Documentation Suite (#173)**: Added `PRODUCT.md`, `DESIGN.md`, and `CHANGELOG.md` synced with the codebase and linked from `README.md`.
- **Playwright E2E & CI Integration (#157 / PR #158)**: Added Playwright Chromium E2E test suite (`e2e/app.spec.js`) across Desktop (`1280×800`) and Mobile (`390×844`) viewports, plus the `CI/e2e` GitHub Actions job.
- **14-Track Scenario-Distinct Tone.js BGM Engine (#148, #147, #155, #166 / PRs #149, #150, #156, #167)**:
  - Lazy-loaded Tone.js synthesizer with dedicated per-scenario lead/pad/percussion voices (`organ`, `crystal`, `folkBrass`, `harpsichord`, `dreamFlute`, `harp`, `pizz`, clockwork `tick`).
  - Distinct Title and Normal Battle themes for all 5 Cthulhu Mythos scenarios, plus Camp, Mid-Boss, 15F Final Boss, and Victory tracks.
  - Real-time SAN-reactive audio modulation (lowpass cutoff, cathedral reverb boost, detune cents, vibrato wet) across `lucid` / `frayed` / `madness` tiers.
- **Settings Modal (#145 / PR #151)**: Added centralized `設定 / Settings` modal with BGM/SE volume sliders (`0–100%`), animation speed (`normal` / `fast` GSAP `timeScale(1.85)`), reduced-motion accessibility mode, and tutorial replay.
- **Battle Card Hover Enemy HP Preview (#146 / PR #152)**: Added real-time projected enemy HP reduction overlay, block depletion preview, and `撃破! / LETHAL!` indicator when hovering or focusing playable attack cards.
- **Explicit Card Rarity & Fusion Badges (#163 / PR #171)**: Distinguished Rare (`レア` / `RARE`) and Fused (`★融合` / `★ FUSED`) cards with clear labeled badges and tooltips.

### Fixed
- **Overlapping Battle/Boss BGM (#153 / PR #154)**: Replaced 64-event `Tone.Sequence` with a single `Transport.scheduleRepeat` guarded by a monotonic `playbackToken`, synchronous `transport.cancel(0)` + `position = 0`, and synth voice release.
- **Stuck Drone Note from Invalid Tone.js Sharp Notation (#159 / PR #165)**: Replaced `Fs4`/`Cs4`-style pitch strings across all tracks with Tone.js-compliant `#` notation (`F#4`/`C#4`), backed by exhaustive regex unit tests and unmuted Playwright E2E checks.
- **Mobile Portrait Layout & Tap Targets (#160, #161, #162, #164 / PRs #168, #169, #170, #172)**:
  - Prevented Grand Opening top-bar Skip button from wrapping vertically on `390px` screens.
  - Wrapped Title footer action buttons cleanly inside mobile viewport bounds.
  - Compacted in-run mobile header height (`164px` → `<= 122px`) and enlarged SAN & journal dismiss tap targets to `>= 32px`.
  - Fixed mobile Settings modal orphan wrapping, balanced desktop 5-class grid into 5 equal columns, and improved mobile subtitle line breaks.

## [0.9.0] - 2026-12-28

### Added
- **Phase L — Release Polish & Save Transfer (#135–#138, #143 / PRs #139–#142, #144)**:
  - OGP image (`1200×630`), pixel SVG favicon, and 1-click ResultScreen summary copy.
  - Non-blocking GSAP floor-ascent transition overlay, action feedback toast, and staggered turn-start hand deal animation.
  - My Page JSON save data export/import and Vite `manualChunks` code-splitting (0 chunk warnings).
  - Completed Cut 2 dark-fantasy pixel WebP illustrations for all 5 scenarios (13 WebP artworks total).
- **Phase K — High-Depth Madness Loss & Lv5 Truth Endgame Rewards (#131–#132 / PRs #133–#134)**:
  - Depth Lv3–Lv5 combat SAN 0 madness defeat (`defeatReason: 'madness'`), lethal SAN card warnings, and event SAN clamp `>= 1`.
  - Depth Lv5 Truth rewards: 2 starting relic slots, exclusive relic `Original Necronomicon`, and Class Rank 6 cap (1 pre-upgraded starter card).
- **Localization & Balance Fixes (#125, #127, #129 / PRs #126, #128, #130)**:
  - Renamed Japanese `廃棄` → `使い捨て`, fixed `{sanRestore}` placeholder interpolation via `buildCardDescParams`, and updated Heretic Priest Ultimate to restore `+15` SAN.

## [0.8.0] - 2026-12-27

### Added
- **Phase J — Mobile Portrait UX & Upgraded Cinematics (#117–#120 / PRs #121–#124)**:
  - Full mobile portrait layout (`viewport-fit=cover`, `100dvh`, safe areas, tap-to-toggle tooltips, 3×2 Abyss Depth grid).
  - 4-cut motion-comic scenario openings with NPC slide-in / speaking animations, 15F final boss HD backdrop intros & slow-mo Canvas shatter finishers, and 5-class GSAP + 60fps Canvas Ultimate cut-ins.
- **Phase I — Motion-Comic Artwork & Per-Scenario Truth Archive**:
  - High-detail dark-fantasy pixel WebP illustrations paired with GSAP camera choreography, transparent Canvas particles, and typewriter subtitles.
  - Expanded Abyss Truth Archive to 25 scenario-specific fragments (`5 scenarios × 5 depths`) and streamlined into standard expedition mode.

## [0.5.0] - 2026-12-25

### Added
- **Phase D–H — 5 Lovecraft Scenarios, 5 Investigator Classes, My Page & Ascension**:
  - Added 4 Lovecraft scenarios (5 total) with 15 unique 20×20 stage bosses (zero boss repeats), 10 inter-stage NPCs, 15 scenario-specific A/B/C endings, and 4 scenario-specific relics.
  - Added Heretic Priest & Detective classes (5 classes / 55 cards / 14 titles), My Page progression (Class Ranks, starter card swaps, starting relics), separate-slot Camp Rune Fusion, Deck Cap 18 swap UI, Abyss Depth Lv0–Lv5, Boss Mythos Dread (`-40%`), Spotlight 6-step Tutorial, and Grand Opening ledger signing.

## [0.1.0] - 2026-12-22

### Added
- **Initial MVP & Waves 1–4**:
  - Pure JavaScript ES2022 + React 19 + Vite 6 roguelike deck-builder core (`src/engine/`, `src/data/`, `src/components/`).
  - 3 initial investigator classes (Warrior, Occultist, Warden), 15-floor tower combat, Awakening gauge & Ultimates, 16×16 multi-frame pixel avatars with 5 color palettes, SAN system, relics, auto-save resume, analytics, compendium, titles, bilingual JP/EN UI, Vitest suite, and GitHub Actions CI.
