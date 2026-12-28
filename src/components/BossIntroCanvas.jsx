import { useEffect, useRef } from 'react';

const BOSS_PALETTES = {
  dagon_acolyte: { primary: '#5eead4', secondary: '#ff5d73', glow: 'rgba(94, 234, 212, 0.45)' },
  formless_spawn: { primary: '#c084fc', secondary: '#f43f5e', glow: 'rgba(192, 132, 252, 0.45)' },
  avatar_of_cthulhu: { primary: '#ff5d73', secondary: '#5eead4', glow: 'rgba(255, 93, 115, 0.5)' },
  shoggoth_lord: { primary: '#38bdf8', secondary: '#4ade80', glow: 'rgba(56, 189, 248, 0.48)' },
  dunwich_horror: { primary: '#a855f7', secondary: '#fde047', glow: 'rgba(168, 85, 247, 0.48)' },
  haunter_of_the_dark: { primary: '#9333ea', secondary: '#ff2e55', glow: 'rgba(147, 51, 234, 0.5)' },
  nyarlathotep_chaos: { primary: '#fbbf24', secondary: '#7c3aed', glow: 'rgba(251, 191, 36, 0.48)' },
  elder_scientist: { primary: '#38bdf8', secondary: '#facc15', glow: 'rgba(56, 189, 248, 0.45)' },
  mi_go_warden: { primary: '#db2777', secondary: '#38bdf8', glow: 'rgba(219, 39, 119, 0.48)' },
  wilbur_whateley: { primary: '#a855f7', secondary: '#e11d48', glow: 'rgba(168, 85, 247, 0.45)' },
  whateley_patriarch: { primary: '#fde047', secondary: '#7c3aed', glow: 'rgba(253, 224, 71, 0.45)' },
  starry_priest: { primary: '#fbbf24', secondary: '#9333ea', glow: 'rgba(251, 191, 36, 0.45)' },
  shadow_stalker: { primary: '#e879f9', secondary: '#f43f5e', glow: 'rgba(232, 121, 249, 0.48)' },
  zoog_chieftain: { primary: '#4ade80', secondary: '#fde047', glow: 'rgba(74, 222, 128, 0.45)' },
  moon_beast_captain: { primary: '#f472b6', secondary: '#f59e0b', glow: 'rgba(244, 114, 182, 0.48)' },
};

function drawLightningBolt(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.shadowColor = color;
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  const steps = 7;
  for (let i = 1; i < steps; i += 1) {
    const t = i / steps;
    const jitter = ((i % 2 === 0 ? 1 : -1) * 28) + Math.sin(t * 17) * 14;
    ctx.lineTo(x1 + (x2 - x1) * t + jitter, y1 + (y2 - y1) * t);
  }
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function drawAbyssalTendrils(ctx, w, h, elapsed, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.globalAlpha = Math.min(0.65, elapsed * 1.1);
  for (let i = 0; i < 6; i += 1) {
    const fromLeft = i < 3;
    const baseX = fromLeft ? w * (0.08 + i * 0.09) : w * (0.92 - (i - 3) * 0.09);
    const reach = Math.min(1, elapsed * 1.4) * h * (0.42 + (i % 3) * 0.1);
    ctx.beginPath();
    ctx.moveTo(baseX, h);
    const sway = Math.sin(elapsed * 5 + i * 1.4) * 26;
    ctx.quadraticCurveTo(baseX + sway, h - reach * 0.55, baseX + sway * 1.4, h - reach);
    ctx.stroke();
  }
  ctx.restore();
}

function drawEclipseSigil(ctx, cx, cy, elapsed, primary, secondary) {
  const pulse = 1 + Math.sin(elapsed * 7) * 0.06;
  const r = Math.min(185, 65 + elapsed * 130) * pulse;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(elapsed * 0.85);
  ctx.strokeStyle = primary;
  ctx.lineWidth = 2.5;
  ctx.globalAlpha = Math.min(0.65, elapsed * 1.1) * Math.max(0.25, 1 - Math.max(0, elapsed - 1.6) * 0.7);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.rotate(-elapsed * 1.6);
  ctx.strokeStyle = secondary;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * r * 0.88;
    const y = Math.sin(a) * r * 0.88;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

/**
 * Full-screen HTML5 Canvas layer for boss entrance lightning, tendrils, eclipse sigils, and shockwaves.
 */
export default function BossIntroCanvas({ enemyId, isFinalBoss = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let ctx;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return undefined;

    const palette = BOSS_PALETTES[enemyId] || BOSS_PALETTES.avatar_of_cthulhu;
    const particleCount = isFinalBoss ? 52 : 36;
    const particles = Array.from({ length: particleCount }, (_, idx) => ({
      angle: (idx / particleCount) * Math.PI * 2,
      radius: 260 + (idx % 5) * 48,
      speed: 2.2 + (idx % 4) * 0.75,
      size: 3 + (idx % 3) * 2,
    }));

    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      canvas.width = window.innerWidth || 960;
      canvas.height = window.innerHeight || 640;
    };
    resize();

    const renderFrame = (now) => {
      const elapsed = (now - startTime) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h * 0.44;

      ctx.clearRect(0, 0, w, h);

      // 1. Rising abyssal tendrils & optional 15F final boss eclipse sigil
      drawAbyssalTendrils(ctx, w, h, elapsed, palette.glow);
      if (isFinalBoss) {
        drawEclipseSigil(ctx, cx, cy, elapsed, palette.primary, palette.secondary);
      }

      // 2. Converging vortex pixels before boss slam, bursting outward after 0.55s
      ctx.fillStyle = palette.primary;
      for (const p of particles) {
        const dist =
          elapsed < 0.55
            ? Math.max(12, p.radius * (1 - elapsed / 0.58))
            : 24 + (elapsed - 0.55) * 420 * (p.speed * 0.45);
        const a = p.angle + elapsed * p.speed;
        const px = Math.round(cx + Math.cos(a) * dist);
        const py = Math.round(cy + Math.sin(a) * dist * 0.65);
        ctx.globalAlpha = Math.max(0, 1 - Math.max(0, elapsed - 0.75) * 0.7);
        ctx.fillRect(px, py, p.size, p.size);
      }

      // 3. Lightning bolts during arrival climax (0.28s - 0.82s)
      if (elapsed >= 0.28 && elapsed <= 0.82) {
        drawLightningBolt(ctx, w * 0.16, 0, cx - 32, cy, palette.secondary, 3);
        drawLightningBolt(ctx, w * 0.84, 0, cx + 32, cy, palette.primary, 2.5);
        if (isFinalBoss) {
          drawLightningBolt(ctx, cx, 0, cx, cy - 28, '#ffffff', 3.4);
        }
      }

      // 4. Radial shockwave rings on boss impact (0.52s - 1.5s)
      if (elapsed >= 0.52) {
        const ringT = (elapsed - 0.52) / 0.95;
        if (ringT < 1) {
          ctx.save();
          ctx.strokeStyle = palette.secondary;
          ctx.lineWidth = Math.max(1, 6 * (1 - ringT));
          ctx.globalAlpha = 1 - ringT;
          ctx.beginPath();
          ctx.arc(cx, cy, 40 + ringT * Math.max(w, h) * 0.42, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      if (elapsed < 2.8) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [enemyId, isFinalBoss]);

  return <canvas ref={canvasRef} className="boss-intro-canvas" aria-hidden="true" />;
}
