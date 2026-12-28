import fs from 'node:fs';
import path from 'node:path';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ResultScreen from '../src/components/ResultScreen.jsx';
import { createRun } from '../src/engine/run.js';
import { formatRunShareText } from '../src/engine/score.js';

describe('OGP metadata, pixel favicon, and ResultScreen share copy (#135)', () => {
  it('provides OGP image, pixel SVG favicon, and social meta tags in index.html', () => {
    const root = process.cwd();
    expect(fs.existsSync(path.join(root, 'public/og-image.jpg'))).toBe(true);
    expect(fs.existsSync(path.join(root, 'public/favicon.svg'))).toBe(true);

    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    expect(html).toContain('rel="icon"');
    expect(html).toContain('property="og:image"');
    expect(html).toContain('name="twitter:card"');
  });

  it('formats JP and EN shareable expedition summaries and copies via ResultScreen button', async () => {
    const jaText = formatRunShareText({
      lang: 'ja',
      victory: true,
      scenarioTitle: 'インスマスと深淵の尖塔',
      className: '私立探偵',
      abyssDepth: 5,
      floorReached: 15,
      finalSanity: 84,
      score: 2650,
      endingBadge: 'END A',
      endingTitle: '夜明けの水平線',
    });
    expect(jaText).toContain('ELDER SPIRE 制覇');
    expect(jaText).toContain('深淵Lv5');
    expect(jaText).toContain('私立探偵');
    expect(jaText).toContain('#ElderSpire');

    const enText = formatRunShareText({
      lang: 'en',
      victory: false,
      defeatReason: 'madness',
      scenarioTitle: 'The Dunwich Horror',
      className: 'Heretic Priest',
      abyssDepth: 3,
      floorReached: 9,
      finalSanity: 0,
      score: 1200,
    });
    expect(enText).toContain('Lost to Madness on 9F');
    expect(enText).toContain('Depth Lv3');

    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const victoryRun = {
      ...createRun({ playerName: 'Sharer', classId: 'detective', seed: 135, abyssDepth: 5 }),
      screen: 'result',
      outcome: 'victory',
      floor: 15,
      battle: null,
    };

    render(
      <ResultScreen
        lang="ja"
        run={victoryRun}
        onRetry={vi.fn()}
        onBackToTitle={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: '戦績をコピー' }));
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1);
    });
    expect(writeText.mock.calls[0][0]).toContain('#ElderSpire');
    expect(screen.getByText('戦績をコピーしました！')).toBeInTheDocument();
  });
});
