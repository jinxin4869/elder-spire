import { TITLES } from '../data/titles.js';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';

export default function TitlesModal({ lang, lifetimeStats, onEquip, onClose }) {
  const unlockedSet = new Set(lifetimeStats.unlockedTitles || []);
  const equipped = lifetimeStats.equippedTitle || null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="panel-box modal-box titles-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="icon-label">
            <PixelIcon name="medal" size={18} />
            <span>
              {t(lang, 'titlesModal.title')} ({unlockedSet.size}/{TITLES.length})
            </span>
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
                <span className="title-icon">
                  <PixelIcon name={unlocked ? item.icon : 'lock'} size={20} />
                </span>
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
