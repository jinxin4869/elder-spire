import { useState } from 'react';
import {
  buildCompendiumEntries,
  COMPENDIUM_FILTERS,
  getCompendiumProgress,
} from '../engine/compendium.js';
import { t } from '../i18n/index.js';
import CardView from './CardView.jsx';
import PixelIcon from './PixelIcon.jsx';

export default function CompendiumModal({ lang, lifetimeStats, onClose }) {
  const [filter, setFilter] = useState('all');
  const [showUpgraded, setShowUpgraded] = useState(false);

  const progress = getCompendiumProgress(lifetimeStats);
  const entries = buildCompendiumEntries(lifetimeStats, filter);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="panel-box modal-box compendium-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="icon-label">
            <PixelIcon name="book" size={18} />
            <span>
              {t(lang, 'compendium.title')} ({progress.discovered}/{progress.total} ·{' '}
              {progress.percent}%)
            </span>
          </h2>
          <button type="button" className="pixel-btn btn-sm" onClick={onClose}>
            {t(lang, 'deckModal.close')}
          </button>
        </div>

        <div className="compendium-toolbar">
          <div className="compendium-tabs" role="tablist">
            {COMPENDIUM_FILTERS.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                className={`pixel-btn btn-sm ${filter === key ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setFilter(key)}
              >
                {t(lang, `compendium.filter.${key}`)}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`pixel-btn btn-sm icon-label ${showUpgraded ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setShowUpgraded((v) => !v)}
          >
            {showUpgraded && <PixelIcon name="check" size={12} />}
            <span>{t(lang, 'compendium.upgradePreview')}</span>
          </button>
        </div>

        <div className="compendium-grid">
          {entries.map((entry) => (
            <div key={entry.card.id} className="compendium-cell">
              {entry.discovered ? (
                <>
                  <CardView
                    cardInstance={{
                      uid: `comp_${entry.card.id}`,
                      cardId: entry.card.id,
                      upgraded: showUpgraded && entry.hasUpgrade,
                    }}
                    lang={lang}
                    compact
                  />
                  <div className="compendium-meta">
                    <span>{t(lang, 'result.uses', { count: entry.plays })}</span>
                    <span>DMG {entry.damageDealt}</span>
                    <span>BLK {entry.blockGained}</span>
                  </div>
                </>
              ) : (
                <div className="card-tile is-compact is-undiscovered">
                  <div className="card-top">
                    <span className="card-cost">?</span>
                    <span className="card-type-badge">
                      {t(lang, `cardTypes.${entry.card.type}`)}
                    </span>
                  </div>
                  <div className="card-name">???</div>
                  <p className="card-desc">{t(lang, 'compendium.undiscovered')}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
