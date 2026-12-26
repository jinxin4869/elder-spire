import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { sfx } from '../audio/sfx.js';
import { TUTORIAL_STEP_DEFS } from '../engine/tutorial.js';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';

const SPOTLIGHT_PAD = 6;
const TOOLTIP_MAX_WIDTH = 440;
const EDGE_MARGIN = 16;

function measureTargets(selectors) {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return { rects: [], viewportW: 1280, viewportH: 720 };
  }
  const viewportW = window.innerWidth || 1280;
  const viewportH = window.innerHeight || 720;
  const rects = [];

  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (!el || typeof el.getBoundingClientRect !== 'function') continue;
    const raw = el.getBoundingClientRect();
    if (raw.width <= 0 || raw.height <= 0) continue;
    rects.push({
      left: Math.max(4, raw.left - SPOTLIGHT_PAD),
      top: Math.max(4, raw.top - SPOTLIGHT_PAD),
      width: Math.min(viewportW - 8, raw.width + SPOTLIGHT_PAD * 2),
      height: Math.min(viewportH - 8, raw.height + SPOTLIGHT_PAD * 2),
    });
  }

  return { rects, viewportW, viewportH };
}

function computeTooltipLayout(rects, viewportW, viewportH) {
  if (!rects.length) {
    return { placement: 'center', style: {}, arrowLeft: null };
  }

  const minTop = Math.min(...rects.map((r) => r.top));
  const maxBottom = Math.max(...rects.map((r) => r.top + r.height));
  const anchor = rects[0];
  const anchorCenterX = anchor.left + anchor.width / 2;

  const tooltipW = Math.min(TOOLTIP_MAX_WIDTH, viewportW - EDGE_MARGIN * 2);
  const clampedLeft = Math.max(
    EDGE_MARGIN,
    Math.min(viewportW - tooltipW - EDGE_MARGIN, anchorCenterX - tooltipW / 2)
  );
  const arrowLeft = Math.max(24, Math.min(tooltipW - 24, anchorCenterX - clampedLeft));

  const spaceAbove = minTop - EDGE_MARGIN;
  const spaceBelow = viewportH - maxBottom - EDGE_MARGIN;

  if (spaceBelow >= 230 || spaceBelow >= spaceAbove) {
    return {
      placement: 'bottom',
      style: {
        left: `${Math.round(clampedLeft)}px`,
        top: `${Math.round(Math.min(viewportH - 220, maxBottom + 14))}px`,
        width: `${Math.round(tooltipW)}px`,
      },
      arrowLeft: Math.round(arrowLeft),
    };
  }

  return {
    placement: 'top',
    style: {
      left: `${Math.round(clampedLeft)}px`,
      bottom: `${Math.round(Math.max(EDGE_MARGIN, viewportH - minTop + 14))}px`,
      width: `${Math.round(tooltipW)}px`,
    },
    arrowLeft: Math.round(arrowLeft),
  };
}

/**
 * Full-screen locked spotlight tutorial overlay inspired by Slay the Spire & Balatro.
 * Blocks all clicks and keyboard shortcuts outside the tutorial card until finished or skipped.
 */
