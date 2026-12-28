import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../src/App.jsx';
import GuideModal from '../src/components/GuideModal.jsx';
import TutorialOverlay from '../src/components/TutorialOverlay.jsx';
import {
  isTutorialCompleted,
  markTutorialCompleted,
  resetTutorialCompleted,
  TUTORIAL_STEP_DEFS,
} from '../src/engine/tutorial.js';
import { t } from '../src/i18n/index.js';

describe('Tutorial onboarding & permanent GuideModal', () => {
  it('persists tutorial completion state cleanly in localStorage', () => {
    resetTutorialCompleted();
    expect(isTutorialCompleted()).toBe(false);

    markTutorialCompleted();
    expect(isTutorialCompleted()).toBe(true);

    resetTutorialCompleted();
    expect(isTutorialCompleted()).toBe(false);
  });

  it('switches across all 4 tabs in GuideModal and supports JP/EN localization', () => {
    const onReplay = vi.fn();
    const onClose = vi.fn();

    const { rerender } = render(
      <GuideModal lang="ja" onReplayTutorial={onReplay} onClose={onClose} />
    );

    expect(screen.getByText('ELDER SPIRE 遊び方ガイド')).toBeInTheDocument();
    expect(screen.getByText('ターン制カード戦闘とデッキ構築')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /SAN・分岐/ }));
    expect(screen.getByText('SAN値（正気度）と15Fの3つの結末')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /操作・コツ/ }));
    expect(screen.getByText('ショートカット操作と探索のコツ')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /初回ガイドを次回1Fで再表示/ }));
    expect(onReplay).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(<GuideModal lang="en" onClose={vi.fn()} />);
    expect(screen.getByText('ELDER SPIRE How to Play')).toBeInTheDocument();
  });

  it('steps forward and backward through all 6 spotlight tutorial steps with JP/EN copy', () => {
    for (const step of TUTORIAL_STEP_DEFS) {
      for (const lang of ['ja', 'en']) {
        expect(t(lang, `tutorial.${step.id}.title`)).not.toBe(`tutorial.${step.id}.title`);
        expect(t(lang, `tutorial.${step.id}.body`)).not.toBe(`tutorial.${step.id}.body`);
        for (const badge of step.badges) {
          expect(t(lang, `tutorial.badges.${badge}`)).not.toBe(`tutorial.badges.${badge}`);
        }
      }
    }

    const onComplete = vi.fn();
    render(<TutorialOverlay lang="ja" onComplete={onComplete} />);

    expect(screen.getByText('GUIDE 1 / 6')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '戻る' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '次へ' }));
    expect(screen.getByText('GUIDE 2 / 6')).toBeInTheDocument();

    // Back button returns to step 1
    fireEvent.click(screen.getByRole('button', { name: '戻る' }));
    expect(screen.getByText('GUIDE 1 / 6')).toBeInTheDocument();

    // Advance all the way to step 6 and finish
    for (let i = 1; i < TUTORIAL_STEP_DEFS.length; i += 1) {
      fireEvent.click(screen.getByRole('button', { name: '次へ' }));
    }
    expect(screen.getByText('GUIDE 6 / 6')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '探索を開始！' }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('locks all battle & header interactions until finished or skipped, then unlocks cleanly', () => {
    resetTutorialCompleted();
    render(<App />);

    // Dismiss first-launch Grand Opening if shown
    const skipGrandBtn = screen.queryByRole('button', { name: 'スキップ' });
    if (skipGrandBtn) fireEvent.click(skipGrandBtn);

    // Start fresh 1F run and skip cinematic opening
    fireEvent.click(screen.getByRole('button', { name: '尖塔へ挑む' }));
    const skipOpBtn = screen.queryByRole('button', { name: 'スキップ' });
    if (skipOpBtn) fireEvent.click(skipOpBtn);

    // Spotlight tutorial dialog is active and blocking
    const dialog = screen.getByRole('dialog', { name: '初回バトルチュートリアル' });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('GUIDE 1 / 6')).toBeInTheDocument();

    // Clicking backdrop does NOT dismiss tutorial
    fireEvent.click(dialog);
    expect(screen.getByText('GUIDE 1 / 6')).toBeInTheDocument();

    // Trying to trigger End Turn, Deck, or [E] shortcut while locked has no effect
    const endTurnBtn = document.querySelector('[data-tutorial-target="end-turn"]');
    const deckBtn = document.querySelector('[data-tutorial-target="deck-btn"]');
    const firstCard = document.querySelector('[data-tutorial-target="hand"] button');

    fireEvent.click(firstCard);
    fireEvent.click(endTurnBtn);
    fireEvent.click(deckBtn);
    fireEvent.keyDown(window, { key: 'e' });

    expect(screen.getByText('TURN 1')).toBeInTheDocument();
    expect(screen.queryByText(/現在のデッキ/)).not.toBeInTheDocument();

    // Clicking Skip immediately unlocks normal play
    fireEvent.click(screen.getByRole('button', { name: 'スキップしてすぐ遊ぶ' }));
    expect(screen.queryByRole('dialog', { name: '初回バトルチュートリアル' })).not.toBeInTheDocument();
    expect(isTutorialCompleted()).toBe(true);

    // Now End Turn works normally (arms guard when energy remains, 2nd click advances turn)
    fireEvent.click(screen.getByRole('button', { name: /ターン終了/ }));
    const confirmBtn = screen.queryByRole('button', { name: /残エネあり/ });
    if (confirmBtn) fireEvent.click(confirmBtn);
    expect(screen.getByText('TURN 2')).toBeInTheDocument();
  });
});
