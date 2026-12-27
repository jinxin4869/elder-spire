import { useEffect, useRef } from 'react';

const W = 240;
const H = 112;

const MOOD_SKIES = {
  opening: {
    elder_spire: ['#071419', '#0e2830', '#18424a'],
    mountains_of_madness: ['#061322', '#0f2842', '#1d4563'],
    dunwich_horror: ['#0f0c1a', '#1d1630', '#2e2144'],
    haunter_of_the_dark: ['#070511', '#150d28', '#291038'],
    dream_quest_kadath: ['#0d122e', '#22174a', '#3d2252'],
  },
  lucid: ['#0d2438', '#22577a', '#f6b868'], // Clear dawn breaking
  frayed: ['#151226', '#2e2046', '#7b4f6e'], // Eerie twilight mist
  madness: ['#12040d', '#3a0a24', '#8a1438'], // Crimson cosmic eclipse
};

function drawSky(ctx, colors, t, mood) {
  const grad = ctx.createLinearGradient(0, 0, 0, H * 0.72);
  grad.addColorStop(0, colors[0]);
  grad.addColorStop(0.58, colors[1]);
  grad.addColorStop(1, colors[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Twinkling pixel stars
  for (let i = 0; i < 36; i += 1) {
    const sx = (i * 53 + 17) % W;
    const sy = (i * 29 + 7) % Math.floor(H * 0.48);
    const twinkle = Math.sin(t * 2.2 + i * 1.7);
    if (twinkle > -0.25) {
      ctx.fillStyle =
        mood === 'madness'
          ? i % 3 === 0
            ? '#ff4d6d'
            : '#fde047'
          : i % 4 === 0
            ? '#bae6fd'
            : '#f8fafc';
      ctx.fillRect(sx, sy, 1, 1);
    }
  }

  // Celestial body (Dawn Sun / Pale Moon / Crimson Eclipse)
  const cx = mood === 'lucid' ? 178 : 186;
  const cy = mood === 'lucid' ? 54 : 26;
  if (mood === 'madness') {
    ctx.fillStyle = '#ff2e55';
    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#09030b';
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
    // Slit cosmic eye pulse
    ctx.fillStyle = '#fde047';
    ctx.fillRect(cx - 4, cy - 1, 8, 2);
  } else if (mood === 'lucid') {
    ctx.fillStyle = 'rgba(254, 240, 138, 0.32)';
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = mood === 'frayed' ? '#e9d5ff' : '#e2f1f8';
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawElderSpireScene(ctx, t, mood, panX) {
  // Distant jagged obsidian spire rising from the sea
  const sx = Math.round(122 + panX * 0.6);
  ctx.fillStyle = '#071014';
  ctx.beginPath();
  ctx.moveTo(sx - 20, 74);
  ctx.lineTo(sx - 8, 28);
  ctx.lineTo(sx, 14);
  ctx.lineTo(sx + 8, 28);
  ctx.lineTo(sx + 20, 74);
  ctx.closePath();
  ctx.fill();

  // Spire glowing abyssal rune windows
  ctx.fillStyle = mood === 'madness' ? '#ff4d6d' : '#4cd6b5';
  ctx.fillRect(sx - 1, 24, 2, 4);
  ctx.fillRect(sx - 2, 36, 4, 2);
  ctx.fillRect(sx - 1, 48, 2, 5);

  // Innsmouth lighthouse on left cliff
  const lx = Math.round(32 + panX);
  ctx.fillStyle = '#0b181d';
  ctx.fillRect(0, 62, 54, 16);
  ctx.fillStyle = '#1e353d';
  ctx.fillRect(lx, 36, 10, 28);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(lx + 2, 38, 6, 4);

  // Sweeping lighthouse beam
  const beamAlpha = 0.14 + Math.sin(t * 1.8) * 0.08;
  ctx.fillStyle = `rgba(254, 240, 138, ${beamAlpha.toFixed(2)})`;
  ctx.beginPath();
  ctx.moveTo(lx + 8, 39);
  ctx.lineTo(lx + 115, 28 + Math.sin(t * 1.2) * 8);
  ctx.lineTo(lx + 115, 48 + Math.sin(t * 1.2) * 8);
  ctx.closePath();
  ctx.fill();

  // Sea water & animated pixel ripples
  ctx.fillStyle = mood === 'lucid' ? '#144459' : '#081b22';
  ctx.fillRect(0, 74, W, H - 74);
  for (let y = 77; y < H; y += 4) {
    const waveOffset = Math.round(Math.sin(t * 2 + y * 0.4) * 6);
    ctx.fillStyle =
      mood === 'lucid'
        ? 'rgba(254, 240, 138, 0.35)'
        : mood === 'madness'
          ? 'rgba(255, 77, 109, 0.3)'
          : 'rgba(76, 214, 181, 0.25)';
    ctx.fillRect((y * 19 + waveOffset + W) % (W - 24), y, 18, 1);
  }

  // Foreground wooden harbor pier
  ctx.fillStyle = '#0d1417';
  ctx.fillRect(0, 88, 92, 6);
  for (let px = 8; px < 88; px += 18) {
    ctx.fillRect(px, 84, 4, 28);
  }
}

function drawMountainsScene(ctx, t, mood, panX) {
  // Shimmering polar aurora ribbon
  if (mood !== 'lucid') {
    for (let x = 0; x < W; x += 4) {
      const ay = 18 + Math.sin(x * 0.04 + t * 1.3) * 8;
      ctx.fillStyle =
        mood === 'madness' ? 'rgba(244, 63, 94, 0.25)' : 'rgba(74, 222, 128, 0.24)';
      ctx.fillRect(x, ay, 4, 10);
    }
  }

  // Jagged black Mountains of Madness silhouette
  const ox = Math.round(panX * 0.5);
  ctx.fillStyle = '#09111d';
  ctx.beginPath();
  ctx.moveTo(0, 82);
  ctx.lineTo(28 + ox, 36);
  ctx.lineTo(62 + ox, 58);
  ctx.lineTo(104 + ox, 18);
  ctx.lineTo(142 + ox, 52);
  ctx.lineTo(182 + ox, 24);
  ctx.lineTo(220 + ox, 54);
  ctx.lineTo(W, 42);
  ctx.lineTo(W, 84);
  ctx.closePath();
  ctx.fill();

  // Distant five-pointed Elder Star-City ruins on the saddle
  ctx.fillStyle = '#1e3a5f';
  ctx.fillRect(108 + ox, 34, 8, 22);
  ctx.fillRect(120 + ox, 40, 6, 16);
  ctx.fillRect(96 + ox, 42, 7, 14);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(111 + ox, 38, 2, 2);

  // Snowfield foreground
  ctx.fillStyle = mood === 'lucid' ? '#dbeafe' : '#94a3b8';
  ctx.fillRect(0, 80, W, H - 80);
  ctx.fillStyle = mood === 'lucid' ? '#f8fafc' : '#cbd5e1';
  ctx.fillRect(0, 80, W, 6);

  // Antarctic Base Camp windbreak tents with glowing kerosene lamp
  const tx = Math.round(42 + panX);
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(tx, 92);
  ctx.lineTo(tx + 14, 74);
  ctx.lineTo(tx + 28, 92);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(tx + 12, 84, 5, 7);

  // Diagonal blizzard snow pixels
  ctx.fillStyle = 'rgba(241, 245, 249, 0.72)';
  for (let i = 0; i < 40; i += 1) {
    const sx = (i * 37 - Math.floor(t * 48) + W * 10) % W;
    const sy = (i * 23 + Math.floor(t * 28)) % H;
    ctx.fillRect(sx, sy, 2, 1);
  }
}

function drawDunwichScene(ctx, t, mood, panX) {
  // Periodic storm lightning flash
  const flash = mood !== 'lucid' && Math.sin(t * 3.1) > 0.92;
  if (flash) {
    ctx.fillStyle = 'rgba(233, 213, 255, 0.25)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(156, 0, 2, 34);
    ctx.fillRect(152, 34, 2, 24);
  }

  // Rolling Dunwich Hills & Sentinel Hill crest
  const ox = Math.round(panX * 0.5);
  ctx.fillStyle = '#140f24';
  ctx.beginPath();
  ctx.moveTo(0, 82);
  ctx.quadraticCurveTo(64 + ox, 52, 128 + ox, 70);
  ctx.quadraticCurveTo(180 + ox, 40, W, 68);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();

  // Sentinel Hill megalithic stone ring atop right hill
  ctx.fillStyle = '#2d1e46';
  for (const dx of [158, 168, 180, 190]) {
    ctx.fillRect(dx + ox, 44, 5, 16);
  }
  ctx.fillStyle = mood === 'madness' ? '#f43f5e' : '#a855f7';
  ctx.fillRect(173 + ox, 48, 4, 8);

  // Whateley weathered farmhouse on left slope
  const hx = Math.round(44 + panX);
  ctx.fillStyle = '#1b1429';
  ctx.fillRect(hx, 64, 34, 22);
  ctx.beginPath();
  ctx.moveTo(hx - 4, 64);
  ctx.lineTo(hx + 17, 50);
  ctx.lineTo(hx + 38, 64);
  ctx.closePath();
  ctx.fill();
  // Glowing upstairs attic window
  ctx.fillStyle = '#fde047';
  ctx.fillRect(hx + 14, 58, 6, 5);
  ctx.fillStyle = '#a855f7';
  ctx.fillRect(hx + 6, 72, 5, 5);

  // Foreground fog drift
  ctx.fillStyle = 'rgba(216, 180, 254, 0.14)';
  const fogX = Math.round((t * 10) % W);
  ctx.fillRect(fogX - W, 86, W, 12);
  ctx.fillRect(fogX, 86, W, 12);
}

function drawHaunterScene(ctx, t, mood, panX) {
  const ox = Math.round(panX * 0.6);

  // Blackout Providence city rooftops
  ctx.fillStyle = '#090614';
  const buildings = [
    [0, 68, 26],
    [28, 74, 22],
    [52, 62, 28],
    [156, 66, 30],
    [188, 72, 24],
    [214, 60, 28],
  ];
  for (const [bx, by, bw] of buildings) {
    ctx.fillRect(bx + ox, by, bw, H - by);
    if (mood === 'lucid') {
      ctx.fillStyle = '#fde047';
      ctx.fillRect(bx + ox + 6, by + 8, 3, 3);
      ctx.fillRect(bx + ox + 14, by + 16, 3, 3);
      ctx.fillStyle = '#090614';
    }
  }

  // Towering gothic Federal Hill abandoned church & belfry spire
  const cx = Math.round(118 + panX * 0.4);
  ctx.fillStyle = '#120a24';
  ctx.fillRect(cx - 22, 54, 44, 58);
  ctx.fillRect(cx - 10, 26, 20, 32);
  ctx.beginPath();
  ctx.moveTo(cx - 12, 26);
  ctx.lineTo(cx, 6);
  ctx.lineTo(cx + 12, 26);
  ctx.closePath();
  ctx.fill();

  // Pulsing crimson three-lobed flash inside the belfry window
  const pulse = 0.5 + Math.sin(t * 4) * 0.45;
  ctx.fillStyle =
    mood === 'lucid'
      ? '#fef08a'
      : `rgba(255, 46, 85, ${Math.max(0.25, pulse).toFixed(2)})`;
  ctx.fillRect(cx - 4, 34, 8, 12);
  ctx.fillStyle = '#fff1f2';
  ctx.fillRect(cx - 1, 38, 2, 4);
}

function drawKadathScene(ctx, t, mood, panX) {
  const ox = Math.round(panX * 0.5);

  // Rose-violet Dreamlands clouds
  ctx.fillStyle =
    mood === 'madness' ? 'rgba(244, 63, 94, 0.25)' : 'rgba(244, 114, 182, 0.22)';
  ctx.fillRect(10, 44, 84, 8);
  ctx.fillRect(130, 34, 96, 8);

  // Star-sea water
  ctx.fillStyle = '#120e30';
  ctx.fillRect(0, 76, W, H - 76);
  for (let i = 0; i < 24; i += 1) {
    const sx = (i * 41 + Math.round(Math.sin(t + i) * 4)) % W;
    const sy = 80 + (i * 11) % 28;
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(sx, sy, 2, 1);
  }

  // Towering Onyx Castle of Unknown Kadath on distant mountain
  const kx = Math.round(146 + ox);
  ctx.fillStyle = '#0e081f';
  ctx.beginPath();
  ctx.moveTo(kx - 36, 78);
  ctx.lineTo(kx - 16, 44);
  ctx.lineTo(kx + 24, 44);
  ctx.lineTo(kx + 44, 78);
  ctx.closePath();
  ctx.fill();
  // Castle spires with gold trim
  ctx.fillRect(kx - 12, 22, 8, 24);
  ctx.fillRect(kx + 2, 16, 10, 30);
  ctx.fillRect(kx + 16, 26, 7, 20);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(kx - 10, 28, 3, 4);
  ctx.fillRect(kx + 5, 24, 4, 5);
  ctx.fillRect(kx + 18, 32, 3, 3);

  // Cozy lantern roofs of Ulthar on left shore
  const ux = Math.round(16 + panX);
  ctx.fillStyle = '#1e1b4b';
  ctx.fillRect(ux, 66, 24, 14);
  ctx.fillRect(ux + 28, 62, 22, 18);
  ctx.fillStyle = '#fde047';
  ctx.fillRect(ux + 6, 71, 4, 4);
  ctx.fillRect(ux + 34, 68, 4, 4);
  ctx.fillRect(ux + 42, 68, 4, 4);
}

/**
 * Pure-JS pixel-art landscape Canvas renderer depicting all 5 Lovecraft scenario locations
 * across 4 cinematic lighting moods (opening / lucid dawn / frayed twilight / madness eclipse).
 */
export default function SceneIllustrationCanvas({
  scenarioId = 'elder_spire',
  mood = 'opening',
  className = '',
}) {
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

    canvas.width = W;
    canvas.height = H;
    ctx.imageSmoothingEnabled = false;

    let rafId = 0;
    const start = performance.now();

    const renderFrame = (now) => {
      const elapsed = (now - start) / 1000;
      const panX = Math.sin(elapsed * 0.35) * 4;
      const sky =
        mood === 'opening'
          ? MOOD_SKIES.opening[scenarioId] || MOOD_SKIES.opening.elder_spire
          : MOOD_SKIES[mood] || MOOD_SKIES.lucid;

      drawSky(ctx, sky, elapsed, mood);

      if (scenarioId === 'mountains_of_madness') {
        drawMountainsScene(ctx, elapsed, mood, panX);
      } else if (scenarioId === 'dunwich_horror') {
        drawDunwichScene(ctx, elapsed, mood, panX);
      } else if (scenarioId === 'haunter_of_the_dark') {
        drawHaunterScene(ctx, elapsed, mood, panX);
      } else if (scenarioId === 'dream_quest_kadath') {
        drawKadathScene(ctx, elapsed, mood, panX);
      } else {
        drawElderSpireScene(ctx, elapsed, mood, panX);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [scenarioId, mood]);

  return (
    <canvas
      ref={canvasRef}
      className={`scene-illustration-canvas ${className}`}
      aria-hidden="true"
    />
  );
}
