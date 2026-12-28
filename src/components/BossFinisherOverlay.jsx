import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { t } from '../i18n/index.js';
import PixelSprite from './PixelSprite.jsx';

/**
 * Hitstop flash + slow-motion FINISH!! overlay with HTML5 Canvas finishing slash,
 * shockwave rings, and decelerating slow-mo pixel shatter particles on 5F/10F/15F bosses.
 */
export default function BossFinisherOverlay({ finisher, lang, onDone }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!finisher) return undefined;

    const timer = window.setTimeout(() => {
      onDone?.();
    }, finisher.isFinalBoss ? 1450 : 1250);

    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        '.finisher-ribbon',
        { opacity: 0, scale: 1.24, y: 8 },
        { opacity: 1, scale: 1, y: 0, duration: 0.28, ease: 'power3.out' },
        0.04
      ).to(
        '.finisher-ribbon',
        { scale: 0.97, y: -6, duration: 0.92, ease: 'power1.out' },
        0.32
      );

      if (finisher.sprite) {
        tl.fromTo(
          '.finisher-boss-echo',
          { opacity: 0.95, scale: 1.04, filter: 'brightness(3.2)' },
          {
            opacity: 0,
            scale: 1.48,
            y: -26,
            filter: 'brightness(1.2) blur(4px)',
            duration: 1.2,
            ease: 'power2.out',
          },
          0.08
        );
      }
    }, rootRef);

    // 60fps HTML5 Canvas slash-flash & slow-motion shatter burst
    let rafId = 0;
    const canvas = canvasRef.current;
    let ctx2d = null;
    if (canvas) {
      try {
        ctx2d = canvas.getContext('2d');
      } catch {
        ctx2d = null;
      }
    }

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth || 960;
      canvas.height = window.innerHeight || 640;
    };

    if (ctx2d && canvas) {
      resize();
      const shards = Array.from({ length: finisher.isFinalBoss ? 56 : 40 }, (_, i) => {
        const angle = (i / (finisher.isFinalBoss ? 56 : 40)) * Math.PI * 2 + (i % 3) * 0.14;
        return {
          angle,
          maxDist: 140 + (i % 7) * 52,
          size: 4 + (i % 4) * 2,
          color:
            i % 3 === 0
              ? '#f6c453'
              : i % 3 === 1
                ? '#ff5d73'
                : finisher.isFinalBoss
                  ? '#ffffff'
                  : '#5eead4',
        };
      });

      const startTime = performance.now();
      const draw = (now) => {
        const elapsed = (now - startTime) / 1000;
        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;

        ctx2d.clearRect(0, 0, w, h);

        // 1. Diagonal finishing slash beam (0s -> 0.42s)
        if (elapsed < 0.45) {
          const slashT = elapsed / 0.45;
          ctx2d.save();
          ctx2d.translate(cx, cy);
          ctx2d.rotate(-0.32);
          ctx2d.globalAlpha = Math.max(0, 1 - slashT);
          const beamLen = Math.max(w, h) * 1.25 * Math.min(1, slashT * 3.6);
          const beamWidth = Math.max(2, (1 - slashT) * (finisher.isFinalBoss ? 22 : 14));
          const grad = ctx2d.createLinearGradient(-beamLen / 2, 0, beamLen / 2, 0);
          grad.addColorStop(0, 'transparent');
          grad.addColorStop(0.35, '#ff5d73');
          grad.addColorStop(0.5, '#ffffff');
          grad.addColorStop(0.65, '#f6c453');
          grad.addColorStop(1, 'transparent');
          ctx2d.fillStyle = grad;
          ctx2d.fillRect(-beamLen / 2, -beamWidth / 2, beamLen, beamWidth);
          ctx2d.restore();
        }

        // 2. Expanding slow-motion shockwave ring (0.06s -> 1.05s)
        if (elapsed >= 0.06 && elapsed < 1.1) {
          const ringT = (elapsed - 0.06) / 1.04;
          const eased = 1 - Math.pow(1 - ringT, 3);
          ctx2d.save();
          ctx2d.strokeStyle = finisher.isFinalBoss ? '#f6c453' : '#ff5d73';
          ctx2d.lineWidth = Math.max(1, (1 - ringT) * 7);
          ctx2d.globalAlpha = (1 - ringT) * 0.85;
          ctx2d.beginPath();
          ctx2d.arc(cx, cy, 36 + eased * Math.max(w, h) * 0.44, 0, Math.PI * 2);
          ctx2d.stroke();
          ctx2d.restore();
        }

        // 3. Decelerating slow-motion shatter pixels
        const slowProgress = 1 - Math.pow(1 - Math.min(1, elapsed / 1.25), 3.4);
        for (const s of shards) {
          const dist = 16 + s.maxDist * slowProgress;
          const px = Math.round(cx + Math.cos(s.angle) * dist);
          const py = Math.round(cy + Math.sin(s.angle) * dist * 0.68);
          ctx2d.fillStyle = s.color;
          ctx2d.globalAlpha = Math.max(0, 1 - elapsed / 1.35);
          ctx2d.fillRect(px, py, s.size, s.size);
        }
        ctx2d.globalAlpha = 1;

        if (elapsed < 1.45) {
          rafId = window.requestAnimationFrame(draw);
        }
      };

      rafId = window.requestAnimationFrame(draw);
      window.addEventListener('resize', resize);
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onDone?.();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gsapCtx.revert();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [finisher, onDone]);

  if (!finisher) return null;

  return (
    <div
      ref={rootRef}
      className={`boss-finisher-overlay ${finisher.isFinalBoss ? 'is-final-boss' : ''}`}
      role="status"
      aria-live="assertive"
      onClick={onDone}
    >
      <canvas ref={canvasRef} className="boss-finisher-canvas" aria-hidden="true" />
      <div className="finisher-hitstop-flash" aria-hidden="true" />
      {finisher.sprite && (
        <div className="finisher-boss-echo" aria-hidden="true">
          <PixelSprite name={finisher.sprite} size={184} />
        </div>
      )}
      <div className="finisher-ribbon">
        <span className="finisher-kicker">
          {finisher.isFinalBoss
            ? t(lang, 'bossFinisher.finalKicker')
            : t(lang, 'bossFinisher.kicker')}
        </span>
        <strong className="finisher-headline">
          {finisher.isFinalBoss
            ? t(lang, 'bossFinisher.finalTitle')
            : t(lang, 'bossFinisher.title')}
        </strong>
        {finisher.damage > 0 && (
          <span className="finisher-damage">-{finisher.damage}</span>
        )}
        <span className="finisher-target">{t(lang, `enemies.${finisher.enemyId}`)}</span>
      </div>
    </div>
  );
}
