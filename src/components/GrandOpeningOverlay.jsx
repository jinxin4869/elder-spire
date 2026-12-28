import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { sfx } from '../audio/sfx.js';
import { GRAND_OPENING_CUTS } from '../data/motionScenes.js';
import { useTypewriter } from '../hooks/useTypewriter.js';
import { t } from '../i18n/index.js';
import MotionSceneStage from './MotionSceneStage.jsx';
import PixelIcon from './PixelIcon.jsx';

/**
 * First-launch Grand Opening (Motion-Comic 3-Cut Miskatonic Summons).
 * Plays 2 animated story cuts (Stormy Exterior -> 5 Wax-Sealed Dispatches & Runes),
 * then transitions to Cut 3 (Open Leather Ledger) where the investigator signs their name.
 */
export default function GrandOpeningOverlay({
  lang,
  initialName = '',
  onToggleLang,
  onComplete,
}) {
  const [step, setStep] = useState(0); // 0, 1 = narrative cuts; 2 = ledger signing cut
  const [signedName, setSignedName] = useState(initialName || '');
  const boxRef = useRef(null);

  const activeCutKey = GRAND_OPENING_CUTS[step] || GRAND_OPENING_CUTS[0];
  const fullNarration =
    step === 0
      ? t(lang, 'grandIntro.p1')
      : step === 1
        ? t(lang, 'grandIntro.p2')
        : t(lang, 'grandIntro.ledgerBody');
  const { displayedText, isTyping, finishNow } = useTypewriter(fullNarration);

  useEffect(() => {
    if (!boxRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        boxRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' }
      );
    }, boxRef);
    return () => ctx.revert();
  }, [step]);

  const handleSkip = () => {
    sfx.click();
    onComplete(signedName.trim());
  };

  const handleAdvance = () => {
    if (isTyping) {
      finishNow();
      return;
    }
    sfx.click();
    setStep((prev) => prev + 1);
  };

  const handleSubmitLedger = (e) => {
    e.preventDefault();
    sfx.upgrade();
    onComplete(signedName.trim());
  };

  return (
    <div
      className="cinema-overlay mood-opening grand-opening-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={t(lang, 'grandIntro.dialogLabel')}
    >
      {/* Top Widescreen Letterbox Bar */}
      <div className="cinema-letterbox-bar is-top">
        <span className="cinema-kicker icon-label">
          <PixelIcon name="scroll" size={13} />
          <span>{t(lang, 'grandIntro.kicker')}</span>
        </span>
        <div className="cinema-top-actions">
          {onToggleLang && (
            <button
              type="button"
              className="pixel-btn btn-sm btn-ghost"
              onClick={onToggleLang}
            >
              {lang === 'ja' ? 'EN' : '日本語'}
            </button>
          )}
          <button
            type="button"
            className="pixel-btn btn-sm btn-ghost"
            onClick={handleSkip}
          >
            {t(lang, 'cinema.skip')}
          </button>
        </div>
      </div>

      {/* Motion-Comic Widescreen Illustration Stage */}
      <div className="cinema-stage">
        <div className="cinema-canvas-frame is-widescreen">
          <MotionSceneStage
            sceneKey={activeCutKey}
            cutIndex={step}
            mood="opening"
            playSfx
          />
          <div className="cinema-vignette" aria-hidden="true" />
          <div className="cinema-location-caption">
            <strong>{t(lang, 'grandIntro.location')}</strong>
          </div>
        </div>

        {/* Narrative Dialogue or Investigator Ledger Form */}
        <div
          ref={boxRef}
          className="cinema-dialogue-box"
          onClick={() => {
            if (isTyping) finishNow();
          }}
        >
          <div className="cinema-dialogue-content">
            {step < 2 ? (
              <>
                <span className="cinema-speaker-tag">{t(lang, 'grandIntro.title')}</span>
                <p className="cinema-dialogue-text">
                  {displayedText}
                  {isTyping && <span className="typewriter-caret" aria-hidden="true" />}
                </p>
                <div className="cinema-dialogue-footer">
                  <span className="cinema-page-indicator">{step + 1} / 3</span>
                  <button
                    type="button"
                    className="pixel-btn btn-sm btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAdvance();
                    }}
                  >
                    {t(lang, 'cinema.next')}
                  </button>
                </div>
              </>
            ) : (
              <form className="ledger-sign-form" onSubmit={handleSubmitLedger}>
                <span className="cinema-speaker-tag icon-label">
                  <PixelIcon name="book" size={13} />
                  <span>{t(lang, 'grandIntro.ledgerHeading')}</span>
                </span>
                <p className="cinema-dialogue-text">
                  {displayedText}
                  {isTyping && <span className="typewriter-caret" aria-hidden="true" />}
                </p>
                <div className="ledger-input-row">
                  <label htmlFor="grand-intro-name" className="sr-only">
                    {t(lang, 'grandIntro.ledgerInputLabel')}
                  </label>
                  <input
                    id="grand-intro-name"
                    type="text"
                    maxLength={18}
                    autoFocus
                    className="pixel-input ledger-input"
                    value={signedName}
                    onChange={(e) => setSignedName(e.target.value)}
                    placeholder={t(lang, 'grandIntro.ledgerPlaceholder')}
                  />
                  <button type="submit" className="pixel-btn btn-primary">
                    {t(lang, 'grandIntro.signBtn')}
                  </button>
                </div>
                <div className="cinema-dialogue-footer">
                  <span className="cinema-page-indicator">3 / 3</span>
                  <span className="ledger-note">{t(lang, 'grandIntro.ledgerNote')}</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Widescreen Letterbox Bar */}
      <div className="cinema-letterbox-bar is-bottom" aria-hidden="true" />
    </div>
  );
}
