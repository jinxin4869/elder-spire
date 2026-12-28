import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { sfx } from '../audio/sfx.js';
import { resolveMotionScene } from '../data/motionScenes.js';
import SceneIllustrationCanvas from './SceneIllustrationCanvas.jsx';

const FX_W = 480;
const FX_H = 270;

function drawAtmosphereFx(ctx, fxKind, mood, elapsed) {
  ctx.clearRect(0, 0, FX_W, FX_H);

  // Slanted storm rain & occasional lightning veil
  if (fxKind === 'storm') {
    const flash = Math.sin(elapsed * 2.1) > 0.955;
    if (flash) {
      ctx.fillStyle = 'rgba(219, 234, 254, 0.24)';
      ctx.fillRect(0, 0, FX_W, FX_H);
    }
    ctx.strokeStyle = flash ? 'rgba(241, 245, 249, 0.72)' : 'rgba(186, 230, 253, 0.34)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let i = 0; i < 64; i += 1) {
      const rx = ((i * 59 + elapsed * 140) % (FX_W + 40)) - 20;
      const ry = ((i * 41 + elapsed * 320) % (FX_H + 30)) - 15;
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 7, ry + 18);
    }
    ctx.stroke();
    return;
  }

  // Rising teal/violet/gold arcane rune sparks
  if (fxKind === 'sparks') {
    const colors = ['#5eead4', '#c084fc', '#fde047', '#f472b6'];
    for (let i = 0; i < 34; i += 1) {
      const x = ((i * 47 + Math.sin(elapsed * 1.4 + i) * 18) % FX_W + FX_W) % FX_W;
      const y = FX_H - (((elapsed * (22 + (i % 5) * 6) + i * 33) % (FX_H + 20)) - 10);
      const alpha = 0.35 + Math.abs(Math.sin(elapsed * 2.6 + i)) * 0.55;
      ctx.fillStyle = colors[i % colors.length];
      ctx.globalAlpha = alpha;
      ctx.fillRect(Math.round(x), Math.round(y), 2 + (i % 2), 2 + (i % 2));
    }
    ctx.globalAlpha = 1;
    return;
  }

  // Warm rising hearth embers & lamp dust
  if (fxKind === 'embers') {
    for (let i = 0; i < 28; i += 1) {
      const x = ((i * 53 + Math.sin(elapsed * 1.2 + i) * 22) % FX_W + FX_W) % FX_W;
      const y = FX_H - (((elapsed * (16 + (i % 4) * 5) + i * 29) % (FX_H + 16)) - 8);
      ctx.fillStyle = i % 3 === 0 ? '#fde047' : '#fb923c';
      ctx.globalAlpha = 0.28 + Math.abs(Math.sin(elapsed * 3.1 + i)) * 0.6;
      ctx.fillRect(Math.round(x), Math.round(y), 2, 2);
    }
    ctx.globalAlpha = 1;
    return;
  }

  // Sweeping polar blizzard snowflakes
  if (fxKind === 'blizzard') {
    ctx.fillStyle = '#e0f2fe';
    for (let i = 0; i < 72; i += 1) {
      const sx = ((i * 37 + elapsed * (95 + (i % 4) * 28)) % (FX_W + 20)) - 10;
      const sy = ((i * 29 + elapsed * (45 + (i % 3) * 18)) % (FX_H + 20)) - 10;
      ctx.globalAlpha = 0.35 + (i % 3) * 0.2;
      const size = i % 4 === 0 ? 3 : 2;
      ctx.fillRect(Math.round(sx), Math.round(sy), size, size);
    }
    ctx.globalAlpha = 1;
    return;
  }

  // Drifting coastal fog & spray motes
  if (fxKind === 'fog') {
    for (let b = 0; b < 4; b += 1) {
      const mx = Math.sin(elapsed * (0.28 + b * 0.08) + b * 2) * 32;
      const my = FX_H * (0.58 + b * 0.1);
      const grad = ctx.createRadialGradient(
        FX_W * 0.5 + mx,
        my,
        10,
        FX_W * 0.5 + mx,
        my,
        FX_W * 0.62
      );
      grad.addColorStop(
        0,
        mood === 'madness'
          ? 'rgba(244, 63, 94, 0.14)'
          : mood === 'lucid'
            ? 'rgba(253, 224, 71, 0.12)'
            : 'rgba(94, 234, 212, 0.14)'
      );
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, my - 45, FX_W, 90);
    }
    return;
  }

  // Void crimson/violet drifting ash & dark flicker
  if (fxKind === 'void') {
    for (let i = 0; i < 36; i += 1) {
      const x = ((i * 43 + Math.cos(elapsed * 1.1 + i) * 16) % FX_W + FX_W) % FX_W;
      const y = FX_H - (((elapsed * (18 + (i % 4) * 5) + i * 31) % (FX_H + 16)) - 8);
      ctx.fillStyle = i % 3 === 0 ? '#f43f5e' : '#a855f7';
      ctx.globalAlpha = 0.3 + Math.abs(Math.sin(elapsed * 2.4 + i)) * 0.5;
      ctx.fillRect(Math.round(x), Math.round(y), 2, 2);
    }
    ctx.globalAlpha = 1;
    return;
  }

  // Twinkling starlight nebulae motes
  for (let i = 0; i < 42; i += 1) {
    const x = (i * 53 + Math.sin(elapsed * 0.7 + i) * 10 + FX_W) % FX_W;
    const y = (i * 31 + Math.cos(elapsed * 0.6 + i) * 8 + FX_H) % FX_H;
    const twinkle = Math.max(0, Math.sin(elapsed * 2.8 + i * 1.3));
    ctx.fillStyle = i % 3 === 0 ? '#fde047' : i % 2 === 0 ? '#7dd3fc' : '#f5d0fe';
    ctx.globalAlpha = twinkle * 0.8;
    ctx.fillRect(Math.round(x), Math.round(y), 2, 2);
  }
  ctx.globalAlpha = 1;
}

