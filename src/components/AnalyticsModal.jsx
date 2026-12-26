import { CLASS_LIST } from '../data/classes.js';
import { getClassWinRate, getLifetimeDamageRanking } from '../engine/stats.js';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';
import PixelSprite from './PixelSprite.jsx';

export default function AnalyticsModal({ lang, lifetimeStats, onClose }) {
  const damageRanking = getLifetimeDamageRanking(lifetimeStats);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="panel-box modal-box analytics-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="icon-label">
            <PixelIcon name="chart" size={18} />
            <span>{t(lang, 'analytics.title')}</span>
          </h2>
          <button type="button" className="pixel-btn btn-sm" onClick={onClose}>
            {t(lang, 'deckModal.close')}
          </button>
        </div>

        {/* Class Performance */}
        <section className="analytics-section">
          <h3>{t(lang, 'analytics.classBreakdown')}</h3>
          <div className="analytics-class-grid">
            {CLASS_LIST.map((cls) => {
              const stat = lifetimeStats.classStats?.[cls.id] || {
                runs: 0,
                clears: 0,
                totalDamage: 0,
              };
              const winRate = getClassWinRate(stat);
              return (
                <div key={cls.id} className="analytics-class-card">
                  <div className="analytics-class-head">
                    <PixelSprite name={cls.sprite} size={40} anim="still" />
                    <strong>{t(lang, `classes.${cls.id}.name`)}</strong>
                  </div>
                  <div className="analytics-class-metrics">
                    <span>
                      {t(lang, 'title.runs')}: <strong>{stat.runs}</strong>
                    </span>
                    <span>
                      {t(lang, 'title.clears')}: <strong>{stat.clears}</strong> ({winRate}%)
                    </span>
                    <span>
                      {t(lang, 'result.totalDamage')}: <strong>{stat.totalDamage}</strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Lifetime Damage Sources */}
        <section className="analytics-section">
          <h3>{t(lang, 'analytics.damageRanking')}</h3>
          {damageRanking.length === 0 ? (
            <p className="empty-note">{t(lang, 'result.noDamageData')}</p>
          ) : (
            <ul className="damage-list">
              {damageRanking.slice(0, 8).map((row) => (
                <li key={row.cardId} className="damage-row">
                  <div className="damage-row-top">
                    <span>{t(lang, `cards.${row.cardId}.name`)}</span>
                    <span>
                      {t(lang, 'result.uses', { count: row.plays })} ·{' '}
                      <strong>{row.damageDealt}</strong> ({row.share}%)
                    </span>
                  </div>
                  <div className="damage-bar-track">
                    <div className="damage-bar-fill" style={{ width: `${row.share}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent Run History */}
        <section className="analytics-section">
          <h3>{t(lang, 'analytics.recentRuns')}</h3>
          {lifetimeStats.recentRuns.length === 0 ? (
            <p className="empty-note">{t(lang, 'analytics.noRuns')}</p>
          ) : (
            <ul className="history-list">
              {lifetimeStats.recentRuns.map((item, idx) => (
                <li
                  key={`${item.timestamp}-${idx}`}
                  className={`history-row ${item.victory ? 'is-win' : 'is-loss'}`}
                >
                  <span className="history-badge">
                    {item.victory ? t(lang, 'analytics.win') : t(lang, 'analytics.loss')}
                  </span>
                  <span className="history-main">
                    <strong>{item.playerName || t(lang, 'title.defaultName')}</strong> ·{' '}
                    {t(lang, `classes.${item.classId}.name`)} · {item.floorReached}F
                  </span>
                  <span className="history-meta">
                    DMG {item.totalDamageDealt}
                    {item.topCardId ? ` · MVP: ${t(lang, `cards.${item.topCardId}.name`)}` : ''}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
