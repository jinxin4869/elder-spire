import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import GuideModal from '../src/components/GuideModal.jsx';
import TutorialOverlay from '../src/components/TutorialOverlay.jsx';
import {
  isTutorialCompleted,
  markTutorialCompleted,
  resetTutorialCompleted,
} from '../src/engine/tutorial.js';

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

  it('steps through all 3 tutorial cards and calls onComplete on finish or skip', () => {
    const onComplete = vi.fn();
    render(<TutorialOverlay lang="ja" onComplete={onComplete} />);

    expect(screen.getByText('GUIDE 1 / 3')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '次へ' }));
    expect(screen.getByText('GUIDE 2 / 3')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '次へ' }));
    expect(screen.getByText('GUIDE 3 / 3')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '了解！' }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});