export default function TutorialOverlay({ lang, onComplete }) {
  const maskId = useId();
  const nudgeTimerRef = useRef(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [nudge, setNudge] = useState(false);
  const [layout, setLayout] = useState({ rects: [], viewportW: 1280, viewportH: 720 });

  useEffect(
    () => () => {
      if (nudgeTimerRef.current) window.clearTimeout(nudgeTimerRef.current);
    },
    []
  );

  const stepDef = TUTORIAL_STEP_DEFS[stepIdx] || TUTORIAL_STEP_DEFS[0];
  const isFirst = stepIdx === 0;
  const isLast = stepIdx >= TUTORIAL_STEP_DEFS.length - 1;

  const refreshMeasure = useCallback(() => {
    setLayout(measureTargets(stepDef.targets));
  }, [stepDef]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(refreshMeasure);
    window.addEventListener('resize', refreshMeasure);
    window.addEventListener('scroll', refreshMeasure, true);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', refreshMeasure);
      window.removeEventListener('scroll', refreshMeasure, true);
    };
  }, [refreshMeasure]);

  const handleNext = useCallback(() => {
    sfx.click();
    if (isLast) {
      onComplete();
    } else {
      setStepIdx((prev) => prev + 1);
    }
  }, [isLast, onComplete]);

  const handlePrev = useCallback(() => {
    if (isFirst) return;
    sfx.click();
    setStepIdx((prev) => Math.max(0, prev - 1));
  }, [isFirst]);

  const handleSkip = useCallback(() => {
    sfx.click();
    onComplete();
  }, [onComplete]);

  // Capture navigation arrows while blocking game shortcuts underneath
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  const handleBlockedBackdropClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setNudge(true);
    if (nudgeTimerRef.current) window.clearTimeout(nudgeTimerRef.current);
    nudgeTimerRef.current = window.setTimeout(() => setNudge(false), 320);
  };

  const tooltipLayout = computeTooltipLayout(
    layout.rects,
    layout.viewportW,
    layout.viewportH
  );

  return (
    <div
      className={`tutorial-lock-backdrop ${
        tooltipLayout.placement === 'center' ? 'is-centered' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={t(lang, 'tutorial.label')}
      onClick={handleBlockedBackdropClick}
    >
      {/* Dimmed full-screen scrim with crisp spotlight cutouts */}
      {layout.rects.length > 0 && (
        <svg
          className="tutorial-spotlight-svg"
          width={layout.viewportW}
          height={layout.viewportH}
          aria-hidden="true"
        >
          <defs>
            <mask id={maskId}>
              <rect
                x="0"
                y="0"
                width={layout.viewportW}
                height={layout.viewportH}
                fill="white"
              />
              {layout.rects.map((r, idx) => (
                <rect
                  key={idx}
                  x={r.left}
                  y={r.top}
                  width={r.width}
                  height={r.height}
                  rx="4"
                  ry="4"
                  fill="black"
                />
              ))}
            </mask>
          </defs>
          <rect
            x="0"
            y="0"
            width={layout.viewportW}
            height={layout.viewportH}
            fill="rgba(4, 9, 14, 0.78)"
            mask={`url(#${maskId})`}
          />
        </svg>
      )}

      {/* Glowing focus rings around each spotlight target */}
      {layout.rects.map((r, idx) => (
        <div
          key={`${stepDef.id}-${idx}`}
          className={`tutorial-focus-ring tone-${stepDef.tone}`}
          style={{
            left: `${r.left}px`,
            top: `${r.top}px`,
            width: `${r.width}px`,
            height: `${r.height}px`,
          }}
          aria-hidden="true"
        />
      ))}

      {/* Interactive Tooltip Card (the ONLY clickable area while tutorial is active) */}
      <div
        className={`tutorial-card tone-${stepDef.tone} placement-${tooltipLayout.placement} ${
          nudge ? 'is-nudged' : ''
        }`}
        style={tooltipLayout.style}
        onClick={(e) => e.stopPropagation()}
      >
        {tooltipLayout.arrowLeft !== null && tooltipLayout.placement === 'bottom' && (
          <span
            className="tutorial-arrow arrow-up"
            style={{ left: `${tooltipLayout.arrowLeft}px` }}
            aria-hidden="true"
          />
        )}
        {tooltipLayout.arrowLeft !== null && tooltipLayout.placement === 'top' && (
          <span
            className="tutorial-arrow arrow-down"
            style={{ left: `${tooltipLayout.arrowLeft}px` }}
            aria-hidden="true"
          />
        )}

        <div className="tutorial-card-head">
          <span className="tutorial-step-badge icon-label">
            <PixelIcon name={stepDef.icon} size={13} />
            <strong>
              {t(lang, 'tutorial.badge', {
                step: stepIdx + 1,
                total: TUTORIAL_STEP_DEFS.length,
              })}
            </strong>
          </span>

          <div className="tutorial-dots" aria-hidden="true">
            {TUTORIAL_STEP_DEFS.map((s, idx) => (
              <span
                key={s.id}
                className={`tutorial-dot ${
                  idx === stepIdx ? 'is-current' : idx < stepIdx ? 'is-done' : ''
                }`}
              />
            ))}
          </div>
        </div>

        <h3 className="tutorial-step-title">{t(lang, `tutorial.${stepDef.id}.title`)}</h3>

        {/* Balatro-inspired color-coded role tags */}
        <div className="tutorial-role-badges">
          {stepDef.badges.map((badgeKey) => (
            <span key={badgeKey} className={`tutorial-role-badge badge-${badgeKey}`}>
              {t(lang, `tutorial.badges.${badgeKey}`)}
            </span>
          ))}
        </div>

        <p className="tutorial-step-body">{t(lang, `tutorial.${stepDef.id}.body`)}</p>

        <p className="tutorial-lock-note">{t(lang, 'tutorial.lockNote')}</p>

        <div className="tutorial-card-actions">
          <button
            type="button"
            className="pixel-btn btn-sm btn-ghost"
            onClick={handleSkip}
          >
            {t(lang, 'tutorial.skip')}
          </button>

          <div className="tutorial-nav-group">
            {!isFirst && (
              <button
                type="button"
                className="pixel-btn btn-sm btn-ghost"
                onClick={handlePrev}
              >
                {t(lang, 'tutorial.prev')}
              </button>
            )}
            <button
              type="button"
              className="pixel-btn btn-sm btn-primary"
              onClick={handleNext}
            >
              {isLast ? t(lang, 'tutorial.finish') : t(lang, 'tutorial.next')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
