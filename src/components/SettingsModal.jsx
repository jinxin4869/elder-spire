import { useEffect } from 'react';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';

/**
 * Centralized Settings modal for BGM/SE volume sliders, animation speed (Normal/Fast),
 * reduced-motion accessibility mode, and tutorial replay.
 */
export default function SettingsModal({
  lang,
  settings,
  bgmMuted,
  muted,
  onChangeSettings,
  onToggleBgm,
  onToggleMute,
  onReplayTutorial,
  onClose,
}) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="panel-box modal-box settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="icon-label">
            <PixelIcon name="star" size={18} />
            <span>{t(lang, 'settings.title')}</span>
          </h2>
          <button type="button" className="pixel-btn btn-sm" onClick={onClose}>
            {t(lang, 'deckModal.close')}
          </button>
        </div>

        <div className="settings-list">
          {/* BGM Volume */}
          <div className="settings-row">
            <div className="settings-row-head">
              <label htmlFor="settings-bgm-vol">
                <strong>{t(lang, 'settings.bgmVolume')}</strong>
              </label>
              <div className="settings-inline-controls">
                <span className="settings-val">{settings.bgmVolume}%</span>
                <button
                  type="button"
                  className={`pixel-btn btn-sm ${bgmMuted ? 'btn-ghost' : 'btn-primary'}`}
                  onClick={onToggleBgm}
                >
                  {bgmMuted ? t(lang, 'header.bgmOff') : t(lang, 'header.bgmOn')}
                </button>
              </div>
            </div>
            <input
              id="settings-bgm-vol"
              type="range"
              min={0}
              max={100}
              step={5}
              className="settings-slider"
              value={settings.bgmVolume}
              onChange={(e) => onChangeSettings({ bgmVolume: Number(e.target.value) })}
            />
          </div>

          {/* SE Volume */}
          <div className="settings-row">
            <div className="settings-row-head">
              <label htmlFor="settings-sfx-vol">
                <strong>{t(lang, 'settings.sfxVolume')}</strong>
              </label>
              <div className="settings-inline-controls">
                <span className="settings-val">{settings.sfxVolume}%</span>
                <button
                  type="button"
                  className={`pixel-btn btn-sm ${muted ? 'btn-ghost' : 'btn-primary'}`}
                  onClick={onToggleMute}
                >
                  {muted ? t(lang, 'header.muteOn') : t(lang, 'header.muteOff')}
                </button>
              </div>
            </div>
            <input
              id="settings-sfx-vol"
              type="range"
              min={0}
              max={100}
              step={5}
              className="settings-slider"
              value={settings.sfxVolume}
              onChange={(e) => onChangeSettings({ sfxVolume: Number(e.target.value) })}
            />
          </div>

          {/* Animation Speed */}
          <div className="settings-row">
            <div className="settings-row-head">
              <strong>{t(lang, 'settings.animSpeedTitle')}</strong>
              <div className="settings-inline-controls" role="radiogroup" aria-label={t(lang, 'settings.animSpeedTitle')}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={settings.animSpeed === 'normal'}
                  className={`pixel-btn btn-sm ${
                    settings.animSpeed === 'normal' ? 'btn-primary' : 'btn-ghost'
                  }`}
                  onClick={() => onChangeSettings({ animSpeed: 'normal' })}
                >
                  {t(lang, 'settings.speedNormal')}
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={settings.animSpeed === 'fast'}
                  className={`pixel-btn btn-sm ${
                    settings.animSpeed === 'fast' ? 'btn-primary' : 'btn-ghost'
                  }`}
                  onClick={() => onChangeSettings({ animSpeed: 'fast' })}
                >
                  {t(lang, 'settings.speedFast')}
                </button>
              </div>
            </div>
            <p className="settings-desc">{t(lang, 'settings.animSpeedDesc')}</p>
          </div>

          {/* Reduced Motion */}
          <div className="settings-row">
            <div className="settings-row-head">
              <strong>{t(lang, 'settings.reducedMotionTitle')}</strong>
              <button
                type="button"
                role="switch"
                aria-checked={settings.reducedMotion}
                className={`pixel-btn btn-sm ${
                  settings.reducedMotion ? 'btn-primary' : 'btn-ghost'
                }`}
                onClick={() => onChangeSettings({ reducedMotion: !settings.reducedMotion })}
              >
                {settings.reducedMotion ? 'ON' : 'OFF'}
              </button>
            </div>
            <p className="settings-desc">{t(lang, 'settings.reducedMotionDesc')}</p>
          </div>

          {/* Tutorial Replay */}
          {onReplayTutorial && (
            <div className="settings-row">
              <div className="settings-row-head">
                <strong>{t(lang, 'settings.tutorialTitle')}</strong>
                <button
                  type="button"
                  className="pixel-btn btn-sm btn-ghost"
                  onClick={() => {
                    onReplayTutorial();
                    onClose();
                  }}
                >
                  {t(lang, 'guide.replayTutorial')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
