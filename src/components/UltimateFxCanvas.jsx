import { useEffect, useRef } from 'react';

function drawWarriorFx(ctx, w, h, elapsed) {
  const cx = w / 2;
  const cy = h / 2;

  // Fiery diagonal speedlines
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.24);
  for (let i = 0; i < 18; i += 1) {
    const y = ((i - 9) / 9) * h * 0.42;
    const speed = 1100 + (i % 4) * 280;
    const x = -w * 0.7 + ((elapsed * speed + i * 110) % (w * 1.4));
    const len = 120 + (i % 3) * 70;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(246, 196, 83, 0.55)' : 'rgba(255, 93, 115, 0.5)';
    ctx.fillRect(x, y, len, 3 + (i % 2) * 2);
  }
  ctx.restore();

  // Giant sweeping crescent blade arc
  const arcT = Math.min(1, elapsed / 0.45);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.35 + arcT * 0.5);
  ctx.strokeStyle = '#f6c453';
  ctx.shadowColor = '#ff5d73';
  ctx.shadowBlur = 24;
  ctx.lineWidth = Math.max(2, (1 - Math.max(0, elapsed - 0.3) * 1.4) * 18);
  ctx.globalAlpha = Math.max(0, 1 - Math.max(0, elapsed - 0.38) * 1.8);
  ctx.beginPath();
  ctx.arc(-40, 0, Math.min(w, h) * 0.36, -Math.PI * 0.58, -Math.PI * 0.58 + arcT * Math.PI * 1.15);
  ctx.stroke();
  ctx.restore();
}

function drawOccultistFx(ctx, w, h, elapsed) {
  const cx = w / 2;
  const cy = h / 2;

  // Swirling cosmic vortex ring
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(elapsed * 2.4);
  const r = Math.min(w, h) * (0.22 + elapsed * 0.14);
  ctx.strokeStyle = 'rgba(180, 123, 255, 0.75)';
  ctx.lineWidth = 3;
  ctx.globalAlpha = Math.max(0, 1 - elapsed * 0.9);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    ctx.fillStyle = i % 2 === 0 ? '#c084fc' : '#38bdf8';
    ctx.fillRect(Math.cos(a) * r - 4, Math.sin(a) * r - 4, 8, 8);
  }
  ctx.restore();

  // Streaking starfall meteors
  for (let i = 0; i < 14; i += 1) {
    const startX = w * (0.1 + (i / 14) * 0.95);
    const startY = -40 - (i % 4) * 60;
    const progress = elapsed * (1.2 + (i % 3) * 0.35);
    const px = startX - progress * 340;
    const py = startY + progress * 440;
    ctx.save();
    ctx.strokeStyle = i % 2 === 0 ? '#e879f9' : '#7dd3fc';
    ctx.lineWidth = 3;
    ctx.globalAlpha = Math.max(0, 0.85 - elapsed * 0.75);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + 42, py - 54);
    ctx.stroke();
    ctx.restore();
  }
}

