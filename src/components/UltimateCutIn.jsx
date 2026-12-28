import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CLASSES } from '../data/classes.js';
import { t } from '../i18n/index.js';
import PixelSprite from './PixelSprite.jsx';
import UltimateFxCanvas from './UltimateFxCanvas.jsx';

/**
 * Dramatic GSAP + HTML5 Canvas motion-comic cut-in banner shown when any of the
 * 5 investigator classes unleashes its signature Awakening Ultimate card.
 */
export default function UltimateCutIn({ cutIn, lang }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!cutIn) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        '.ultimate-cutin-flash',
        { opacity: 0.72 },
        { opacity: 0, duration: 0.24, ease: 'power2.out' },
        0
      )
        .fromTo(
          '.ultimate-cutin-band',
          { opacity: 0, scaleY: 0.18, x: -64 },
          { opacity: 1, scaleY: 1, x: 0, duration: 0.22, ease: 'power4.out' },
          0.02
        )
        .fromTo(
          '.ultimate-cutin-sprite',
          { opacity: 0, x: -96, scale: 0.7 },
          { opacity: 1, x: 0, scale: 1.14, duration: 0.24, ease: 'back.out(1.7)' },
          0.06
        )
        .to(
          '.ultimate-cutin-sprite',
          { scale: 1, duration: 0.16, ease: 'power2.out' },
          0.3
        )
        .fromTo(
          '.ultimate-cutin-title',
          { opacity: 0, scale: 1.38, x: 24 },
          { opacity: 1, scale: 1, x: 0, duration: 0.22, ease: 'power3.out' },
          0.1
        )
        .to('.ultimate-cutin-band', { x: -6, duration: 0.04 }, 0.24)
        .to('.ultimate-cutin-band', { x: 6, duration: 0.04 }, 0.28)
        .to('.ultimate-cutin-band', { x: 0, duration: 0.05 }, 0.32)
        .to(rootRef.current, { opacity: 0, duration: 0.18, ease: 'power1.in' }, 0.76);
    }, rootRef);

    return () => ctx.revert();
  }, [cutIn]);

  if (!cutIn) return null;

  const cls = CLASSES[cutIn.classId] || CLASSES.warrior;
  const cardName = t(lang, `cards.${cutIn.cardId}.name`);

  return (
    <div
      ref={rootRef}
      className={`ultimate-cutin-overlay class-${cutIn.classId}`}
      role="status"
      aria-live="polite"
      style={{ '--cutin-accent': cls.accent }}
    >
      <div className="ultimate-cutin-rays" aria-hidden="true" />
      <UltimateFxCanvas classId={cutIn.classId} />
      <div className="ultimate-cutin-flash" aria-hidden="true" />
      <div className="ultimate-cutin-band">
        <div className="ultimate-cutin-sprite">
          <PixelSprite
            name={cutIn.sprite}
            size={112}
            anim="attack"
            colorTheme={cutIn.colorTheme}
          />
        </div>
        <div className="ultimate-cutin-text">
          <span className="ultimate-cutin-kicker">AWAKENING BURST</span>
          <strong className="ultimate-cutin-title">{cardName}</strong>
          <span className="ultimate-cutin-caster">
            {cutIn.playerName || t(lang, 'title.defaultName')}
          </span>
        </div>
      </div>
    </div>
  );
}
