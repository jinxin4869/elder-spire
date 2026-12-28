import { useEffect, useState } from 'react';
import { resolveCard } from '../data/cards.js';
import { CLASS_LIST } from '../data/classes.js';
import { RELIC_IDS, RELICS } from '../data/relics.js';
import { DEFAULT_SCENARIO_ID, SCENARIO_LIST } from '../data/scenarios.js';
import {
  ABYSS_TRUTH_LEVELS,
  getScenarioTruthProgress,
  getTruthFragmentCopyKeys,
  isTrueArchiveUnlocked,
} from '../engine/ascension.js';
import { buildCardDescParams, resolveCardArtIcon } from '../engine/cardText.js';
import {
  ENDING_IDS,
  getEndingCopyKeys,
  getScenarioEndingProgress,
} from '../engine/ending.js';
import {
  CLASS_RANK_BONUSES,
  CLASS_SWAP_OPTIONS,
  computeProgressionModifiers,
  getClassRank,
} from '../engine/progression.js';
import { exportLifetimeStatsCode } from '../engine/stats.js';
import { t } from '../i18n/index.js';
import HoverTooltip from './HoverTooltip.jsx';
import PixelIcon from './PixelIcon.jsx';
import PixelSprite from './PixelSprite.jsx';

const ENDING_META = {
  lucid_dawn: { icon: 'sparkle', reqKey: 'mypage.endReqLucid' },
  frayed_whisper: { icon: 'wave', reqKey: 'mypage.endReqFrayed' },
  madness_ascension: { icon: 'eye', reqKey: 'mypage.endReqMadness' },
};

