import { useState } from 'react';
import { RELICS } from '../data/relics.js';
import { TOTAL_FLOORS } from '../data/stages.js';
import { isSanZeroDefeatDepth } from '../engine/ascension.js';
import { getSanityTier, MAX_SANITY } from '../engine/combat.js';
import { MAX_DECK_SIZE } from '../engine/deck.js';
import { t } from '../i18n/index.js';
import HoverTooltip from './HoverTooltip.jsx';
import PixelIcon from './PixelIcon.jsx';

export default function HeaderBar({
  lang,
  onToggleLang,
  muted,
  onToggleMute,
  bgmMuted = false,
  onToggleBgm,
  run,
  equippedTitle = null,
  tutorialLocked = false,
  onOpenDeck,
  onOpenSanity,
  onOpenGuide,
  onOpenSettings,
  onReturnTitle,
}) {
  const [relicTooltip, setRelicTooltip] = useState(null);

  const showRelicTooltip = (id, el) => {
    if (tutorialLocked) return;
    setRelicTooltip({
      key: id,
      icon: RELICS[id]?.icon,
      title: t(lang, `relics.${id}.name`),
      desc: t(lang, `relics.${id}.desc`),
      rect: el?.getBoundingClientRect?.() || null,
    });
  };

  const toggleRelicTooltip = (id, el) => {
    if (tutorialLocked) return;
    setRelicTooltip((prev) =>
      prev?.key === id
        ? null
        : {
            key: id,
            icon: RELICS[id]?.icon,
            title: t(lang, `relics.${id}.name`),
            desc: t(lang, `relics.${id}.desc`),
            rect: el?.getBoundingClientRect?.() || null,
          }
    );
  };

  return (
    <header className={`header-bar ${run ? 'is-in-run' : ''}`}>
      <div className="header-left">
        <span className="brand-mark">ELDER SPIRE</span>
        {run && (
          <div className="header-run-meta">
            <span className="pill pill-floor">
              {t(lang, 'header.floor', { floor: run.floor, total: TOTAL_FLOORS })}
            </span>
            {run.abyssDepth > 0 && (
              <span className="pill pill-depth icon-label">
                <PixelIcon name="skull" size={11} />
                <span>{t(lang, 'ascension.badge', { level: run.abyssDepth })}</span>
              </span>
            )}
            <span className="pill pill-player">
              {equippedTitle && (
                <span className="equipped-title-prefix">
                  《{t(lang, `titles.${equippedTitle}.name`)}》{' '}
                </span>
              )}
              {run.player.name || t(lang, 'title.defaultName')} ·{' '}
              {t(lang, `classes.${run.player.classId}.name`)}
            </span>
            {(() => {
              const activeBattle = run.screen === 'battle' ? run.battle : null;
              const hp = activeBattle ? activeBattle.player.hp : run.player.hp;
              const san = activeBattle
                ? (activeBattle.player.sanity ?? MAX_SANITY)
                : (run.player.sanity ?? MAX_SANITY);
              const tier = getSanityTier(san);
              const sanZeroLethal = isSanZeroDefeatDepth(run.abyssDepth || 0);
              return (
                <>
                  <span className="pill pill-hp">
                    HP {hp}/{run.player.maxHp}
                  </span>
                  <button
                    type="button"
                    data-tutorial-target="san-btn"
                    className={`pill pill-san pill-san-btn san-${tier} ${
                      sanZeroLethal ? 'is-san-lethal-depth' : ''
                    } icon-label`}
                    title={
                      sanZeroLethal
                        ? `${t(lang, `sanity.tooltip.${tier}`)} / ${t(lang, 'sanityModal.highDepthTitle')}`
                        : t(lang, `sanity.tooltip.${tier}`)
                    }
                    onClick={() => {
                      if (!tutorialLocked) onOpenSanity?.();
                    }}
                  >
                    <PixelIcon name="eye" size={12} />
                    <span>
                      SAN {san} ({t(lang, `sanity.tier.${tier}`)})
                    </span>
                  </button>
                </>
              );
            })()}
            {(run.player.relics || []).length > 0 && (
              <span className="relic-strip" aria-label={t(lang, 'relics.label')}>
                {run.player.relics.map((id) => (
                  <span
                    key={id}
                    className="relic-chip"
                    tabIndex={0}
                    data-tooltip-trigger="true"
                    aria-label={t(lang, `relics.${id}.name`)}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleRelicTooltip(id, e.currentTarget);
                    }}
                    onMouseEnter={(e) => showRelicTooltip(id, e.currentTarget)}
                    onMouseLeave={() => setRelicTooltip(null)}
                    onFocus={(e) => showRelicTooltip(id, e.currentTarget)}
                    onBlur={() => setRelicTooltip(null)}
                  >
                    <PixelIcon name={RELICS[id]?.icon} size={16} />
                  </span>
                ))}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="header-actions">
        {run && (
          <>
            <button
              type="button"
              data-tutorial-target="deck-btn"
              className="pixel-btn btn-sm"
              onClick={() => {
                if (!tutorialLocked) onOpenDeck?.();
              }}
            >
              {t(lang, 'header.deck', { count: run.deck.length, max: MAX_DECK_SIZE })}
            </button>
            <button
              type="button"
              className="pixel-btn btn-sm btn-ghost"
              onClick={() => {
                if (!tutorialLocked) onReturnTitle?.();
              }}
            >
              {t(lang, 'header.giveUp')}
            </button>
          </>
        )}
        {onOpenGuide && (
          <button
            type="button"
            data-tutorial-target="guide-btn"
            className="pixel-btn btn-sm btn-ghost icon-label"
            onClick={() => {
              if (!tutorialLocked) onOpenGuide();
            }}
          >
            <PixelIcon name="question" size={13} />
            <span>{t(lang, 'header.guide')}</span>
          </button>
        )}
        {onOpenSettings && (
          <button
            type="button"
            className="pixel-btn btn-sm btn-ghost icon-label"
            onClick={() => {
              if (!tutorialLocked) onOpenSettings();
            }}
          >
            <PixelIcon name="star" size={12} />
            <span>{t(lang, 'header.settings')}</span>
          </button>
        )}
        {onToggleBgm && (
          <button
            type="button"
            className="pixel-btn btn-sm btn-ghost header-audio-quick"
            onClick={() => {
              if (!tutorialLocked) onToggleBgm();
            }}
          >
            {bgmMuted ? t(lang, 'header.bgmOff') : t(lang, 'header.bgmOn')}
          </button>
        )}
        <button
          type="button"
          className="pixel-btn btn-sm btn-ghost header-audio-quick"
          onClick={() => {
            if (!tutorialLocked) onToggleMute();
          }}
        >
          {muted ? t(lang, 'header.muteOn') : t(lang, 'header.muteOff')}
        </button>
        <button
          type="button"
          className="pixel-btn btn-sm btn-ghost"
          onClick={() => {
            if (!tutorialLocked) onToggleLang();
          }}
        >
          {lang === 'ja' ? 'EN' : 'JP'}
        </button>
      </div>
      <HoverTooltip tooltip={relicTooltip} onDismiss={() => setRelicTooltip(null)} />
    </header>
  );
}