/**
 * Motion-comic visual stage combining high-detail 16:9 dark-fantasy pixel artwork,
 * GSAP Ken Burns camera choreography (zoom/pan/flash/shake), mood color grading,
 * and a transparent live HTML5 Canvas particle overlay.
 */
export default function MotionSceneStage({
  sceneKey = 'elder_spire',
  cutIndex = 0,
  mood = 'opening',
  playSfx = false,
  className = '',
}) {
  const scene = resolveMotionScene(sceneKey, cutIndex);
  const [imgFailed, setImgFailed] = useState(false);
  const stageRef = useRef(null);
  const imgRef = useRef(null);
  const flashRef = useRef(null);
  const fxCanvasRef = useRef(null);

  useEffect(() => {
    setImgFailed(false);
  }, [scene.image]);

  // GSAP Motion-Comic Camera Choreography + Cut Flash + Synced SFX
  useEffect(() => {
    if (playSfx) {
      if (scene.sfx === 'thunder') sfx.cinemaThunder?.();
      else if (scene.sfx === 'skill') sfx.skill?.();
    }

    if (!stageRef.current || !imgRef.current) return undefined;
    const cam = scene.camera;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        {
          scale: cam.from.scale,
          xPercent: cam.from.xPercent,
          yPercent: cam.from.yPercent,
          opacity: 0.72,
        },
        {
          scale: cam.to.scale,
          xPercent: cam.to.xPercent,
          yPercent: cam.to.yPercent,
          opacity: 1,
          duration: cam.duration,
          ease: 'sine.inOut',
        }
      );

      if (cam.flash && flashRef.current) {
        gsap.fromTo(
          flashRef.current,
          { opacity: 0.72 },
          { opacity: 0, duration: 0.55, ease: 'power2.out' }
        );
      }

      if (cam.shake) {
        gsap.fromTo(
          stageRef.current,
          { x: -4, y: 2 },
          { x: 0, y: 0, duration: 0.36, ease: 'elastic.out(1.2, 0.35)' }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [scene.id, scene.sfx, scene.camera, cutIndex, mood, playSfx]);

  // Live Transparent HTML5 Canvas Particle Overlay
  useEffect(() => {
    const canvas = fxCanvasRef.current;
    if (!canvas) return undefined;

    let ctx;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return undefined;

    canvas.width = FX_W;
    canvas.height = FX_H;

    let rafId = 0;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = (now - start) / 1000;
      drawAtmosphereFx(ctx, scene.fx, mood, elapsed);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [scene.fx, mood]);

  return (
    <div
      ref={stageRef}
      className={`motion-scene-stage mood-${mood} ${className}`}
      data-scene-key={scene.id}
      data-cut-index={cutIndex}
    >
      {!imgFailed ? (
        <img
          ref={imgRef}
          src={scene.image}
          alt=""
          aria-hidden="true"
          className="motion-scene-image"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <SceneIllustrationCanvas
          scenarioId={scene.fallbackScenarioId}
          mood={mood}
          className="motion-scene-fallback"
        />
      )}
      <canvas ref={fxCanvasRef} className="motion-fx-canvas" aria-hidden="true" />
      <div className={`motion-mood-veil mood-${mood}`} aria-hidden="true" />
      <div ref={flashRef} className="motion-flash-layer" aria-hidden="true" />
    </div>
  );
}
