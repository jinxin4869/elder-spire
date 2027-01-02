import { SCENARIO_LIST } from '../../data/scenarios.js';
import { ABYSS_TRUTH_LEVELS, getTruthFragmentCopyKeys } from '../../engine/ascension.js';
import { t } from '../../i18n/index.js';
import PixelIcon from '../PixelIcon.jsx';

export default function TruthArchiveTab({
  lang,
  truthProgress,
  trueArchiveReady,
  selectedScenario,
  onSelectScenario,
  onReplayTrueArchive,
}) {
  const activeTruthUnlocked = new Set(truthProgress.byScenario[selectedScenario] || []);

  return (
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
              aria-selected={selectedScenario === sc.id}
              className={`mypage-scenario-pill ${
                selectedScenario === sc.id ? 'is-selected' : ''
              } ${isComplete ? 'is-complete' : ''}`}
              onClick={() => onSelectScenario(sc.id)}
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
          const { titleKey, bodyKey } = getTruthFragmentCopyKeys(selectedScenario, lv);
          return (
            <li
              key={`${selectedScenario}-${lv}`}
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
                {unlocked ? t(lang, bodyKey) : t(lang, 'truthArchive.unlockReq', { level: lv })}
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
  );
}
