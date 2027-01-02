import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import BattleScreen from '../src/components/BattleScreen.jsx';
import HeaderBar from '../src/components/HeaderBar.jsx';
import { STAGES } from '../src/data/stages.js';
import { createCardInstance } from '../src/engine/deck.js';

afterEach(() => {
  cleanup();
});

const IDLE_ANIM = {
  playerAnim: 'idle',
  enemyAnim: 'idle',
  playerPopup: null,
  enemyPopup: null,
  vfx: [],
  shake: false,
  slowMo: false,
};

describe('Mobile UX & Tap-to-Toggle Tooltips (#117)', () => {
  it('configures viewport-fit=cover, touch-action: manipulation, and mobile layout rules', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
    expect(html).toContain('viewport-fit=cover');

    const baseCss = readFileSync(resolve(process.cwd(), 'src/styles/base.css'), 'utf8');
    expect(baseCss).toContain('touch-action: manipulation');
    expect(baseCss).toContain('100dvh');

    const appCss = readFileSync(resolve(process.cwd(), 'src/App.css'), 'utf8');
    expect(appCss).toContain("@import './styles/responsive.css';");

    const responsiveCss = readFileSync(resolve(process.cwd(), 'src/styles/responsive.css'), 'utf8');
    expect(responsiveCss).toContain('.abyss-depth-row');
    expect(responsiveCss).toContain('.cinema-overlay');
    expect(responsiveCss).toContain('repeat(3, minmax(0, 1fr))');
  });

  it('toggles relic tooltip on tap/click in HeaderBar and dismisses on outside pointerdown', () => {
    render(
      <HeaderBar
        lang="ja"
        onToggleLang={vi.fn()}
        muted={false}
        onToggleMute={vi.fn()}
        run={{
          floor: 4,
          screen: 'battle',
          deck: [createCardInstance('strike')],
          player: {
            name: 'アーサー',
            classId: 'warrior',
            hp: 45,
            maxHp: 56,
            sanity: 90,
            relics: ['elder_pendant'],
          },
          battle: {
            player: { hp: 45, sanity: 90 },
          },
        }}
      />
    );

    const relicChip = screen.getByLabelText('旧き印のペンダント');
    fireEvent.click(relicChip);
    expect(screen.getByRole('tooltip')).toHaveTextContent('毎戦闘の開始時にシールド +5');

    // Tapping outside dismisses tooltip cleanly
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('toggles Boss Dread & status tooltips on tap/click in BattleScreen', () => {
    render(
      <BattleScreen
        lang="ja"
        floor={5}
        stage={STAGES[0]}
        battle={{
          turn: 1,
          player: {
            name: 'アーサー',
            sprite: 'warrior',
            hp: 40,
            maxHp: 50,
            block: 0,
            energy: 3,
            maxEnergy: 3,
            awakening: 10,
            strength: 2,
            weak: 0,
            poison: 0,
            retainBlockHalf: false,
          },
          enemy: {
            id: 'dagon_acolyte',
            sprite: 'dagon_acolyte',
            isBoss: true,
            hp: 40,
            maxHp: 40,
            block: 0,
            strength: 0,
            weak: 0,
            poison: 0,
            intent: { kind: 'attack', damage: 8 },
          },
          hand: [createCardInstance('strike')],
          drawPile: [],
          discardPile: [],
          exhaustPile: [],
          events: [],
        }}
        animState={IDLE_ANIM}
        onPlayCard={vi.fn()}
        onEndTurn={vi.fn()}
      />
    );

    const dreadChip = screen.getByText('威圧 -40%');
    fireEvent.click(dreadChip);
    expect(screen.getByRole('tooltip')).toHaveTextContent('神話生物の威圧');

    // Second tap toggles it closed
    fireEvent.click(dreadChip);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});
