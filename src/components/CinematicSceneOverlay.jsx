import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { sfx } from '../audio/sfx.js';
import { useTypewriter } from '../hooks/useTypewriter.js';
import { t } from '../i18n/index.js';
import MotionSceneStage from './MotionSceneStage.jsx';
import PixelIcon from './PixelIcon.jsx';
import PixelSprite from './PixelSprite.jsx';

/**
 * Full-screen Cinematic Motion-Comic Overlay (widescreen black bars + high-detail artwork
 * with GSAP camera choreography + live Canvas particles + typewriter dialogue) used for
 * Scenario Openings, Ending Replays, True Archive, and NPC Interludes.
 */
export default function CinematicSceneOverlay({
  lang,
  scenarioId = 'elder_spire',
  mood = 'opening',
  stageCutOffset = 0,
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
  const portraitRef = useRef(null);
  const isLast = pageIdx >= Math.max(0, pages.length - 1);
  const currentPage = pages[pageIdx] || pages[0] || '';
  const { displayedText, isTyping, finishNow } = useTypewriter(currentPage);
  const resolvedCutIndex = stageCutOffset + pageIdx;

  useEffect(() => {
    if (portraitSprite) {
      sfx.skill();
    }
  }, [portraitSprite]);

  useEffect(() => {
    if (!textBoxRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textBoxRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' }
      );
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { opacity: 0, x: -28, scale: 0.86 },
          { opacity: 1, x: 0, scale: 1, duration: 0.42, ease: 'back.out(1.6)' }
        );
      }
    }, textBoxRef);
    return () => ctx.revert();
  }, [pageIdx, portraitSprite]);

  const handleAdvance = () => {
    if (isTyping) {
      finishNow();
      return;
    }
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

      {/* Widescreen Motion-Comic Illustrated Stage */}
      <div className="cinema-stage">
        <div className="cinema-canvas-frame is-widescreen">
          <MotionSceneStage
            sceneKey={scenarioId}
            cutIndex={resolvedCutIndex}
            mood={mood}
            playSfx={mood === 'opening' && !portraitSprite}
          />
          <div className="cinema-vignette" aria-hidden="true" />
          {locationTitle && (
            <div className="cinema-location-caption">
              <strong>{locationTitle}</strong>
            </div>
          )}
        </div>

        {/* GSAP-animated Typewriter Dialogue Box */}
        <div
          ref={textBoxRef}
          className="cinema-dialogue-box"
          onClick={() => {
            if (isTyping) finishNow();
          }}
        >
          {portraitSprite && (
            <div
              ref={portraitRef}
              className={`cinema-portrait-frame ${isTyping ? 'is-speaking' : ''}`}
            >
              <PixelSprite name={portraitSprite} size={64} anim="idle" />
            </div>
          )}
          <div className="cinema-dialogue-content">
            {speakerName && <span className="cinema-speaker-tag">{speakerName}</span>}
            <p className="cinema-dialogue-text">
              {displayedText}
              {isTyping && <span className="typewriter-caret" aria-hidden="true" />}
            </p>

            {isLast && Array.isArray(choices) && choices.length > 0 ? (
              <div className="cinema-choice-row">
                {choices.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    className="pixel-btn btn-sm btn-primary cinema-choice-btn"
                    onClick={(e) => {
                      e.stopPropagation();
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
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAdvance();
                  }}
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
