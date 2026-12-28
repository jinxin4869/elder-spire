import { useEffect, useRef, useState } from 'react';
import { CLASS_LIST } from '../data/classes.js';
import { AVATAR_PALETTES, DEFAULT_PALETTE_ID } from '../data/palettes.js';
import { DEFAULT_SCENARIO_ID, SCENARIO_LIST } from '../data/scenarios.js';
import {
  ABYSS_DEPTH_LEVELS,
  getAbyssDepthModifiers,
  getMaxUnlockedAbyssDepth,
} from '../engine/ascension.js';
import { getDailyKey } from '../engine/daily.js';
import {
  ENDING_IDS,
  ENDING_ROUTE_CODES,
  getScenarioUnlockedEndings,
} from '../engine/ending.js';
import { getClassRank } from '../engine/progression.js';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';
import PixelSprite from './PixelSprite.jsx';

function StatBars({ value }) {
  return (
    <span className="stat-pips" aria-label={`${value}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`stat-pip ${i <= value ? 'filled' : ''}`} />
      ))}
    </span>
  );
}

export default function TitleScreen({
  lang,
  lifetimeStats,
  savedRun = null,
  onStart,
  onResume,
  onDiscardSave,
  onOpenAnalytics,
  onOpenCompendium,
  onOpenTitles,
  onOpenMyPage,
  onReplayGrandIntro,
}) {
  const [playerName, setPlayerName] = useState(() => lifetimeStats.profileName || '');
  const [selectedClass, setSelectedClass] = useState('warrior');
  const [colorTheme, setColorTheme] = useState(DEFAULT_PALETTE_ID);
  const [mode, setMode] = useState('normal');
  const [scenarioId, setScenarioId] = useState(DEFAULT_SCENARIO_ID);
  const [abyssDepth, setAbyssDepth] = useState(0);
  const [previewAnim, setPreviewAnim] = useState('idle');
  const previewTimerRef = useRef(null);
  const todayKey = getDailyKey();
  const todayBest = lifetimeStats.dailyScores?.[todayKey] || 0;
  const maxUnlockedDepth = getMaxUnlockedAbyssDepth(lifetimeStats);
  const effectiveDepth = mode === 'daily' ? 0 : Math.min(abyssDepth, maxUnlockedDepth);
  const activeDepthMod = getAbyssDepthModifiers(effectiveDepth);

  useEffect(() => {
    if (lifetimeStats.profileName) {
      setPlayerName(lifetimeStats.profileName);
    }
  }, [lifetimeStats.profileName]);

  useEffect(
    () => () => {
      if (previewTimerRef.current) clearTimeout(previewTimerRef.current);
    },
    []
  );

  const handleSelectClass = (classId) => {
    setSelectedClass(classId);
    setPreviewAnim('attack');
    if (previewTimerRef.current) clearTimeout(previewTimerRef.current);
    previewTimerRef.current = setTimeout(() => {
      setPreviewAnim('idle');
    }, 460);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onStart({
      playerName: playerName.trim() || t(lang, 'title.defaultName'),
      classId: selectedClass,
      colorTheme,
      mode,
      scenarioId,
      abyssDepth: effectiveDepth,
    });
  };

  return (
    <main className="screen title-screen">
      <section className="hero-banner">
        <div className="hero-sprites-showcase">
          <PixelSprite name="avatar_of_cthulhu" size={88} anim="float" />
        </div>
        <h1 className="game-title">{t(lang, 'app.title')}</h1>
        <p className="game-subtitle">{t(lang, 'app.subtitle')}</p>
        <p className="game-prologue">{t(lang, 'app.prologue')}</p>
      </section>

      {savedRun && (
        <section className="resume-banner">
          <div className="resume-info">
            <PixelSprite
              name={savedRun.player.sprite}
              size={48}
              anim="still"
              colorTheme={savedRun.player.colorTheme}
            />
            <div>
              <strong>{t(lang, 'title.resumeTitle')}</strong>
              <p>
                {savedRun.player.name || t(lang, 'title.defaultName')} ·{' '}
                {t(lang, `classes.${savedRun.player.classId}.name`)} · {savedRun.floor}F (HP{' '}
                {savedRun.screen === 'battle' && savedRun.battle
                  ? savedRun.battle.player.hp
                  : savedRun.player.hp}
                /{savedRun.player.maxHp})
              </p>
            </div>
          </div>
          <div className="resume-actions">
            <button type="button" className="pixel-btn btn-primary" onClick={onResume}>
              {t(lang, 'title.resumeBtn')}
            </button>
            <button type="button" className="pixel-btn btn-sm btn-ghost" onClick={onDiscardSave}>
              {t(lang, 'title.discardSave')}
            </button>
          </div>
        </section>
      )}

      <form className="setup-panel" onSubmit={handleSubmit}>
        <div className="name-field">
          <label htmlFor="player-name">{t(lang, 'title.nameLabel')}</label>
          <input
            id="player-name"
            type="text"
            maxLength={18}
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder={t(lang, 'title.namePlaceholder')}
            className="pixel-input"
          />
        </div>

        <div className="class-picker">
          <h2 className="section-heading">{t(lang, 'title.selectClass')}</h2>
          <div className="class-grid">
            {CLASS_LIST.map((cls) => {
              const active = selectedClass === cls.id;
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => handleSelectClass(cls.id)}
                  className={`class-card ${active ? 'is-selected' : ''}`}
                  style={{ '--class-accent': cls.accent }}
                >
                  <div className="class-card-head">
                    <PixelSprite
                      name={cls.sprite}
                      size={80}
                      anim={active ? previewAnim : 'still'}
                      colorTheme={colorTheme}
                    />
                    <div className="class-card-titles">
                      <span className="class-name">{t(lang, `classes.${cls.id}.name`)}</span>
                      <span className="class-role">{t(lang, `classes.${cls.id}.role`)}</span>
                      <span className="class-hp">
                        HP {cls.maxHp} · Rank {getClassRank(lifetimeStats.classXp?.[cls.id] || 0).rank}
                      </span>
                    </div>
                  </div>

                  <p className="class-desc">{t(lang, `classes.${cls.id}.desc`)}</p>

                  <div className="class-ratings">
                    <div>
                      <span>{t(lang, 'title.statAttack')}</span>
                      <StatBars value={cls.ratings.attack} />
                    </div>
                    <div>
                      <span>{t(lang, 'title.statDefense')}</span>
                      <StatBars value={cls.ratings.defense} />
                    </div>
                    <div>
                      <span>{t(lang, 'title.statMagic')}</span>
                      <StatBars value={cls.ratings.magic} />
                    </div>
                  </div>

                  <div className="class-ultimate">
                    <span>{t(lang, 'title.ultimateLabel')}:</span>{' '}
                    <strong>{t(lang, `cards.${cls.ultimateCardId}.name`)}</strong>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="palette-picker">
          <span className="section-heading">{t(lang, 'title.selectPalette')}</span>
          <div className="palette-swatches" role="radiogroup" aria-label={t(lang, 'title.selectPalette')}>
            {AVATAR_PALETTES.map((item) => {
              const selected = colorTheme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`palette-swatch ${selected ? 'is-selected' : ''}`}
                  onClick={() => setColorTheme(item.id)}
                >
                  <span className="swatch-dot" style={{ background: item.swatch }} />
                  <span>{t(lang, `palettes.${item.id}`)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mode-picker">
          <span className="section-heading">{t(lang, 'daily.modeLabel')}</span>
          <div className="mode-toggle" role="radiogroup" aria-label={t(lang, 'daily.modeLabel')}>
            <button
              type="button"
              role="radio"
              aria-checked={mode === 'normal'}
              className={`palette-swatch ${mode === 'normal' ? 'is-selected' : ''}`}
              onClick={() => setMode('normal')}
            >
              <span className="icon-label">
                <PixelIcon name="sword" size={14} />
                <span>{t(lang, 'daily.normalMode')}</span>
              </span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={mode === 'daily'}
              className={`palette-swatch ${mode === 'daily' ? 'is-selected' : ''}`}
              onClick={() => setMode('daily')}
            >
              <span className="icon-label">
                <PixelIcon name="moon" size={14} />
                <span>
                  {t(lang, 'daily.dailyMode')} ({todayKey})
                  {todayBest > 0 ? ` · BEST ${todayBest}` : ''}
                </span>
              </span>
            </button>
          </div>
        </div>

        <div className="scenario-picker">
          <span className="section-heading">{t(lang, 'scenarios.selectHeading')}</span>
          <div
            className="scenario-grid"
            role="radiogroup"
            aria-label={t(lang, 'scenarios.selectHeading')}
          >
            {SCENARIO_LIST.map((sc) => {
              const selected = scenarioId === sc.id;
              const clearedRoutes = new Set(getScenarioUnlockedEndings(lifetimeStats, sc.id));
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={mode === 'daily'}
                  className={`scenario-card ${selected ? 'is-selected' : ''}`}
                  style={{ '--scenario-accent': sc.accent }}
                  onClick={() => setScenarioId(sc.id)}
                >
                  <div className="scenario-card-top">
                    <span className="icon-label">
                      <PixelIcon name={sc.icon} size={15} />
                      <strong>{t(lang, `scenarios.${sc.id}.title`)}</strong>
                    </span>
                    <span className="scenario-diff">
                      {'★'.repeat(sc.difficulty)}
                    </span>
                  </div>
                  <p className="scenario-card-desc">{t(lang, `scenarios.${sc.id}.summary`)}</p>
                  <div className="scenario-routes-row" aria-label={t(lang, 'scenarios.clearedRoutes')}>
                    {ENDING_IDS.map((endId) => {
                      const code = ENDING_ROUTE_CODES[endId];
                      const cleared = clearedRoutes.has(endId);
                      return (
                        <span
                          key={endId}
                          className={`scenario-route-chip route-${code.toLowerCase()} ${
                            cleared ? 'is-cleared' : ''
                          }`}
                        >
                          END {code}
                        </span>
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="abyss-depth-picker">
          <div className="abyss-depth-head">
            <span className="section-heading icon-label">
              <PixelIcon name="skull" size={14} />
              <span>{t(lang, 'ascension.heading')}</span>
            </span>
            <span className="abyss-depth-status">
              {maxUnlockedDepth === 0
                ? t(lang, 'ascension.lockedHint')
                : t(lang, 'ascension.summary', {
                    level: effectiveDepth,
                    hpPct: Math.round((activeDepthMod.enemyHpMult - 1) * 100),
                    str: activeDepthMod.enemyStartStr,
                    xpPct: activeDepthMod.xpBonusPct,
                  })}
            </span>
          </div>
          <div
            className="abyss-depth-row"
            role="radiogroup"
            aria-label={t(lang, 'ascension.heading')}
          >
            {ABYSS_DEPTH_LEVELS.map((lv) => {
              const unlocked = lv.level <= maxUnlockedDepth;
              const selected = effectiveDepth === lv.level;
              return (
                <button
                  key={lv.level}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={mode === 'daily' || !unlocked}
                  className={`abyss-depth-btn ${selected ? 'is-selected' : ''} ${
                    !unlocked ? 'is-locked' : ''
                  }`}
                  onClick={() => setAbyssDepth(lv.level)}
                >
                  <span className="icon-label">
                    {!unlocked && <PixelIcon name="lock" size={11} />}
                    <strong>Lv {lv.level}</strong>
                  </span>
                  <span className="abyss-depth-sub">
                    {lv.level === 0 ? t(lang, 'ascension.standard') : `XP +${lv.xpBonusPct}%`}
                  </span>
                </button>
              );
            })}
          </div>
          {effectiveDepth > 0 && (
            <p className="abyss-depth-desc">
              {t(lang, `ascension.levels.${effectiveDepth}`)}
            </p>
          )}
          <div className="abyss-depth-lore-box">
            <div className="abyss-depth-lore-head">
              <span className="icon-label">
                <PixelIcon name="eye" size={12} />
                <strong>{t(lang, `ascension.lore.${effectiveDepth}.title`)}</strong>
              </span>
              {effectiveDepth > 0 && (
                <span
                  className={`abyss-truth-chip ${
                    (lifetimeStats.maxAbyssDepthCleared || 0) >= effectiveDepth
                      ? 'is-cleared'
                      : 'is-unclaimed'
                  }`}
                >
                  {(lifetimeStats.maxAbyssDepthCleared || 0) >= effectiveDepth
                    ? t(lang, 'ascension.truthUnlockedBadge', { level: effectiveDepth })
                    : t(lang, 'ascension.truthLockedBadge', { level: effectiveDepth })}
                </span>
              )}
            </div>
            <p className="abyss-depth-lore-body">
              {t(lang, `ascension.lore.${effectiveDepth}.body`)}
            </p>
          </div>
        </div>

        <div className="start-action">
          <button type="submit" className="pixel-btn btn-primary btn-lg">
            {t(lang, 'title.startRun')}
          </button>
        </div>
      </form>

      <section className="lifetime-strip">
        <span className="lifetime-label">{t(lang, 'title.bestRecord')}</span>
        <div className="lifetime-metrics">
          <span>
            {t(lang, 'title.runs')}: <strong>{lifetimeStats.totalRuns}</strong>
          </span>
          <span>
            {t(lang, 'title.clears')}: <strong>{lifetimeStats.totalClears}</strong>
          </span>
          <span>
            {t(lang, 'title.bestFloor')}: <strong>{lifetimeStats.bestFloor}F</strong>
          </span>
          {onOpenMyPage && (
            <button
              type="button"
              className="pixel-btn btn-sm btn-primary icon-label"
              onClick={onOpenMyPage}
            >
              <PixelIcon name="crown" size={14} />
              <span>{t(lang, 'mypage.openBtn')}</span>
            </button>
          )}
          {onOpenAnalytics && (
            <button type="button" className="pixel-btn btn-sm icon-label" onClick={onOpenAnalytics}>
              <PixelIcon name="chart" size={14} />
              <span>{t(lang, 'analytics.openBtn')}</span>
            </button>
          )}
          {onOpenCompendium && (
            <button type="button" className="pixel-btn btn-sm icon-label" onClick={onOpenCompendium}>
              <PixelIcon name="book" size={14} />
              <span>{t(lang, 'compendium.openBtn')}</span>
            </button>
          )}
          {onOpenTitles && (
            <button type="button" className="pixel-btn btn-sm icon-label" onClick={onOpenTitles}>
              <PixelIcon name="medal" size={14} />
              <span>{t(lang, 'titlesModal.openBtn')}</span>
            </button>
          )}
          {onReplayGrandIntro && (
            <button
              type="button"
              className="pixel-btn btn-sm btn-ghost icon-label"
              onClick={onReplayGrandIntro}
            >
              <PixelIcon name="scroll" size={14} />
              <span>{t(lang, 'grandIntro.replayShortBtn')}</span>
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
