import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../src/App.jsx';

describe('App UI integration', () => {
  it('starts a run with chosen name/class, plays a card, ends turn, and toggles language', () => {
    render(<App />);

    // Title screen renders in Japanese by default
    expect(screen.getByRole('heading', { name: 'ELDER SPIRE' })).toBeInTheDocument();

    // Enter custom investigator name, select Occultist, and choose Blood Moon palette
    const nameInput = screen.getByLabelText('探索者の名前');
    fireEvent.change(nameInput, { target: { value: 'カーター' } });
    fireEvent.click(screen.getByRole('button', { name: /魔導士/ }));
    fireEvent.click(screen.getByRole('radio', { name: /紅蓮クリムゾン/ }));

    // Launch tower run
    fireEvent.click(screen.getByRole('button', { name: '尖塔へ挑む' }));

    // Battle screen appears with player name, Turn 1, and hand cards
    expect(screen.getByText('TURN 1')).toBeInTheDocument();
    expect(screen.getAllByText(/カーター/).length).toBeGreaterThanOrEqual(1);
    const handCards = screen.getByLabelText('Hand').querySelectorAll('button');
    expect(handCards.length).toBe(5);

    // Play first card from hand
    fireEvent.click(handCards[0]);
    expect(screen.getByLabelText('Hand').querySelectorAll('button').length).toBeLessThanOrEqual(6);

    // Open and close Deck Modal
    fireEvent.click(screen.getByRole('button', { name: /デッキ \(10\)/ }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '閉じる' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // End turn -> Turn 2
    fireEvent.click(screen.getByRole('button', { name: /ターン終了/ }));
    expect(screen.getByText('TURN 2')).toBeInTheDocument();

    // Switch language to English
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('button', { name: /End Turn/ })).toBeInTheDocument();
  });
});
