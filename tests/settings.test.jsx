import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getBgmVolume, setBgmVolume } from '../src/audio/bgm.js';
import { getSfxVolume, setSfxVolume } from '../src/audio/sfx.js';
import SettingsModal from '../src/components/SettingsModal.jsx';
import {
  DEFAULT_SETTINGS,
  loadSettings,
  SETTINGS_STORAGE_KEY,
  updateSettings,
} from '../src/engine/settings.js';

describe('Settings modal, volume sliders, animation speed & reduced motion (#145)', () => {
  it('persists settings cleanly in localStorage and clamps BGM/SE volume percentages', () => {
    window.localStorage.clear();
    expect(loadSettings().bgmVolume).toBe(DEFAULT_SETTINGS.bgmVolume);

    const saved = updateSettings(DEFAULT_SETTINGS, {
      bgmVolume: 45,
      sfxVolume: 120,
      animSpeed: 'fast',
      reducedMotion: true,
    });
    expect(saved).toEqual({
      bgmVolume: 45,
      sfxVolume: 100,
      animSpeed: 'fast',
      reducedMotion: true,
    });
    expect(window.localStorage.getItem(SETTINGS_STORAGE_KEY)).toContain('"animSpeed":"fast"');
    expect(loadSettings()).toEqual(saved);

    expect(setBgmVolume(45)).toBe(45);
    expect(getBgmVolume()).toBe(45);
    expect(setSfxVolume(-10)).toBe(0);
    expect(getSfxVolume()).toBe(0);
    setBgmVolume(75);
    setSfxVolume(80);
  });

  it('renders SettingsModal controls and dispatches volume, speed, and reduced-motion changes', () => {
    const onChangeSettings = vi.fn();
    const onToggleBgm = vi.fn();
    const onToggleMute = vi.fn();
    const onClose = vi.fn();

    render(
      <SettingsModal
        lang="ja"
        settings={DEFAULT_SETTINGS}
        bgmMuted={false}
        muted={false}
        onChangeSettings={onChangeSettings}
        onToggleBgm={onToggleBgm}
        onToggleMute={onToggleMute}
        onReplayTutorial={vi.fn()}
        onClose={onClose}
      />
    );

    expect(screen.getByText('ゲーム設定（音量・演出）')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('BGM 音量'), { target: { value: '50' } });
    expect(onChangeSettings).toHaveBeenCalledWith({ bgmVolume: 50 });

    fireEvent.click(screen.getByRole('radio', { name: '高速（周回向け）' }));
    expect(onChangeSettings).toHaveBeenCalledWith({ animSpeed: 'fast' });

    fireEvent.click(screen.getByRole('switch'));
    expect(onChangeSettings).toHaveBeenCalledWith({ reducedMotion: true });

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
