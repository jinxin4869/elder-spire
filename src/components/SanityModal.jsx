import { isSanZeroDefeatDepth } from '../engine/ascension.js';
import { getSanityTier, MAX_SANITY } from '../engine/sanity.js';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';

const TIER_ROWS = [
  { id: 'lucid', range: '60 - 100', icon: 'sparkle', endingId: 'lucid_dawn' },
  { id: 'frayed', range: '30 - 59', icon: 'wave', endingId: 'frayed_whisper' },
  { id: 'madness', range: '0 - 29', icon: 'eye', endingId: 'madness_ascension' },
];

export default function SanityModal({ lang, sanity = MAX_SANITY, abyssDepth = 0, onClose }) {
  const currentTier = getSanityTier(sanity);
  const pct = Math.max(0, Math.min(100, Math.round((sanity / MAX_SANITY) * 100)));
  const sanZeroActive = isSanZeroDefeatDepth(abyssDepth);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="panel-box modal-box sanity-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="icon-label">
            <PixelIcon name="eye" size={18} />
            <span>{t(lang, 'sanityModal.title')}</span>
          </h2>
          <button type="button" className="pixel-btn btn-sm" onClick={onClose}>
            {t(lang, 'deckModal.close')}
          </button>
        </div>

        <div className={`sanity-meter-card san-${currentTier}`}>
          <div className="sanity-meter-top">
            <strong>
              SAN {sanity} / {MAX_SANITY} ({t(lang, `sanity.tier.${currentTier}`)})
            </strong>
            <span>{t(lang, 'sanityModal.currentRoute')}</span>
          </div>
          <div className="sanity-meter-track">
            <div className="sanity-meter-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className={`sanity-highdepth-banner ${sanZeroActive ? 'is-active' : ''}`}>
          <div className="sanity-highdepth-head">
            <span className="icon-label">
              <PixelIcon name="skull" size={14} />
              <strong>{t(lang, 'sanityModal.highDepthTitle')}</strong>
            </span>
            {sanZeroActive && (
              <span className="sanity-ending-tag">{t(lang, 'sanityModal.highDepthActiveBadge')}</span>
            )}
          </div>
          <p>{t(lang, 'sanityModal.highDepthBody')}</p>
        </div>

        <section className="sanity-section">
          <h3>{t(lang, 'sanityModal.tiersHeading')}</h3>
          <ul className="sanity-tier-list">
            {TIER_ROWS.map((row) => {
              const active = row.id === currentTier;
              return (
                <li
                  key={row.id}
                  className={`sanity-tier-row tier-${row.id} ${active ? 'is-active' : ''}`}
                >
                  <div className="sanity-tier-head">
                    <span className="icon-label">
                      <PixelIcon name={row.icon} size={14} />
                      <strong>
                        {t(lang, `sanity.tier.${row.id}`)} (SAN {row.range})
                      </strong>
                    </span>
                    <span className="sanity-ending-tag">
                      {t(lang, `endings.${row.endingId}.badge`)}
                    </span>
                  </div>
                  <p className="sanity-tier-desc">{t(lang, `sanity.tooltip.${row.id}`)}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="sanity-section sanity-howto-grid">
          <div className="sanity-howto-card is-decrease">
            <h4>{t(lang, 'sanityModal.howToLowerTitle')}</h4>
            <p>{t(lang, 'sanityModal.howToLowerBody')}</p>
          </div>
          <div className="sanity-howto-card is-restore">
            <h4>{t(lang, 'sanityModal.howToRestoreTitle')}</h4>
            <p>{t(lang, 'sanityModal.howToRestoreBody')}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
