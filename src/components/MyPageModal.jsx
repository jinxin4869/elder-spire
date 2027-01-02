import { useEffect, useState } from 'react';
import { resolveCard } from '../data/cards.js';
import { RELICS } from '../data/relics.js';
import { DEFAULT_SCENARIO_ID } from '../data/scenarios.js';
import { getScenarioTruthProgress, isTrueArchiveUnlocked } from '../engine/ascension.js';
import { buildCardDescParams, resolveCardArtIcon } from '../engine/cardText.js';
import { getScenarioEndingProgress } from '../engine/ending.js';
import { t } from '../i18n/index.js';
import HoverTooltip from './HoverTooltip.jsx';
import ClassLoadoutTab from './mypage/ClassLoadoutTab.jsx';
import EndingGalleryTab from './mypage/EndingGalleryTab.jsx';
import ProfileBackupTab from './mypage/ProfileBackupTab.jsx';
import TruthArchiveTab from './mypage/TruthArchiveTab.jsx';
import PixelIcon from './PixelIcon.jsx';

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

  const endingProgress = getScenarioEndingProgress(lifetimeStats);
  const truthProgress = getScenarioTruthProgress(lifetimeStats);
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
          <ClassLoadoutTab
            lang={lang}
            lifetimeStats={lifetimeStats}
            selectedClass={selectedClass}
            onSelectClass={setSelectedClass}
            onUpdateLoadout={onUpdateLoadout}
            onShowCardTooltip={showCardTooltip}
            onShowRelicTooltip={showRelicTooltip}
            onHideTooltip={hideTooltip}
          />
        )}

        {tab === 'endings' && (
          <EndingGalleryTab
            lang={lang}
            lifetimeStats={lifetimeStats}
            endingProgress={endingProgress}
            selectedScenario={selectedEndingScenario}
            onSelectScenario={setSelectedEndingScenario}
            onReplayEnding={onReplayEnding}
          />
        )}

        {tab === 'truth' && (
          <TruthArchiveTab
            lang={lang}
            truthProgress={truthProgress}
            trueArchiveReady={trueArchiveReady}
            selectedScenario={selectedTruthScenario}
            onSelectScenario={setSelectedTruthScenario}
            onReplayTrueArchive={onReplayTrueArchive}
          />
        )}

        {tab === 'profile' && (
          <ProfileBackupTab
            lang={lang}
            lifetimeStats={lifetimeStats}
            onUpdateProfileName={onUpdateProfileName}
            onImportStats={onImportStats}
            onReplayGrandIntro={onReplayGrandIntro}
            onOpenAnalytics={onOpenAnalytics}
            onOpenCompendium={onOpenCompendium}
            onOpenTitles={onOpenTitles}
          />
        )}
      </div>
      <HoverTooltip tooltip={tooltip} onDismiss={hideTooltip} />
    </div>
  );
}
