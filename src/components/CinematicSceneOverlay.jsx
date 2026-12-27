import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { sfx } from '../audio/sfx.js';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';
import PixelSprite from './PixelSprite.jsx';
import SceneIllustrationCanvas from './SceneIllustrationCanvas.jsx';

/**
 * Full-screen Cinematic Letterbox Overlay (widescreen black bars + animated pixel location
 * Canvas + GSAP fade dialogue) used for Scenario Openings, Ending Replays, and NPC Interludes.
 */
export default function CinematicSceneOverlay({
  lang,
  scenarioId = 'elder_spire',
  mood = 'opening',
  kicker = '',
  locationTitle = '',
  pages = [],
  portraitSprite = null,
  speakerName = '',
  finishLabel = '',
  choices = null,
  onChoose = null,
  onComplete,
}) {
  const [pageIdx, setPageIdx] = useState(0);
  const textBoxRef = useRef(null);
  const isLast = pageIdx >= Math.max(0, pages.length - 1);
  const currentPage = pages[pageIdx] || pages[0] || '';

  useEffect(() => {
    if (!textBoxRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textBoxRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' }
      );
    }, textBoxRef);
    return () => ctx.revert();
  }, [pageIdx]);

  const handleAdvance = () => {
    sfx.click();
    if (isLast) {
      onComplete?.();
    } else {
      setPageIdx((prev) => prev + 1);
    }
  };

  const handleSkip = () => {
    sfx.click();
    onComplete?.();
  };

  return (
    <div
      className={`cinema-overlay mood-${mood}`}
      role="dialog"
      aria-modal="true"
      aria-label={locationTitle || kicker || t(lang, 'cinema.dialogLabel')}
    >
      {/* Top Widescreen Letterbox Bar */}
      <div className="cinema-letterbox-bar is-top">
        <span className="cinema-kicker icon-label">
          <PixelIcon name="stars" size={13} />
          <span>{kicker}</span>
        </span>
        <button
          type="button"
          className="pixel-btn btn-sm btn-ghost"
          onClick={handleSkip}
        >
          {t(lang, 'cinema.skip')}
        </button>
      </div>

      {/* Widescreen Illustrated Location Stage */}
      <div className="cinema-stage">
        <div className="cinema-canvas-frame">
          <SceneIllustrationCanvas scenarioId={scenarioId} mood={mood} />
          <div className="cinema-vignette" aria-hidden="true" />
          {locationTitle && (
            <div className="cinema-location-caption">
              <strong>{locationTitle}</strong>
            </div>
          )}
        </div>

        {/* GSAP-animated Subtitle / Dialogue Box */}
        <div ref={textBoxRef} className="cinema-dialogue-box">
          {portraitSprite && (
            <div className="cinema-portrait-frame">
              <PixelSprite name={portraitSprite} size={64} anim="idle" />
            </div>
          )}
          <div className="cinema-dialogue-content">
            {speakerName && <span className="cinema-speaker-tag">{speakerName}</span>}
            <p className="cinema-dialogue-text">{currentPage}</p>

            {isLast && Array.isArray(choices) && choices.length > 0 ? (
              <div className="cinema-choice-row">
                {choices.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    className="pixel-btn btn-sm btn-primary cinema-choice-btn"
                    onClick={() => {
                      sfx.click();
                      onChoose?.(ch.id);
                    }}
                  >
                    <strong>{ch.label}</strong>
                    <span>{ch.effect}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="cinema-dialogue-footer">
                <span className="cinema-page-indicator">
                  {pageIdx + 1} / {Math.max(1, pages.length)}
                </span>
                <button
                  type="button"
                  className="pixel-btn btn-sm btn-primary"
                  onClick={handleAdvance}
                >
                  {isLast ? finishLabel || t(lang, 'cinema.begin') : t(lang, 'cinema.next')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Widescreen Letterbox Bar */}
      <div className="cinema-letterbox-bar is-bottom" aria-hidden="true" />
    </div>
  );
}
