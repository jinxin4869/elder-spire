import { PIXEL_ICONS } from '../data/icons.js';

/**
 * Renders an 8x8 pixel-art icon from PIXEL_ICONS using crisp inline SVG rects.
 */
export default function PixelIcon({ name, size = 14, label, className = '' }) {
  const icon = PIXEL_ICONS[name];
  if (!icon) return null;

  const { grid, palette } = icon;
  const rows = grid.length;
  const cols = grid[0].length;
  const rects = [];

  for (let y = 0; y < rows; y += 1) {
    const row = grid[y];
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

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cols} ${rows}`}
      shapeRendering="crispEdges"
      aria-hidden={label ? undefined : 'true'}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      data-icon={name}
      className={`pixel-icon ${className}`.trim()}
    >
      {rects}
    </svg>
  );
}
