import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';
import PixelSprite from './PixelSprite.jsx';

const FLOOR_TYPE_ICONS = {
  battle: 'sword',
  camp: 'flame',
  event: 'scroll',
  boss: 'skull',
};

/**
 * Brief non-blocking GSAP floor-ascent ribbon showing the investigator stepping up
 * from `fromFloor` to `toFloor` across pixel stone steps.
 */
export default function FloorTransitionOverlay({ transition, lang, onDone }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!transition) return undefined;

    const timer = window.setTimeout(() => {
      onDone?.();
    }, 820);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        '.floor-transition-card',
        { opacity: 0, y: -18, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: 'power3.out' },
        0
      )
        .fromTo(
          '.floor-transition-walker',
          { x: -34, y: 4 },
          { x: 34, y: -4, duration: 0.54, ease: 'power2.inOut' },
          0.08
        )
        .fromTo(
          '.floor-transition-next',
          { scale: 1.24 },
          { scale: 1, duration: 0.24, ease: 'back.out(1.8)' },
          0.32
        )
        .to(
          '.floor-transition-card',
          { opacity: 0, y: -12, duration: 0.18, ease: 'power2.in' },
          0.62
        );
    }, rootRef);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [transition, onDone]);

  if (!transition) return null;

  const icon = FLOOR_TYPE_ICONS[transition.floorType] || 'sword';
  const typeLabel = t(lang, `floorTransition.${transition.floorType || 'battle'}`);
  const chapterLabel = transition.stageKey
    ? t(lang, `story.chapters.${transition.stageKey}.chapter`)
    : '';

  return (
    <div
      ref={rootRef}
      className="floor-transition-overlay"
      role="status"
      aria-live="polite"
    >
      <div className="floor-transition-card">
        <div className="floor-transition-head">
          <span className="floor-transition-kicker">{chapterLabel || t(lang, 'floorTransition.ascending')}</span>
          <span className="floor-transition-type icon-label">
            <PixelIcon name={icon} size={12} />
            <span>{typeLabel}</span>
          </span>
        </div>

        <div className="floor-transition-body">
          <span className="floor-transition-num">FL {transition.fromFloor}</span>
          <div className="floor-transition-track" aria-hidden="true">
            <div className="floor-transition-steps">
              <span className="stair-step step-1" />
              <span className="stair-step step-2" />
              <span className="stair-step step-3" />
              <span className="stair-step step-4" />
            </div>
            <div className="floor-transition-walker">
              <PixelSprite
                name={transition.sprite || 'warrior'}
                size={42}
                anim="idle"
                colorTheme={transition.colorTheme}
              />
            </div>
          </div>
          <span className="floor-transition-num floor-transition-next">
            FL {transition.toFloor}
          </span>
        </div>
      </div>
    </div>
  );
}
