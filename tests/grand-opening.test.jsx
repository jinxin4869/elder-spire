import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from '../src/App.jsx';
import {
  isGrandIntroCompleted,
  markGrandIntroCompleted,
  resetGrandIntroCompleted,
  shouldAutoShowGrandIntro,
} from '../src/engine/intro.js';
import { t } from '../src/i18n/index.js';

beforeEach(() => {
  window.localStorage.clear();
  resetGrandIntroCompleted();
});

afterEach(() => {
  cleanup();
});

describe('Game-wide Grand Opening & Miskatonic Ledger Name Signing (#106)', () => {
  it('provides complete JP and EN localization for all Grand Opening texts', () => {
    const keys = [
      'dialogLabel',
      'kicker',
      'title',
      'location',
      'p1',
      'p2',
      'ledgerHeading',
      'ledgerBody',
      'ledgerInputLabel',
      'ledgerPlaceholder',
      'ledgerNote',
      'signBtn',
      'replayBtn',
      'replayShortBtn',
    ];
    for (const lang of ['ja', 'en']) {
      for (const k of keys) {
        const full = `grandIntro.${k}`;
        expect(t(lang, full), `${lang}:${full}`).not.toBe(full);
      }
    }
  });

  it('auto-shows Grand Opening on first launch, signs name into Title Screen, and auto-skips on 2nd launch', () => {
    expect(shouldAutoShowGrandIntro()).toBe(true);
    const { unmount } = render(<App />);

    // Page 1 renders automatically on brand-new launch
    expect(
      screen.getByRole('dialog', { name: 'グランドオープニング：ミスカトニック書庫の招集状' })
    ).toBeInTheDocument();
    expect(screen.getByText(/アーカム · ミスカトニック大学 特別書庫/)).toBeInTheDocument();

    // Advance Page 1 -> Page 2 -> Page 3 (Ledger Signing)
    fireEvent.click(screen.getByRole('button', { name: '次へ' }));
    expect(screen.getByText(/暖炉の火と緑のランプ/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '次へ' }));
    expect(screen.getByText('ミスカトニック探索者名簿への署名')).toBeInTheDocument();

    const ledgerInput = screen.getByLabelText('探索者名簿への署名欄');
    fireEvent.change(ledgerInput, { target: { value: 'ハワード' } });
    fireEvent.click(screen.getByRole('button', { name: '名簿に署名して拠点へ' }));

    // Overlay closes, persisted as done, and Title Screen name input reflects signed name
    expect(
      screen.queryByRole('dialog', { name: 'グランドオープニング：ミスカトニック書庫の招集状' })
    ).not.toBeInTheDocument();
    expect(isGrandIntroCompleted()).toBe(true);
    expect(screen.getByLabelText('探索者の名前')).toHaveValue('ハワード');

    // Second launch automatically skips Grand Opening
    unmount();
    render(<App />);
    expect(
      screen.queryByRole('dialog', { name: 'グランドオープニング：ミスカトニック書庫の招集状' })
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText('探索者の名前')).toHaveValue('ハワード');
  });

  it('supports 1-click Skip and allows replaying Grand Opening from TitleScreen and MyPage', () => {
    markGrandIntroCompleted();
    render(<App />);

    // Not shown automatically since already completed
    expect(
      screen.queryByRole('dialog', { name: 'グランドオープニング：ミスカトニック書庫の招集状' })
    ).not.toBeInTheDocument();

    // Replay from Title Screen button
    fireEvent.click(screen.getByRole('button', { name: 'プロローグ' }));
    expect(
      screen.getByRole('dialog', { name: 'グランドオープニング：ミスカトニック書庫の招集状' })
    ).toBeInTheDocument();

    // Language toggle inside Grand Opening works seamlessly
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByText(/Arkham · Miskatonic Special Collection/)).toBeInTheDocument();

    // 1-click Skip closes overlay
    fireEvent.click(screen.getByRole('button', { name: 'Skip' }));
    expect(
      screen.queryByRole('dialog', { name: 'Grand Opening: Miskatonic Library Summons' })
    ).not.toBeInTheDocument();

    // Replay from MyPage Profile tab
    fireEvent.click(screen.getByRole('button', { name: /My Page/ }));
    fireEvent.click(screen.getByRole('tab', { name: /Profile & Archives/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Replay Grand Prologue' }));
    expect(
      screen.getByRole('dialog', { name: 'Grand Opening: Miskatonic Library Summons' })
    ).toBeInTheDocument();
  });

  it('skips auto-showing Grand Opening for returning players who already have runs or a saved run', () => {
    expect(shouldAutoShowGrandIntro({ savedRun: { floor: 3 } })).toBe(false);
    expect(shouldAutoShowGrandIntro({ lifetimeStats: { totalRuns: 1 } })).toBe(false);
    expect(shouldAutoShowGrandIntro({ lifetimeStats: { profileName: 'Carter' } })).toBe(false);
  });
});
