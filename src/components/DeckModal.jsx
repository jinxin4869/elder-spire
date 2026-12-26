import { MAX_DECK_SIZE } from '../engine/deck.js';
import { t } from '../i18n/index.js';
import CardView from './CardView.jsx';

export default function DeckModal({ lang, deck, onClose }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="panel-box modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{t(lang, 'deckModal.title', { count: deck.length, max: MAX_DECK_SIZE })}</h2>
          <button type="button" className="pixel-btn btn-sm" onClick={onClose}>
            {t(lang, 'deckModal.close')}
          </button>
        </div>
        <div className="deck-grid">
          {deck.map((cardInst) => (
            <CardView key={cardInst.uid} cardInstance={cardInst} lang={lang} compact />
          ))}
        </div>
      </div>
    </div>
  );
}
