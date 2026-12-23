import { TITLES } from '../data/titles.js';
import { t } from '../i18n/index.js';

export default function TitlesModal({ lang, lifetimeStats, onEquip, onClose }) {
  const unlockedSet = new Set(lifetimeStats.unlockedTitles || []);
  const equipped = lifetimeStats.equippedTitle || null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="panel-box modal-box titles-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>
            🏅 {t(lang, 'titlesModal.title')} ({unlockedSet.size}/{TITLES.length})
          </h2>
          <button type="button" className="pixel-btn btn-sm" onClick={onClose}>
            {t(lang, 'deckModal.close')}
          </button>
        </div>

        <ul className="titles-list">
          {TITLES.map((item) => {
            const unlocked = unlockedSet.has(item.id);
            const isEquipped = equipped === item.id;
            return (
              <li
                key={item.id}
                className={`title-row ${unlocked ? 'is-unlocked' : 'is-locked'} ${
                  isEquipped ? 'is-equipped' : ''
                }`}
              >
                <span className="title-icon">{unlocked ? item.icon : '🔒'}</span>
                <div className="title-info">
                  <strong>{t(lang, `titles.${item.id}.name`)}</strong>
                  <span>{t(lang, `titles.${item.id}.desc`)}</span>
                </div>
                {unlocked && (
                  <button
                    type="button"
                    className={`pixel-btn btn-sm ${isEquipped ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => onEquip(isEquipped ? null : item.id)}
                  >
                    {isEquipped ? t(lang, 'titlesModal.equipped') : t(lang, 'titlesModal.equip')}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
