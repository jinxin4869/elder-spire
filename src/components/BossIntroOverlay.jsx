import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { t } from '../i18n/index.js';
import BossIntroCanvas from './BossIntroCanvas.jsx';
import PixelSprite from './PixelSprite.jsx';

/**
 * Multi-stage GSAP + HTML5 Canvas boss entrance cinematic for 5F / 10F / 15F.
 * Supports immediate click or keyboard skip and cleans up all GSAP timelines on unmount.
 */
export default function BossIntroOverlay({ intro, lang, onDone }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!intro) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => onDone?.(),
      });

      // Stage 1: Blackout & warning hazard bars slam in
      tl.fromTo('.boss-intro-hazard-top', { xPercent: -100, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.28, ease: 'power3.out' }, 0)
        .fromTo('.boss-intro-hazard-bottom', { xPercent: 100, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.28, ease: 'power3.out' }, 0)
        // Stage 2: Boss shadow drops from the abyss and slams into frame
        .fromTo(
          '.boss-intro-sprite',
          { opacity: 0, scale: 0.32, y: -96, filter: 'brightness(0)' },
          { opacity: 1, scale: 1.24, y: 10, filter: 'brightness(2.4)', duration: 0.44, ease: 'power4.in' },
          0.16
        )
        // Stage 3: Impact flash + screen shake + crimson eye-glint flare
        .fromTo('.boss-intro-flash', { opacity: 0.92 }, { opacity: 0, duration: 0.34, ease: 'power2.out' }, 0.56)
        .to('.boss-intro-stage', { x: -12, duration: 0.05 }, 0.56)
        .to('.boss-intro-stage', { x: 12, duration: 0.05 }, 0.61)
        .to('.boss-intro-stage', { x: -7, duration: 0.05 }, 0.66)
        .to('.boss-intro-stage', { x: 0, duration: 0.06 }, 0.71)
        .to(
          '.boss-intro-sprite',
          { scale: 1, y: 0, filter: 'brightness(1)', duration: 0.26, ease: 'back.out(1.7)' },
          0.6
        )
        .fromTo(
          '.boss-intro-glint',
          { opacity: 0, scaleX: 0.1 },
          { opacity: 1, scaleX: 1.3, duration: 0.18, ease: 'power2.out' },
          0.62
        )
        .to('.boss-intro-glint', { opacity: 0, scaleX: 2.2, duration: 0.28, ease: 'power2.in' }, 0.8)
        // Stage 4: Epithet, Boss Name, Quote, and Skip Hint reveal
        .fromTo('.boss-intro-epithet', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out' }, 0.76)
        .fromTo('.boss-intro-name', { opacity: 0, scale: 1.36 }, { opacity: 1, scale: 1, duration: 0.32, ease: 'power3.out' }, 0.84)
        .fromTo('.boss-intro-quote', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' }, 1.02)
        .fromTo('.boss-intro-skip', { opacity: 0 }, { opacity: 0.85, duration: 0.25 }, 1.15)
        // Hold dramatically, then dismiss smoothly
        .to(rootRef.current, { opacity: 0, duration: 0.24, ease: 'power1.in' }, 2.35);
    }, rootRef);

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onDone?.();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      ctx.revert();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [intro, onDone]);

  if (!intro) return null;

  return (
    <div
      ref={rootRef}
      className="boss-intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={t(lang, `enemies.${intro.enemyId}`)}
      onClick={onDone}
    >
      <BossIntroCanvas enemyId={intro.enemyId} />
      <div className="boss-intro-flash" aria-hidden="true" />
      <div className="boss-intro-hazard boss-intro-hazard-top">
        {t(lang, 'bossIntro.warning', { floor: intro.floor })}
      </div>
      <div className="boss-intro-stage">
        <div className="boss-intro-sprite-wrap">
          <div className="boss-intro-sprite">
            <PixelSprite name={intro.sprite} size={172} anim="float" />
          </div>
          <div className="boss-intro-glint" aria-hidden="true" />
        </div>
        <span className="boss-intro-epithet">
          {t(lang, `bossIntro.bosses.${intro.enemyId}.epithet`)}
        </span>
        <h2 className="boss-intro-name">{t(lang, `enemies.${intro.enemyId}`)}</h2>
        <p className="boss-intro-quote">
          {t(lang, `bossIntro.bosses.${intro.enemyId}.quote`)}
        </p>
        <span className="boss-intro-skip">{t(lang, 'bossIntro.skipHint')}</span>
      </div>
      <div className="boss-intro-hazard boss-intro-hazard-bottom">
        {t(lang, 'bossIntro.warning', { floor: intro.floor })}
      </div>
    </div>
  );
}
