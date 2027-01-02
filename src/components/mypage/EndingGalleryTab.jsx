import { SCENARIO_LIST } from '../../data/scenarios.js';
import { ENDING_IDS, getEndingCopyKeys } from '../../engine/ending.js';
import { t } from '../../i18n/index.js';
import PixelIcon from '../PixelIcon.jsx';

const ENDING_META = {
  lucid_dawn: { icon: 'sparkle', reqKey: 'mypage.endReqLucid' },
  frayed_whisper: { icon: 'wave', reqKey: 'mypage.endReqFrayed' },
  madness_ascension: { icon: 'eye', reqKey: 'mypage.endReqMadness' },
};

export default function EndingGalleryTab({
  lang,
  lifetimeStats,
  endingProgress,
  selectedScenario,
  onSelectScenario,
  onReplayEnding,
}) {
  const activeScenarioUnlocked = new Set(endingProgress.byScenario[selectedScenario] || []);

  return (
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
          const { titleKey, epilogueKey } = getEndingCopyKeys(selectedScenario, endingId);
          return (
            <li
              key={`${selectedScenario}-${endingId}`}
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
                        scenarioId: selectedScenario,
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
  );
}
