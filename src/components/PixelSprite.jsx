import { SPRITES } from '../data/sprites.js';

/**
 * Renders a crisp 2D pixel-art sprite from a JS character matrix using SVG rects.
 */
export default function PixelSprite({
  name,
  size = 96,
  flip = false,
  anim = 'idle',
  className = '',
}) {
  const sprite = SPRITES[name];
  if (!sprite) return null;

  const rows = sprite.grid.length;
  const cols = sprite.grid[0].length;
  const rects = [];

  for (let y = 0; y < rows; y += 1) {
    const row = sprite.grid[y];
    for (let x = 0; x < cols; x += 1) {
      const ch = row[x];
      if (ch === '.' || !sprite.palette[ch]) continue;
      rects.push(
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={1}
          height={1}
          fill={sprite.palette[ch]}
        />
      );
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cols} ${rows}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`pixel-sprite anim-${anim} ${flip ? 'is-flipped' : ''} ${className}`}
    >
      {rects}
    </svg>
  );
}
