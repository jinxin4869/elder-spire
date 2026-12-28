import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { resolveMotionScene } from '../data/motionScenes.js';
import { t } from '../i18n/index.js';
import BossIntroCanvas from './BossIntroCanvas.jsx';
import PixelSprite from './PixelSprite.jsx';

/**
 * Multi-stage GSAP + HTML5 Canvas boss entrance cinematic for 5F / 10F / 15F.
 * Renders the scenario's HD pixel backdrop with crimson-abyss camera push-in,
 * eclipse aura halo on 15F final bosses, and immediate click/keyboard skip.
 */
export default function BossIntroOverlay({ intro, lang, onDone }) {
  const rootRef = useRef(null);
  const isFinalBoss = Boolean(intro && (intro.isFinalBoss || intro.floor >= 15));
  const scene = intro ? resolveMotionScene(intro.scenarioId || 'elder_spire', 3) : null;

  useEffect(() => {
    if (!intro) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => onDone?.(),
      });

      // Stage 0: Dramatic HD scenario backdrop push-in & lightning exposure
      tl.fromTo(
        '.boss-intro-backdrop-img',
        { scale: 1.38, opacity: 0.1 },
        { scale: 1.12, opacity: isFinalBoss ? 0.56 : 0.36, duration: 0.58, ease: 'power3.out' },
        0
      )
        .to(
          '.boss-intro-backdrop-img',
          { scale: 1.04, opacity: isFinalBoss ? 0.44 : 0.28, duration: 1.7, ease: 'none' },
          0.58
        )
        // Stage 1: Blackout & warning hazard bars slam in
        .fromTo('.boss-intro-hazard-top', { xPercent: -100, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.28, ease: 'power3.out' }, 0)
        .fromTo('.boss-intro-hazard-bottom', { xPercent: 100, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.28, ease: 'power3.out' }, 0)
        // Stage 2: Boss shadow drops from the abyss and slams into frame
        .fromTo(
          '.boss-intro-sprite',
          { opacity: 0, scale: 0.32, y: -96, filter: 'brightness(0)' },
          { opacity: 1, scale: isFinalBoss ? 1.3 : 1.24, y: 10, filter: 'brightness(2.4)', duration: 0.44, ease: 'power4.in' },
          0.16
        )
        // Stage 3: Impact flash + screen shake + crimson eye-glint flare + aura burst
        .fromTo('.boss-intro-flash', { opacity: isFinalBoss ? 0.96 : 0.9 }, { opacity: 0, duration: 0.36, ease: 'power2.out' }, 0.56)
        .fromTo(
          '.boss-intro-aura',
          { opacity: 0, scale: 0.45 },
          { opacity: isFinalBoss ? 0.95 : 0.65, scale: 1.15, duration: 0.36, ease: 'power3.out' },
          0.56
        )
        .to('.boss-intro-stage', { x: isFinalBoss ? -16 : -12, duration: 0.05 }, 0.56)
        .to('.boss-intro-stage', { x: isFinalBoss ? 16 : 12, duration: 0.05 }, 0.61)
        .to('.boss-intro-stage', { x: -8, duration: 0.05 }, 0.66)
        .to('.boss-intro-stage', { x: 0, duration: 0.06 }, 0.71)
        .to(
          '.boss-intro-sprite',
          { scale: 1, y: 0, filter: 'brightness(1)', duration: 0.26, ease: 'back.out(1.7)' },
          0.6
        )
        .fromTo(
          '.boss-intro-glint',
          { opacity: 0, scaleX: 0.1 },
          { opacity: 1, scaleX: 1.35, duration: 0.18, ease: 'power2.out' },
          0.62
        )
        .to('.boss-intro-glint', { opacity: 0, scaleX: 2.3, duration: 0.28, ease: 'power2.in' }, 0.8);

      if (isFinalBoss) {
        tl.fromTo(
          '.boss-intro-slash-beam',
          { opacity: 0, scaleX: 0.15 },
          { opacity: 0.92, scaleX: 1.25, duration: 0.2, ease: 'power4.out' },
          0.54
        ).to(
          '.boss-intro-slash-beam',
          { opacity: 0, scaleX: 1.8, duration: 0.36, ease: 'power2.in' },
          0.74
        );
      }

      // Stage 4: Epithet, Boss Name, Quote, and Skip Hint reveal
      tl.fromTo('.boss-intro-epithet', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out' }, 0.76)
        .fromTo('.boss-intro-name', { opacity: 0, scale: 1.36 }, { opacity: 1, scale: 1, duration: 0.32, ease: 'power3.out' }, 0.84)
        .fromTo('.boss-intro-quote', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' }, 1.02)
        .fromTo('.boss-intro-skip', { opacity: 0 }, { opacity: 0.85, duration: 0.25 }, 1.15)
        // Hold dramatically, then dismiss smoothly
        .to(rootRef.current, { opacity: 0, duration: 0.24, ease: 'power1.in' }, isFinalBoss ? 2.55 : 2.35);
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
  }, [intro, isFinalBoss, onDone]);

  if (!intro) return null;

  return (
    <div
      ref={rootRef}
      className={`boss-intro-overlay ${isFinalBoss ? 'is-final-boss' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={t(lang, `enemies.${intro.enemyId}`)}
      onClick={onDone}
    >
      {scene?.image && (
        <div className="boss-intro-backdrop" aria-hidden="true">
          <img className="boss-intro-backdrop-img" src={scene.image} alt="" />
          <div className="boss-intro-backdrop-veil" />
        </div>
      )}
      <BossIntroCanvas enemyId={intro.enemyId} isFinalBoss={isFinalBoss} />
      <div className="boss-intro-flash" aria-hidden="true" />
      {isFinalBoss && <div className="boss-intro-slash-beam" aria-hidden="true" />}
      <div className="boss-intro-hazard boss-intro-hazard-top">
        {t(lang, 'bossIntro.warning', { floor: intro.floor })}
      </div>
      <div className="boss-intro-stage">
        <div className="boss-intro-sprite-wrap">
          <div className="boss-intro-aura" aria-hidden="true" />
          <div className="boss-intro-sprite">
            <PixelSprite name={intro.sprite} size={isFinalBoss ? 188 : 172} anim="float" />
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