function drawWardenFx(ctx, w, h, elapsed) {
  const cx = w / 2;
  const cy = h / 2;

  // Rotating emerald-gold hexagonal Elder Sign mandala
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(elapsed * 1.1);
  const baseR = Math.min(w, h) * (0.18 + Math.min(0.24, elapsed * 0.32));
  ctx.strokeStyle = '#4cd6b5';
  ctx.shadowColor = '#4cd6b5';
  ctx.shadowBlur = 18;
  ctx.lineWidth = 3.5;
  ctx.globalAlpha = Math.max(0, 0.95 - elapsed * 0.85);
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * baseR;
    const y = Math.sin(a) * baseR;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  // Inner counter-rotating gold hex
  ctx.rotate(-elapsed * 2.2);
  ctx.strokeStyle = '#f6c453';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(a) * baseR * 0.74;
    const y = Math.sin(a) * baseR * 0.74;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // Expanding barrier pulse wave
  ctx.save();
  ctx.strokeStyle = 'rgba(76, 214, 181, 0.7)';
  ctx.lineWidth = Math.max(1, (1 - elapsed) * 8);
  ctx.globalAlpha = Math.max(0, 0.8 - elapsed * 0.9);
  ctx.beginPath();
  ctx.arc(cx, cy, 40 + elapsed * Math.max(w, h) * 0.52, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawHereticFx(ctx, w, h, elapsed) {
  const cx = w / 2;
  const cy = h / 2;

  // Concentric pulsing crimson choir shockwaves
  for (let ring = 0; ring < 3; ring += 1) {
    const t = Math.max(0, elapsed - ring * 0.12);
    if (t <= 0) continue;
    ctx.save();
    ctx.strokeStyle = ring % 2 === 0 ? '#f43f5e' : '#fbbf24';
    ctx.lineWidth = Math.max(1.5, (1 - t) * 7);
    ctx.globalAlpha = Math.max(0, 0.85 - t * 1.1);
    ctx.beginPath();
    ctx.arc(cx, cy, 34 + t * Math.max(w, h) * 0.44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Rising crimson sacrificial embers
  for (let i = 0; i < 24; i += 1) {
    const x = (w / 24) * i + Math.sin(elapsed * 8 + i) * 18;
    const y = h - ((elapsed * (320 + (i % 5) * 90) + i * 47) % (h + 60));
    ctx.fillStyle = i % 3 === 0 ? '#fda4af' : '#f43f5e';
    ctx.globalAlpha = Math.max(0, 0.9 - elapsed * 0.75);
    ctx.fillRect(Math.round(x), Math.round(y), 5, 5);
  }
  ctx.globalAlpha = 1;
}

function drawDetectiveFx(ctx, w, h, elapsed) {
  const cx = w / 2;
  const cy = h / 2;

  // Dual sweeping cyan-gold dramatic spotlight beams
  ctx.save();
  ctx.globalAlpha = Math.max(0, 0.28 - elapsed * 0.22);
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir < 0 ? w * 0.08 : w * 0.92, h);
    ctx.rotate(dir * (0.45 - Math.min(0.32, elapsed * 0.55)));
    const grad = ctx.createLinearGradient(0, 0, 0, -h * 1.25);
    grad.addColorStop(0, dir < 0 ? '#38bdf8' : '#f6c453');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-24, 0);
    ctx.lineTo(24, 0);
    ctx.lineTo(135, -h * 1.25);
    ctx.lineTo(-135, -h * 1.25);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Precision crosshair lock-on reticle snapping to center
  const lockScale = Math.max(1, 2.2 - elapsed * 3.8);
  const r = Math.min(w, h) * 0.16 * lockScale;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(elapsed * 1.8);
  ctx.strokeStyle = '#38bdf8';
  ctx.shadowColor = '#38bdf8';
  ctx.shadowBlur = 14;
  ctx.lineWidth = 2.5;
  ctx.globalAlpha = Math.max(0, 0.95 - elapsed * 0.85);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  // Crosshair ticks
  ctx.strokeStyle = '#f6c453';
  for (let i = 0; i < 4; i += 1) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r * 0.72), Math.sin(a) * (r * 0.72));
    ctx.lineTo(Math.cos(a) * (r * 1.22), Math.sin(a) * (r * 1.22));
    ctx.stroke();
  }
  ctx.restore();
}

const FX_RENDERERS = {
  warrior: drawWarriorFx,
  occultist: drawOccultistFx,
  warden: drawWardenFx,
  heretic: drawHereticFx,
  detective: drawDetectiveFx,
};

/**
 * 60fps full-screen HTML5 Canvas rendering class-specific Ultimate burst effects
 * for all 5 investigator classes.
 */
export default function UltimateFxCanvas({ classId = 'warrior' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let ctx = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return undefined;

    const drawFn = FX_RENDERERS[classId] || FX_RENDERERS.warrior;
    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      canvas.width = window.innerWidth || 960;
      canvas.height = window.innerHeight || 640;
    };
    resize();

    const loop = (now) => {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawFn(ctx, canvas.width, canvas.height, elapsed);
      if (elapsed < 1.05) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    rafId = window.requestAnimationFrame(loop);
    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [classId]);

  return (
    <canvas
      ref={canvasRef}
      className="ultimate-fx-canvas"
      data-class-fx={classId}
      aria-hidden="true"
    />
  );
}
