import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PixelIcon from '../src/components/PixelIcon.jsx';
import { STORY_EVENTS } from '../src/data/events.js';
import { PIXEL_ICON_IDS, PIXEL_ICONS } from '../src/data/icons.js';
import { RELICS } from '../src/data/relics.js';
import { TITLES } from '../src/data/titles.js';

describe('8x8 pixel SVG icons', () => {
  it('defines strictly 8x8 grids with valid palette keys for every icon', () => {
    expect(PIXEL_ICON_IDS.length).toBeGreaterThanOrEqual(20);

    for (const [name, icon] of Object.entries(PIXEL_ICONS)) {
      expect(icon.grid.length, `${name} height`).toBe(8);
      for (const row of icon.grid) {
        expect(row.length, `${name} width`).toBe(8);
        for (const ch of row) {
          if (ch !== '.') {
            expect(
              icon.palette[ch],
              `${name} missing palette color for '${ch}'`
            ).toBeDefined();
          }
        }
      }
    }
  });

  it('resolves all relic, story event, and title icon references in PIXEL_ICONS', () => {
    for (const relic of Object.values(RELICS)) {
      expect(PIXEL_ICONS[relic.icon], `relic ${relic.id} icon`).toBeDefined();
    }
    for (const ev of Object.values(STORY_EVENTS)) {
      expect(PIXEL_ICONS[ev.icon], `event ${ev.id} icon`).toBeDefined();
    }
    for (const title of TITLES) {
      expect(PIXEL_ICONS[title.icon], `title ${title.id} icon`).toBeDefined();
    }
  });

  it('renders crisp 8x8 SVG rects and returns null for unknown icon names', () => {
    const { container } = render(<PixelIcon name="sword" size={16} label="Attack" />);
    const svg = container.querySelector('svg[data-icon="sword"]');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('viewBox', '0 0 8 8');
    expect(svg).toHaveAttribute('role', 'img');
    expect(svg).toHaveAttribute('aria-label', 'Attack');
    expect(svg.querySelectorAll('rect').length).toBeGreaterThan(0);

    const { container: empty } = render(<PixelIcon name="nonexistent_icon" />);
    expect(empty.firstChild).toBeNull();
  });
});
