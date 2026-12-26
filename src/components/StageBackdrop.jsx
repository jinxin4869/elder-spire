import { useEffect, useRef } from 'react';

/**
 * Pure-JS Canvas ambient particle backdrop tuned per Cthulhu Mythos stage:
 * - Stage 1 (mist): slow drifting sea fog pixels
 * - Stage 2 (runes): floating purple arcane motes
 * - Stage 3 (embers): rising abyssal sparks
 */
export default function StageBackdrop({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = theme.particleMode === 'blizzard' ? 54 : 36;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: theme.particleMode === 'starlight' ? (Math.random() > 0.6 ? 3 : 5) : Math.random() > 0.5 ? 4 : 6,
      vx:
        theme.particleMode === 'blizzard'
          ? 1.1 + Math.random() * 1.4
          : theme.particleMode === 'storm'
            ? -0.6 - Math.random() * 0.6
            : (Math.random() - 0.5) * 0.45,
      vy:
        theme.particleMode === 'embers'
          ? -(0.4 + Math.random() * 0.9)
          : theme.particleMode === 'blizzard'
            ? 0.9 + Math.random() * 1.2
            : theme.particleMode === 'storm'
              ? 1.4 + Math.random() * 1.4
              : theme.particleMode === 'runes' || theme.particleMode === 'void'
                ? -(0.15 + Math.random() * 0.35)
                : (Math.random() - 0.5) * 0.2,
      alpha: 0.25 + Math.random() * 0.6,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = theme.particleColor;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) p.y = -10;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.globalAlpha = p.alpha;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <div
      className="stage-backdrop"
      style={{
        background: `linear-gradient(180deg, ${theme.bgTop} 0%, ${theme.bgBottom} 100%)`,
      }}
      aria-hidden="true"
    >
      <div className="stage-brick-overlay" />
      <canvas ref={canvasRef} className="stage-particles" />
    </div>
  );
}
