import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../src/App.jsx';
import { saveActiveRun } from '../src/engine/persistence.js';
import { createRun } from '../src/engine/run.js';

describe('App UI integration', () => {
  it('starts a run with chosen name/class, plays a card, ends turn, and toggles language', () => {
    render(<App />);

    // Skip first-launch Grand Opening to reach Title Screen
    const skipGrandBtn = screen.queryByRole('button', { name: 'スキップ' });
    if (skipGrandBtn) fireEvent.click(skipGrandBtn);

    // Title screen renders in Japanese by default
    expect(screen.getByRole('heading', { name: 'ELDER SPIRE' })).toBeInTheDocument();

    // Enter custom investigator name, select Occultist, and choose Blood Moon palette
    const nameInput = screen.getByLabelText('探索者の名前');
    fireEvent.change(nameInput, { target: { value: 'カーター' } });
    fireEvent.click(screen.getByRole('button', { name: /魔導士/ }));
    fireEvent.click(screen.getByRole('radio', { name: /紅蓮クリムゾン/ }));

    // Launch tower run
    fireEvent.click(screen.getByRole('button', { name: '尖塔へ挑む' }));

    // Skip cinematic opening scene cleanly
    const skipOpBtn = screen.queryByRole('button', { name: 'スキップ' });
    if (skipOpBtn) fireEvent.click(skipOpBtn);

    // Dismiss first-run locked spotlight tutorial via Skip button
    expect(screen.getByRole('dialog', { name: '初回バトルチュートリアル' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'スキップしてすぐ遊ぶ' }));

    // Battle screen appears with player name, Turn 1, and hand cards
    expect(screen.getByText('TURN 1')).toBeInTheDocument();
    expect(screen.getAllByText(/カーター/).length).toBeGreaterThanOrEqual(1);
    const handCards = screen.getByLabelText('Hand').querySelectorAll('button');
    expect(handCards.length).toBe(5);

    // Play first card from hand
    fireEvent.click(handCards[0]);
    expect(screen.getByLabelText('Hand').querySelectorAll('button').length).toBeLessThanOrEqual(6);

    // Open and close Deck Modal
    fireEvent.click(screen.getByRole('button', { name: /デッキ \(10\/18\)/ }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '閉じる' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // End turn -> Turn 2 (confirm once when playable cards remain in hand)
    fireEvent.click(screen.getByRole('button', { name: /ターン終了/ }));
    const confirmBtn = screen.queryByRole('button', { name: /残エネあり/ });
    if (confirmBtn) fireEvent.click(confirmBtn);
    expect(screen.getByText('TURN 2')).toBeInTheDocument();

    // Switch language to English
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('button', { name: /End Turn/ })).toBeInTheDocument();
  });

  it('opens and closes Analytics, Compendium, and Titles modals from the title screen', () => {
    render(<App />);
    const skipGrandBtn = screen.queryByRole('button', { name: 'スキップ' });
    if (skipGrandBtn) fireEvent.click(skipGrandBtn);

    // Analytics modal
    fireEvent.click(screen.getByRole('button', { name: /戦績・分析/ }));
    expect(screen.getByText(/戦績 & ダメージソース分析/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '閉じる' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Compendium modal
    fireEvent.click(screen.getByRole('button', { name: /カード図鑑/ }));
    expect(screen.getByText(/ルーンカード図鑑/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '閉じる' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Titles modal
    fireEvent.click(screen.getByRole('button', { name: /称号/ }));
    expect(screen.getByText(/探索者の称号 & 実績/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '閉じる' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('resumes a saved camp run, enters the Stage 1 story event, and advances to floor 4 battle', () => {
    const base = createRun({ playerName: '再開者', classId: 'warden', seed: 2026 });
    saveActiveRun({
      ...base,
      floor: 3,
      screen: 'camp',
      battle: null,
    });

    render(<App />);

    expect(screen.getByText('中断中の探索データがあります')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '続きから再開' }));

    // Camp screen renders at 3F
    expect(screen.getByText('深淵の休息地 (3F)')).toBeInTheDocument();

    // Open Stage 1 Mythos story event from camp
    fireEvent.click(screen.getByRole('button', { name: /濡れた祭壇を調べる/ }));
    expect(screen.getByText('インスマスの濡れた祭壇')).toBeInTheDocument();

    // Resolve event choice -> advances to 4F combat
    fireEvent.click(screen.getByRole('button', { name: /静かに立ち去る/ }));
    expect(screen.getByText('TURN 1')).toBeInTheDocument();
    expect(screen.getByText('4F / 15F')).toBeInTheDocument();
  });

  it('discards a saved run and launches a fresh run cleanly', () => {
    const base = createRun({ playerName: '破棄テスト', classId: 'warrior', seed: 99 });
    saveActiveRun({ ...base, floor: 2 });

    render(<App />);
    expect(screen.getByText('中断中の探索データがあります')).toBeInTheDocument();

    // Discard saved run
    fireEvent.click(screen.getByRole('button', { name: '破棄' }));
    expect(screen.queryByText('中断中の探索データがあります')).not.toBeInTheDocument();

    // Start fresh run and skip opening + tutorial
    fireEvent.click(screen.getByRole('button', { name: '尖塔へ挑む' }));
    const skipOpBtn = screen.queryByRole('button', { name: 'スキップ' });
    if (skipOpBtn) fireEvent.click(skipOpBtn);
    const skipTutBtn = screen.queryByRole('button', { name: 'スキップしてすぐ遊ぶ' });
    if (skipTutBtn) fireEvent.click(skipTutBtn);
    expect(screen.getByText('TURN 1')).toBeInTheDocument();
    expect(screen.getByText('1F / 15F')).toBeInTheDocument();
  });
});
