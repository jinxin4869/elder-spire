import { useState } from 'react';
import { exportLifetimeStatsCode } from '../../engine/stats.js';
import { t } from '../../i18n/index.js';
import PixelIcon from '../PixelIcon.jsx';

export default function ProfileBackupTab({
  lang,
  lifetimeStats,
  onUpdateProfileName,
  onImportStats,
  onReplayGrandIntro,
  onOpenAnalytics,
  onOpenCompendium,
  onOpenTitles,
}) {
  const [backupCode, setBackupCode] = useState('');
  const [backupStatus, setBackupStatus] = useState(null);

  const handleExportBackup = async () => {
    const code = exportLifetimeStatsCode(lifetimeStats);
    setBackupCode(code);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      }
      setBackupStatus({ kind: 'ok', key: 'mypage.backupExported' });
    } catch {
      setBackupStatus({ kind: 'ok', key: 'mypage.backupExported' });
    }
  };

  const handleImportBackup = () => {
    if (!onImportStats) return;
    const res = onImportStats(backupCode);
    if (res?.ok) {
      setBackupStatus({ kind: 'ok', key: 'mypage.backupImported' });
    } else {
      setBackupStatus({ kind: 'error', key: 'mypage.backupInvalid' });
    }
  };

  return (
    <section className="mypage-section mypage-profile-section">
      <div className="name-field">
        <label htmlFor="mypage-profile-name">{t(lang, 'mypage.defaultNameLabel')}</label>
        <input
          id="mypage-profile-name"
          type="text"
          maxLength={18}
          className="pixel-input"
          value={lifetimeStats.profileName || ''}
          placeholder={t(lang, 'title.namePlaceholder')}
          onChange={(e) => onUpdateProfileName(e.target.value)}
        />
      </div>

      <div className="mypage-depth-record icon-label">
        <PixelIcon name="skull" size={14} />
        <span>
          {t(lang, 'ascension.profileBest', {
            level: lifetimeStats.maxAbyssDepthCleared || 0,
          })}
        </span>
      </div>

      <div className="mypage-shortcuts">
        <button type="button" className="pixel-btn btn-sm icon-label" onClick={onOpenAnalytics}>
          <PixelIcon name="chart" size={14} />
          <span>{t(lang, 'analytics.openBtn')}</span>
        </button>
        <button type="button" className="pixel-btn btn-sm icon-label" onClick={onOpenCompendium}>
          <PixelIcon name="book" size={14} />
          <span>{t(lang, 'compendium.openBtn')}</span>
        </button>
        <button type="button" className="pixel-btn btn-sm icon-label" onClick={onOpenTitles}>
          <PixelIcon name="medal" size={14} />
          <span>{t(lang, 'titlesModal.openBtn')}</span>
        </button>
        {onReplayGrandIntro && (
          <button
            type="button"
            className="pixel-btn btn-sm btn-ghost icon-label"
            onClick={onReplayGrandIntro}
          >
            <PixelIcon name="scroll" size={14} />
            <span>{t(lang, 'grandIntro.replayBtn')}</span>
          </button>
        )}
      </div>

      <div className="mypage-backup-box">
        <h4 className="icon-label">
          <PixelIcon name="key" size={14} />
          <span>{t(lang, 'mypage.backupTitle')}</span>
        </h4>
        <p className="upgrade-count-meta">{t(lang, 'mypage.backupDesc')}</p>
        <textarea
          aria-label={t(lang, 'mypage.backupTitle')}
          className="pixel-input mypage-backup-input"
          rows={3}
          value={backupCode}
          placeholder={t(lang, 'mypage.backupPlaceholder')}
          onChange={(e) => {
            setBackupCode(e.target.value);
            setBackupStatus(null);
          }}
        />
        <div className="mypage-shortcuts">
          <button
            type="button"
            className="pixel-btn btn-sm btn-primary"
            onClick={handleExportBackup}
          >
            {t(lang, 'mypage.backupExportBtn')}
          </button>
          {onImportStats && (
            <button
              type="button"
              className="pixel-btn btn-sm btn-ghost"
              disabled={!backupCode.trim()}
              onClick={handleImportBackup}
            >
              {t(lang, 'mypage.backupImportBtn')}
            </button>
          )}
        </div>
        {backupStatus && (
          <p
            className={`mypage-backup-status ${
              backupStatus.kind === 'error' ? 'is-error' : 'is-ok'
            }`}
            role="status"
          >
            {t(lang, backupStatus.key)}
          </p>
        )}
      </div>
    </section>
  );
}
