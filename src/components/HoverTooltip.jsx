import { useEffect } from 'react';
import PixelIcon from './PixelIcon.jsx';

const TOOLTIP_MAX_W = 280;
const MARGIN = 12;

/**
 * Viewport-clamped instant pixel tooltip rendered above or below any hovered, focused,
 * or tapped element. Tapping outside or pressing Escape dismisses tap-opened tooltips.
 */
export default function HoverTooltip({ tooltip, onDismiss }) {
  useEffect(() => {
    if (!tooltip || !onDismiss) return undefined;
    const handlePointerDown = (e) => {
      if (e.target?.closest?.('[data-tooltip-trigger="true"]')) return;
      onDismiss();
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onDismiss();
    };
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [tooltip, onDismiss]);

  if (!tooltip) return null;

  const viewportW = typeof window !== 'undefined' ? window.innerWidth || 1280 : 1280;
  const viewportH = typeof window !== 'undefined' ? window.innerHeight || 720 : 720;
  const width = Math.min(TOOLTIP_MAX_W, viewportW - MARGIN * 2);

  const rect = tooltip.rect;
  const hasRect = rect && (rect.width > 0 || rect.height > 0);

  let style = { left: `${MARGIN}px`, top: `${MARGIN}px`, width: `${width}px` };
  let placement = 'top';
  let arrowLeft = null;

  if (hasRect) {
    const centerX = rect.left + rect.width / 2;
    const clampedLeft = Math.max(
      MARGIN,
      Math.min(viewportW - width - MARGIN, centerX - width / 2)
    );
    arrowLeft = Math.round(Math.max(18, Math.min(width - 18, centerX - clampedLeft)));

    if (rect.top < 115) {
      placement = 'bottom';
      style = {
        left: `${Math.round(clampedLeft)}px`,
        top: `${Math.round(rect.bottom + 10)}px`,
        width: `${width}px`,
      };
    } else {
      placement = 'top';
      style = {
        left: `${Math.round(clampedLeft)}px`,
        bottom: `${Math.round(viewportH - rect.top + 10)}px`,
        width: `${width}px`,
      };
    }
  }

  return (
    <div
      className={`hover-tooltip placement-${placement}`}
      role="tooltip"
      style={style}
    >
      {arrowLeft !== null && (
        <span
          className={`hover-tooltip-arrow ${placement === 'bottom' ? 'arrow-up' : 'arrow-down'}`}
          style={{ left: `${arrowLeft}px` }}
          aria-hidden="true"
        />
      )}
      <div className="hover-tooltip-head">
        <span className="icon-label">
          {tooltip.icon && <PixelIcon name={tooltip.icon} size={14} />}
          <strong>{tooltip.title}</strong>
        </span>
        {tooltip.badge && <span className="hover-tooltip-badge">{tooltip.badge}</span>}
      </div>
      <p className="hover-tooltip-body">{tooltip.desc}</p>
    </div>
  );
}