export default function MyPageModal({
  lang,
  lifetimeStats,
  onUpdateLoadout,
  onUpdateProfileName,
  onImportStats,
  onReplayEnding,
  onReplayTrueArchive,
  onReplayGrandIntro,
  onOpenAnalytics,
  onOpenCompendium,
  onOpenTitles,
  onClose,
}) {
  const [tab, setTab] = useState('classes');
  const [selectedClass, setSelectedClass] = useState('warrior');
  const [selectedEndingScenario, setSelectedEndingScenario] = useState(DEFAULT_SCENARIO_ID);
  const [selectedTruthScenario, setSelectedTruthScenario] = useState(DEFAULT_SCENARIO_ID);
  const [tooltip, setTooltip] = useState(null);
  const [backupCode, setBackupCode] = useState('');
  const [backupStatus, setBackupStatus] = useState(null);

  const handleExportBackup = async () => {
    const code = exportLifetimeStatsCode(lifetimeStats);
    setBackupCode(code);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      }
      setBackupStatus({ kind: 'ok', key: 'mypage.backupExported' });
    } catch {
      setBackupStatus({ kind: 'ok', key: 'mypage.backupExported' });
    }
  };

  const handleImportBackup = () => {
    if (!onImportStats) return;
    const res = onImportStats(backupCode);
    if (res?.ok) {
      setBackupStatus({ kind: 'ok', key: 'mypage.backupImported' });
    } else {
      setBackupStatus({ kind: 'error', key: 'mypage.backupInvalid' });
    }
  };

  const showRelicTooltip = (relicId, el) => {
    setTooltip({
      kind: 'relic',
      id: relicId,
      icon: RELICS[relicId]?.icon,
      title: t(lang, `relics.${relicId}.name`),
      desc: t(lang, `relics.${relicId}.desc`),
      rect: el?.getBoundingClientRect?.() || null,
    });
  };

  const showCardTooltip = (cardId, el) => {
    const resolved = resolveCard({ cardId, upgraded: false });
    setTooltip({
      kind: 'card',
      id: cardId,
      icon: resolveCardArtIcon(resolved),
      title: t(lang, `cards.${cardId}.name`),
      badge: `${resolved.cost} ${t(lang, 'battle.energy')}`,
      desc: t(lang, `cards.${cardId}.desc`, buildCardDescParams(resolved)),
      rect: el?.getBoundingClientRect?.() || null,
    });
  };

  const hideTooltip = () => setTooltip(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const truthUnlocked = isTrueArchiveUnlocked(lifetimeStats);
  const rankInfo = getClassRank(lifetimeStats.classXp?.[selectedClass] || 0, { truthUnlocked });
  const mods = computeProgressionModifiers(selectedClass, lifetimeStats);
  const perks = CLASS_RANK_BONUSES[selectedClass];

  const handleToggleStartingRelic = (relicId) => {
    const currentIds = mods.startingRelicIds || [];
    if (mods.maxRelicSlots <= 1) {
      onUpdateLoadout(selectedClass, {
        startingRelicId: relicId,
        startingRelicIds: relicId ? [relicId] : [],
      });
      return;
    }
    if (!relicId) {
      onUpdateLoadout(selectedClass, { startingRelicId: null, startingRelicIds: [] });
      return;
    }
    let nextIds;
    if (currentIds.includes(relicId)) {
      nextIds = currentIds.filter((id) => id !== relicId);
    } else if (currentIds.length < mods.maxRelicSlots) {
      nextIds = [...currentIds, relicId];
    } else {
      nextIds = [...currentIds.slice(1), relicId];
    }
    onUpdateLoadout(selectedClass, {
      startingRelicId: nextIds[0] || null,
      startingRelicIds: nextIds,
    });
  };
  const swapConfig = CLASS_SWAP_OPTIONS[selectedClass];
  const endingProgress = getScenarioEndingProgress(lifetimeStats);
  const activeScenarioUnlocked = new Set(
    endingProgress.byScenario[selectedEndingScenario] || []
  );
  const truthProgress = getScenarioTruthProgress(lifetimeStats);
  const activeTruthUnlocked = new Set(truthProgress.byScenario[selectedTruthScenario] || []);
  const trueArchiveReady = isTrueArchiveUnlocked(lifetimeStats);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="panel-box modal-box mypage-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="icon-label">
            <PixelIcon name="crown" size={18} />
            <span>{t(lang, 'mypage.title')}</span>
          </h2>
          <button type="button" className="pixel-btn btn-sm" onClick={onClose}>
            {t(lang, 'deckModal.close')}
          </button>
        </div>

        <div className="pile-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'classes'}
            className={`pixel-btn btn-sm icon-label ${tab === 'classes' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setTab('classes')}
          >
            <PixelIcon name="sword" size={13} />
            <span>{t(lang, 'mypage.tabClasses')}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'endings'}
            className={`pixel-btn btn-sm icon-label ${tab === 'endings' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setTab('endings')}
          >
            <PixelIcon name="scroll" size={13} />
            <span>
              {t(lang, 'mypage.tabEndings', {
                unlocked: endingProgress.totalUnlocked,
                total: endingProgress.totalPossible,
              })}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'truth'}
            className={`pixel-btn btn-sm icon-label ${tab === 'truth' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setTab('truth')}
          >
            <PixelIcon name="eye" size={13} />
            <span>
              {t(lang, 'truthArchive.tabLabel', {
                unlocked: truthProgress.totalUnlocked,
                total: truthProgress.totalPossible,
              })}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'profile'}
            className={`pixel-btn btn-sm icon-label ${tab === 'profile' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setTab('profile')}
          >
            <PixelIcon name="medal" size={13} />
            <span>{t(lang, 'mypage.tabProfile')}</span>
          </button>
        </div>

        {tab === 'classes' && (
          <section className="mypage-section">
            <div className="mypage-class-tabs">
              {CLASS_LIST.map((cls) => {
                const info = getClassRank(lifetimeStats.classXp?.[cls.id] || 0, { truthUnlocked });
                return (
                  <button
                    key={cls.id}
                    type="button"
                    className={`mypage-class-pill ${selectedClass === cls.id ? 'is-selected' : ''}`}
                    onClick={() => setSelectedClass(cls.id)}
                  >
                    <PixelSprite name={cls.sprite} size={36} anim="still" />
                    <div>
                      <strong>{t(lang, `classes.${cls.id}.name`)}</strong>
                      <span>Rank {info.rank}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mypage-rank-panel">
              <div className="mypage-rank-head">
                <strong>
                  {t(lang, `classes.${selectedClass}.name`)} · Rank {rankInfo.rank}
                </strong>
                <span>
                  {rankInfo.isMax
                    ? t(lang, 'mypage.rankMax', { xp: rankInfo.xp })
                    : `XP ${rankInfo.xp} / ${rankInfo.nextRankXp}`}
                </span>
              </div>
              <div className="awakening-track">
                <div className="awakening-fill" style={{ width: `${rankInfo.progressPct}%` }} />
              </div>

              <ul className="mypage-perk-list">
                <li className={rankInfo.rank >= 2 ? 'is-unlocked' : 'is-locked'}>
                  <span>Rank 2</span>
                  <span>{t(lang, 'mypage.perkHp', { value: perks.rank2Hp })}</span>
                </li>
                <li className={mods.swapUnlocked ? 'is-unlocked' : 'is-locked'}>
                  <span>Rank 3 / 1 Clear</span>
                  <span>{t(lang, 'mypage.perkSwap')}</span>
                </li>
                <li className={rankInfo.rank >= 4 ? 'is-unlocked' : 'is-locked'}>
                  <span>Rank 4</span>
                  <span>
                    {t(lang, 'mypage.perkRank4', {
                      hp: perks.rank4Hp,
                      awakening: perks.rank4Awakening,
                    })}
                  </span>
                </li>
                <li className={mods.relicSlotUnlocked ? 'is-unlocked' : 'is-locked'}>
                  <span>Rank 5 / 2 Clears</span>
                  <span>{t(lang, 'mypage.perkRelic')}</span>
                </li>
                <li className={mods.starterUpgradeBonus ? 'is-unlocked' : 'is-locked'}>
                  <span>Rank 6 · Lv5 Truth</span>
                  <span>{t(lang, 'mypage.perkRank6')}</span>
                </li>
              </ul>
            </div>

            <div className="mypage-loadout-grid">
              <div className="mypage-loadout-box">
                <h4>{t(lang, 'mypage.loadoutSwapTitle')}</h4>
                {!mods.swapUnlocked ? (
                  <p className="empty-note">{t(lang, 'mypage.loadoutSwapLocked')}</p>
                ) : (
                  <div className="loadout-choice-row">
                    <button
                      type="button"
                      className={`pixel-btn btn-sm ${
                        !mods.starterSwapCardId ? 'btn-primary' : 'btn-ghost'
                      }`}
                      onClick={() =>
                        onUpdateLoadout(selectedClass, { starterSwapCardId: null })
                      }
                    >
                      {t(lang, 'mypage.loadoutDefault')}
                    </button>
                    {swapConfig.choices.map((cardId) => (
                      <button
                        key={cardId}
                        type="button"
                        className={`pixel-btn btn-sm ${
                          mods.starterSwapCardId === cardId ? 'btn-primary' : 'btn-ghost'
                        }`}
                        onMouseEnter={(e) => showCardTooltip(cardId, e.currentTarget)}
                        onMouseLeave={hideTooltip}
                        onFocus={(e) => showCardTooltip(cardId, e.currentTarget)}
                        onBlur={hideTooltip}
                        onClick={() =>
                          onUpdateLoadout(selectedClass, { starterSwapCardId: cardId })
                        }
                      >
                        {t(lang, `cards.${cardId}.name`)}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mypage-loadout-box">
                <h4>
                  {t(lang, 'mypage.loadoutRelicTitle')}{' '}
                  {mods.relicSlotUnlocked && (
                    <span className="pill">
                      {t(lang, 'mypage.loadoutRelicSlotBadge', {
                        selected: mods.startingRelicIds.length,
                        max: mods.maxRelicSlots,
                      })}
                    </span>
                  )}
                </h4>
                {!mods.relicSlotUnlocked ? (
                  <p className="empty-note">{t(lang, 'mypage.loadoutRelicLocked')}</p>
                ) : (
                  <>
                    <p className="upgrade-count-meta">
                      {mods.truthUnlocked
                        ? t(lang, 'mypage.loadoutRelicTruthActive')
                        : t(lang, 'mypage.loadoutRelicTruthHint')}
                    </p>
                    <div className="loadout-choice-row">
                      <button
                        type="button"
                        className={`pixel-btn btn-sm ${
                          mods.startingRelicIds.length === 0 ? 'btn-primary' : 'btn-ghost'
                        }`}
                        onMouseEnter={hideTooltip}
                        onClick={() => handleToggleStartingRelic(null)}
                      >
                        {t(lang, 'mypage.loadoutNone')}
                      </button>
                      {RELIC_IDS.map((relicId) => {
                        const relicDef = RELICS[relicId];
                        const lockedByTruth = Boolean(
                          relicDef.requiresTruthClear && !mods.truthUnlocked
                        );
                        const isPicked = mods.startingRelicIds.includes(relicId);
                        return (
                          <button
                            key={relicId}
                            type="button"
                            disabled={lockedByTruth}
                            className={`pixel-btn btn-sm icon-label ${
                              isPicked ? 'btn-primary' : 'btn-ghost'
                            }`}
                            onMouseEnter={(e) => showRelicTooltip(relicId, e.currentTarget)}
                            onMouseLeave={hideTooltip}
                            onFocus={(e) => showRelicTooltip(relicId, e.currentTarget)}
                            onBlur={hideTooltip}
                            onClick={() => !lockedByTruth && handleToggleStartingRelic(relicId)}
                          >
                            <PixelIcon
                              name={lockedByTruth ? 'lock' : relicDef.icon}
                              size={13}
                            />
                            <span>{t(lang, `relics.${relicId}.name`)}</span>
                          </button>
                        );
                      })}
                    </div>
                    {mods.startingRelicIds.map((relicId) => (
                      <p key={relicId} className="loadout-active-desc icon-label">
                        <PixelIcon name={RELICS[relicId].icon} size={13} />
                        <span>
                          <strong>{t(lang, `relics.${relicId}.name`)}:</strong>{' '}
                          {t(lang, `relics.${relicId}.desc`)}
                        </span>
                      </p>
                    ))}
                  </>
                )}
              </div>
            </div>
          </section>
        )}

        {tab === 'endings' && (
          <section className="mypage-section">
            <div
              className="mypage-scenario-tabs"
              role="tablist"
              aria-label={t(lang, 'scenarios.selectHeading')}
            >
              {SCENARIO_LIST.map((sc) => {
                const clearedCount = (endingProgress.byScenario[sc.id] || []).length;
                const isComplete = clearedCount >= ENDING_IDS.length;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedEndingScenario === sc.id}
                    className={`mypage-scenario-pill ${
                      selectedEndingScenario === sc.id ? 'is-selected' : ''
                    } ${isComplete ? 'is-complete' : ''}`}
                    onClick={() => setSelectedEndingScenario(sc.id)}
                  >
                    <span className="icon-label">
                      <PixelIcon name={sc.icon} size={13} />
                      <strong>{t(lang, `scenarios.${sc.id}.title`)}</strong>
                    </span>
                    <span className="mypage-scenario-count">
                      {clearedCount}/{ENDING_IDS.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <ul className="ending-gallery-list">
              {ENDING_IDS.map((endingId) => {
                const unlocked = activeScenarioUnlocked.has(endingId);
                const meta = ENDING_META[endingId];
                const { titleKey, epilogueKey } = getEndingCopyKeys(
                  selectedEndingScenario,
                  endingId
                );
                return (
                  <li
                    key={`${selectedEndingScenario}-${endingId}`}
                    className={`ending-gallery-card ${unlocked ? 'is-unlocked' : 'is-locked'}`}
                  >
                    <div className="ending-gallery-head">
                      <span className="icon-label">
                        <PixelIcon name={unlocked ? meta.icon : 'lock'} size={15} />
                        <strong>{t(lang, `endings.${endingId}.badge`)}</strong>
                      </span>
                      <span className="ending-gallery-title">
                        {unlocked ? t(lang, titleKey) : '???'}
                      </span>
                    </div>
                    <p className="ending-gallery-body">
                      {unlocked
                        ? t(lang, epilogueKey, {
                            name: lifetimeStats.profileName || t(lang, 'title.defaultName'),
                            sanity:
                              endingId === 'lucid_dawn'
                                ? 80
                                : endingId === 'frayed_whisper'
                                  ? 45
                                  : 15,
                          })
                        : t(lang, meta.reqKey)}
                    </p>
                    {unlocked && onReplayEnding && (
                      <div className="ending-gallery-actions">
                        <button
                          type="button"
                          className="pixel-btn btn-sm btn-ghost icon-label"
                          onClick={() =>
                            onReplayEnding({
                              scenarioId: selectedEndingScenario,
                              endingId,
                              tier:
                                endingId === 'lucid_dawn'
                                  ? 'lucid'
                                  : endingId === 'frayed_whisper'
                                    ? 'frayed'
                                    : 'madness',
                              title: t(lang, titleKey),
                              epilogue: t(lang, epilogueKey, {
                                name: lifetimeStats.profileName || t(lang, 'title.defaultName'),
                                sanity:
                                  endingId === 'lucid_dawn'
                                    ? 80
                                    : endingId === 'frayed_whisper'
                                      ? 45
                                      : 15,
                              }),
                            })
                          }
                        >
                          <PixelIcon name="sparkle" size={12} />
                          <span>{t(lang, 'cinema.replayEnding')}</span>
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {tab === 'truth' && (
          <section className="mypage-section">
            <p className="pile-note">{t(lang, 'truthArchive.intro')}</p>

            <div
              className="mypage-scenario-tabs"
              role="tablist"
              aria-label={t(lang, 'scenarios.selectHeading')}
            >
              {SCENARIO_LIST.map((sc) => {
                const clearedCount = (truthProgress.byScenario[sc.id] || []).length;
                const isComplete = clearedCount >= ABYSS_TRUTH_LEVELS.length;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedTruthScenario === sc.id}
                    className={`mypage-scenario-pill ${
                      selectedTruthScenario === sc.id ? 'is-selected' : ''
                    } ${isComplete ? 'is-complete' : ''}`}
                    onClick={() => setSelectedTruthScenario(sc.id)}
                  >
                    <span className="icon-label">
                      <PixelIcon name={sc.icon} size={13} />
                      <strong>{t(lang, `scenarios.${sc.id}.title`)}</strong>
                    </span>
                    <span className="mypage-scenario-count">
                      {clearedCount}/{ABYSS_TRUTH_LEVELS.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <ul className="truth-fragment-list">
              {ABYSS_TRUTH_LEVELS.map((lv) => {
                const unlocked = activeTruthUnlocked.has(lv);
                const { titleKey, bodyKey } = getTruthFragmentCopyKeys(
                  selectedTruthScenario,
                  lv
                );
                return (
                  <li
                    key={`${selectedTruthScenario}-${lv}`}
                    className={`truth-fragment-card ${unlocked ? 'is-unlocked' : 'is-locked'}`}
                  >
                    <div className="truth-fragment-head">
                      <span className="icon-label">
                        <PixelIcon name={unlocked ? 'eye' : 'lock'} size={14} />
                        <strong>{t(lang, 'truthArchive.fragmentBadge', { level: lv })}</strong>
                      </span>
                      <span className="truth-fragment-title">
                        {unlocked ? t(lang, titleKey) : '???'}
                      </span>
                    </div>
                    <p className="truth-fragment-body">
                      {unlocked
                        ? t(lang, bodyKey)
                        : t(lang, 'truthArchive.unlockReq', { level: lv })}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className={`truth-cinema-card ${trueArchiveReady ? 'is-unlocked' : 'is-locked'}`}>
              <div className="truth-fragment-head">
                <span className="icon-label">
                  <PixelIcon name={trueArchiveReady ? 'stars' : 'lock'} size={15} />
                  <strong>{t(lang, 'truthArchive.trueArchiveTitle')}</strong>
                </span>
              </div>
              <p className="truth-fragment-body">
                {trueArchiveReady
                  ? t(lang, 'truthArchive.trueArchiveUnlockedDesc')
                  : t(lang, 'truthArchive.trueArchiveLockedDesc')}
              </p>
              {trueArchiveReady && onReplayTrueArchive && (
                <div className="ending-gallery-actions">
                  <button
                    type="button"
                    className="pixel-btn btn-sm btn-primary icon-label"
                    onClick={onReplayTrueArchive}
                  >
                    <PixelIcon name="stars" size={12} />
                    <span>{t(lang, 'truthArchive.watchTrueArchive')}</span>
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {tab === 'profile' && (
          <section className="mypage-section mypage-profile-section">
            <div className="name-field">
              <label htmlFor="mypage-profile-name">{t(lang, 'mypage.defaultNameLabel')}</label>
              <input
                id="mypage-profile-name"
                type="text"
                maxLength={18}
                className="pixel-input"
                value={lifetimeStats.profileName || ''}
                placeholder={t(lang, 'title.namePlaceholder')}
                onChange={(e) => onUpdateProfileName(e.target.value)}
              />
            </div>

            <div className="mypage-depth-record icon-label">
              <PixelIcon name="skull" size={14} />
              <span>
                {t(lang, 'ascension.profileBest', {
                  level: lifetimeStats.maxAbyssDepthCleared || 0,
                })}
              </span>
            </div>

            <div className="mypage-shortcuts">
              <button
                type="button"
                className="pixel-btn btn-sm icon-label"
                onClick={onOpenAnalytics}
              >
                <PixelIcon name="chart" size={14} />
                <span>{t(lang, 'analytics.openBtn')}</span>
              </button>
              <button
                type="button"
                className="pixel-btn btn-sm icon-label"
                onClick={onOpenCompendium}
              >
                <PixelIcon name="book" size={14} />
                <span>{t(lang, 'compendium.openBtn')}</span>
              </button>
              <button
                type="button"
                className="pixel-btn btn-sm icon-label"
                onClick={onOpenTitles}
              >
                <PixelIcon name="medal" size={14} />
                <span>{t(lang, 'titlesModal.openBtn')}</span>
              </button>
              {onReplayGrandIntro && (
                <button
                  type="button"
                  className="pixel-btn btn-sm btn-ghost icon-label"
                  onClick={onReplayGrandIntro}
                >
                  <PixelIcon name="scroll" size={14} />
                  <span>{t(lang, 'grandIntro.replayBtn')}</span>
                </button>
              )}
            </div>

            <div className="mypage-backup-box">
              <h4 className="icon-label">
                <PixelIcon name="key" size={14} />
                <span>{t(lang, 'mypage.backupTitle')}</span>
              </h4>
              <p className="upgrade-count-meta">{t(lang, 'mypage.backupDesc')}</p>
              <textarea
                aria-label={t(lang, 'mypage.backupTitle')}
                className="pixel-input mypage-backup-input"
                rows={3}
                value={backupCode}
                placeholder={t(lang, 'mypage.backupPlaceholder')}
                onChange={(e) => {
                  setBackupCode(e.target.value);
                  setBackupStatus(null);
                }}
              />
              <div className="mypage-shortcuts">
                <button
                  type="button"
                  className="pixel-btn btn-sm btn-primary"
                  onClick={handleExportBackup}
                >
                  {t(lang, 'mypage.backupExportBtn')}
                </button>
                {onImportStats && (
                  <button
                    type="button"
                    className="pixel-btn btn-sm btn-ghost"
                    disabled={!backupCode.trim()}
                    onClick={handleImportBackup}
                  >
                    {t(lang, 'mypage.backupImportBtn')}
                  </button>
                )}
              </div>
              {backupStatus && (
                <p
                  className={`mypage-backup-status ${
                    backupStatus.kind === 'error' ? 'is-error' : 'is-ok'
                  }`}
                  role="status"
                >
                  {t(lang, backupStatus.key)}
                </p>
              )}
            </div>
          </section>
        )}
      </div>
      <HoverTooltip tooltip={tooltip} onDismiss={hideTooltip} />
    </div>
  );
}
