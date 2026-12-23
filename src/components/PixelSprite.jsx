import { useEffect, useState } from 'react';
import { resolveSpritePalette } from '../data/palettes.js';
import { getSpriteFrames, SPRITES } from '../data/sprites.js';

const FRAME_INTERVAL_MS = {
  idle: 440,
  attack: 160,
  defend: 260,
  hit: 220,
};

/**
 * Renders a crisp 2D pixel-art sprite from a JS character matrix using SVG rects.
 * Supports multi-frame motion animations (idle, attack, defend, hit).
 */
export default function PixelSprite({
  name,
  size = 96,
  flip = false,
  anim = 'idle',
  motion,
  colorTheme,
  className = '',
}) {
  const sprite = SPRITES[name];
  const resolvedMotion = motion || (anim === 'still' || anim === 'float' ? 'idle' : anim);
  const frames = getSpriteFrames(name, resolvedMotion);
  const [frameIndex, setFrameIndex] = useState(0);

  const shouldAnimateFrames = anim !== 'still' && frames.length > 1;
  const intervalMs = FRAME_INTERVAL_MS[resolvedMotion] || 400;

  useEffect(() => {
    setFrameIndex(0);
    if (!shouldAnimateFrames) return undefined;

    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [name, resolvedMotion, shouldAnimateFrames, frames.length, intervalMs]);

  if (!sprite || frames.length === 0) return null;

  const activeGrid = frames[frameIndex % frames.length];
  const palette = resolveSpritePalette(name, colorTheme);
  const rows = activeGrid.length;
  const cols = activeGrid[0].length;
  const rects = [];

  for (let y = 0; y < rows; y += 1) {
    const row = activeGrid[y];
    for (let x = 0; x < cols; x += 1) {
      const ch = row[x];
      if (ch === '.' || !palette[ch]) continue;
      rects.push(
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={1}
          height={1}
          fill={palette[ch]}
        />
      );
    }
  }

  const hasMultiFrameIdle = Boolean(sprite.motions?.idle?.length > 1);
  const cssAnimClass = anim === 'idle' && hasMultiFrameIdle ? 'anim-frame-idle' : `anim-${anim}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cols} ${rows}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`pixel-sprite ${cssAnimClass} ${flip ? 'is-flipped' : ''} ${className}`}
    >
      {rects}
    </svg>
  );
}
