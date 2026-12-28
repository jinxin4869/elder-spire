import { useState } from 'react';
import { DEFAULT_SCENARIO_ID } from '../data/scenarios.js';
import { TOTAL_FLOORS } from '../data/stages.js';
import { getTruthFragmentCopyKeys } from '../engine/ascension.js';
import { getEndingCopyKeys, resolveEnding } from '../engine/ending.js';
import { MAX_SANITY } from '../engine/sanity.js';
import { calculateRunScore, formatRunShareText } from '../engine/score.js';
import { getDamageBreakdown } from '../engine/stats.js';
import { t } from '../i18n/index.js';
import MotionSceneStage from './MotionSceneStage.jsx';
import PixelIcon from './PixelIcon.jsx';
import PixelSprite from './PixelSprite.jsx';

export default function ResultScreen({
  lang,
  run,
  newlyUnlockedTitles = [],
  newlyUnlockedTruthLevels = [],
  xpGained = 0,
  onOpenTrueArchive = null,
  onRetry,
  onBackToTitle,
}) {
  const [copiedShare, setCopiedShare] = useState(false);
  const isVictory = run.outcome === 'victory';
  const isMadnessDefeat = !isVictory && run.defeatReason === 'madness';
  const breakdown = getDamageBreakdown(run.stats);
  const displayName = run.player.name || t(lang, 'title.defaultName');
  const finalSanity = run.player.sanity ?? MAX_SANITY;
  const scenarioId = run.scenarioId || DEFAULT_SCENARIO_ID;
  const ending = resolveEnding({
    outcome: run.outcome,
    sanity: finalSanity,
    classId: run.player.classId,
    scenarioId,
  });
  const endingCopy = ending ? getEndingCopyKeys(ending.scenarioId, ending.id) : null;
  const score = calculateRunScore({
    floorReached: run.floor,
    victory: isVictory,
    remainingHp: run.player.hp,
    totalTurns: run.stats.totalTurns,
    totalDamageDealt: run.stats.totalDamageDealt,
  });

  const handleCopyShare = async () => {
    const text = formatRunShareText({
      lang,
      victory: isVictory,
      defeatReason: run.defeatReason || 'hp',
      scenarioTitle: t(lang, `scenarios.${scenarioId}.title`),
      className: t(lang, `classes.${run.player.classId}.name`),
      abyssDepth: run.abyssDepth || 0,
      floorReached: run.floor,
      finalSanity,
      score,
      endingBadge: ending ? t(lang, `endings.${ending.id}.badge`) : '',
      endingTitle: endingCopy ? t(lang, endingCopy.titleKey) : '',
    });

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2400);
    } catch {
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2400);
    }
  };

  return (
    <main className="screen result-screen">
      <div className={`panel-box result-panel ${isVictory ? 'is-victory' : 'is-defeat'}`}>
        <div className="result-sprite">
          <PixelSprite
            name={isVictory ? run.player.sprite : 'avatar_of_cthulhu'}
            size={96}
            anim="idle"
            colorTheme={isVictory ? run.player.colorTheme : undefined}
          />
        </div>

        <h2 className="panel-title">
          {run.abyssDepth > 0 && (
            <span className="daily-chip depth-chip">
              {t(lang, 'ascension.badge', { level: run.abyssDepth })}
            </span>
          )}{' '}
          {isVictory
            ? t(lang, 'result.victoryTitle')
            : isMadnessDefeat
              ? t(lang, 'result.madnessDefeatTitle')
              : t(lang, 'result.defeatTitle')}
        </h2>
        <p className="panel-subtitle">
          {isVictory
            ? t(lang, 'result.victorySub', { name: displayName })
            : isMadnessDefeat
              ? t(lang, 'result.madnessDefeatSub', { name: displayName, floor: run.floor })
              : t(lang, 'result.defeatSub', { name: displayName, floor: run.floor })}
        </p>

        {ending && endingCopy && (
          <section className={`ending-chronicle-box ending-${ending.tone}`}>
            <div className="ending-cinema-frame">
              <div className="ending-cinema-bar" aria-hidden="true" />
              <MotionSceneStage
                sceneKey={ending.scenarioId}
                cutIndex={0}
                mood={ending.tier}
                className="ending-cinema-canvas"
              />
              <div className="ending-cinema-bar" aria-hidden="true" />
            </div>
            <div className="ending-badge-row">
              <span className="ending-scenario-chip">
                {t(lang, `scenarios.${ending.scenarioId}.title`)}
              </span>
              <span className={`ending-badge badge-${ending.tone} icon-label`}>
                <PixelIcon name={ending.icon} size={14} />
                <span>{t(lang, `endings.${ending.id}.badge`)}</span>
              </span>
              <strong className="ending-title">{t(lang, endingCopy.titleKey)}</strong>
            </div>
            <p className="ending-epilogue">
              {t(lang, endingCopy.epilogueKey, {
                name: displayName,
                sanity: finalSanity,
              })}
            </p>
            <p className="ending-class-postscript">
              {t(lang, `endings.classPostscript.${run.player.classId}.${ending.tier}`, {
                name: displayName,
              })}
            </p>
          </section>
        )}

        {newlyUnlockedTruthLevels.length > 0 && (
          <div className="unlocked-truth-banner" role="status">
            <strong className="icon-label">
              <PixelIcon name="eye" size={15} />
              <span>
                {t(lang, 'truthArchive.newlyUnlocked')}（
                {t(lang, `scenarios.${scenarioId}.title`)}）
              </span>
            </strong>
            <ul className="unlocked-truth-list">
              {newlyUnlockedTruthLevels.map((lv) => {
                const { titleKey, bodyKey } = getTruthFragmentCopyKeys(scenarioId, lv);
                return (
                  <li key={lv}>
                    <strong>
                      Lv {lv} · {t(lang, titleKey)}
                    </strong>
                    <span>{t(lang, bodyKey)}</span>
                  </li>
                );
              })}
            </ul>
            {newlyUnlockedTruthLevels.includes(5) && (
              <p className="loadout-active-desc">
                <strong>{t(lang, 'truthArchive.lv5RewardsLabel')}:</strong>{' '}
                {t(lang, 'truthArchive.lv5RewardsBody')}
              </p>
            )}
            {newlyUnlockedTruthLevels.includes(5) && onOpenTrueArchive && (
              <div className="unlocked-truth-actions">
                <button
                  type="button"
                  className="pixel-btn btn-sm btn-primary icon-label"
                  onClick={onOpenTrueArchive}
                >
                  <PixelIcon name="stars" size={13} />
                  <span>{t(lang, 'truthArchive.watchTrueArchive')}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {newlyUnlockedTitles.length > 0 && (
          <div className="unlocked-titles-banner" role="status">
            <strong className="icon-label">
              <PixelIcon name="medal" size={15} />
              <span>{t(lang, 'titlesModal.newlyUnlocked')}</span>
            </strong>
            <div className="unlocked-titles-chips">
              {newlyUnlockedTitles.map((titleId) => (
                <span key={titleId} className="unlocked-title-chip">
                  《{t(lang, `titles.${titleId}.name`)}》
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="result-stats-grid">
          <div className="metric-card">
            <span>{t(lang, 'result.floorReached')}</span>
            <strong>
              {run.floor}F / {TOTAL_FLOORS}F
            </strong>
          </div>
          <div className="metric-card">
            <span>{t(lang, 'result.totalTurns')}</span>
            <strong>{run.stats.totalTurns}</strong>
          </div>
          <div className="metric-card">
            <span>{t(lang, 'result.totalDamage')}</span>
            <strong>{run.stats.totalDamageDealt}</strong>
          </div>
          <div className="metric-card">
            <span>{t(lang, 'result.totalBlock')}</span>
            <strong>{run.stats.totalBlockGained}</strong>
          </div>
          <div className="metric-card">
            <span>SAN</span>
            <strong>
              {finalSanity} / {MAX_SANITY}
            </strong>
          </div>
          <div className="metric-card">
            <span>{t(lang, 'result.score')}</span>
            <strong>{score}</strong>
          </div>
          {xpGained > 0 && (
            <div className="metric-card">
              <span>{t(lang, 'mypage.xpEarned')}</span>
              <strong>+{xpGained} XP</strong>
            </div>
          )}
        </div>

        <section className="damage-breakdown">
          <h3>{t(lang, 'result.damageSources')}</h3>
          {breakdown.length === 0 ? (
            <p className="empty-note">{t(lang, 'result.noDamageData')}</p>
          ) : (
            <ul className="damage-list">
              {breakdown.slice(0, 6).map((row) => (
                <li key={row.cardId} className="damage-row">
                  <div className="damage-row-top">
                    <span className="damage-card-name">
                      {t(lang, `cards.${row.cardId}.name`)}
                    </span>
                    <span className="damage-card-meta">
                      {t(lang, 'result.uses', { count: row.plays })} ·{' '}
                      <strong>{row.damageDealt}</strong> ({row.share}%)
                    </span>
                  </div>
                  <div className="damage-bar-track">
                    <div className="damage-bar-fill" style={{ width: `${row.share}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="result-actions">
          <button type="button" className="pixel-btn btn-primary" onClick={onRetry}>
            {t(lang, 'result.playAgain')}
          </button>
          <button type="button" className="pixel-btn btn-ghost icon-label" onClick={handleCopyShare}>
            <PixelIcon name={copiedShare ? 'check' : 'scroll'} size={13} />
            <span>
              {copiedShare ? t(lang, 'result.shareCopied') : t(lang, 'result.shareCopy')}
            </span>
          </button>
          <button type="button" className="pixel-btn btn-ghost" onClick={onBackToTitle}>
            {t(lang, 'result.backToTitle')}
          </button>
        </div>
      </div>
    </main>
  );
}
