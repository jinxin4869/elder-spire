import { useEffect } from 'react';
import { sortDrawPileForView } from '../engine/deck.js';
import { t } from '../i18n/index.js';
import CardView from './CardView.jsx';
import PixelIcon from './PixelIcon.jsx';

export default function PileModal({
  lang,
  pileType,
  drawPile = [],
  discardPile = [],
  exhaustPile = [],
  onSelectPile,
  onClose,
}) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const cardsToShow =
    pileType === 'draw'
      ? sortDrawPileForView(drawPile)
      : pileType === 'discard'
        ? discardPile
        : exhaustPile;

  const titleKey =
    pileType === 'draw'
      ? 'pileModal.titleDraw'
      : pileType === 'discard'
        ? 'pileModal.titleDiscard'
        : 'pileModal.titleExhaust';

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="panel-box modal-box pile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="icon-label">
            <PixelIcon name="book" size={18} />
            <span>{t(lang, titleKey, { count: cardsToShow.length })}</span>
          </h2>
          <button type="button" className="pixel-btn btn-sm" onClick={onClose}>
            {t(lang, 'deckModal.close')}
          </button>
        </div>

        <div className="pile-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={pileType === 'draw'}
            className={`pixel-btn btn-sm ${pileType === 'draw' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => onSelectPile('draw')}
          >
            {t(lang, 'pileModal.tabDraw', { count: drawPile.length })}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={pileType === 'discard'}
            className={`pixel-btn btn-sm ${pileType === 'discard' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => onSelectPile('discard')}
          >
            {t(lang, 'pileModal.tabDiscard', { count: discardPile.length })}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={pileType === 'exhaust'}
            className={`pixel-btn btn-sm ${pileType === 'exhaust' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => onSelectPile('exhaust')}
          >
            {t(lang, 'pileModal.tabExhaust', { count: exhaustPile.length })}
          </button>
        </div>

        {pileType === 'draw' && (
          <p className="pile-note">{t(lang, 'pileModal.drawOrderNote')}</p>
        )}
        {pileType === 'exhaust' && (
          <p className="pile-note">{t(lang, 'pileModal.exhaustNote')}</p>
        )}

        {cardsToShow.length === 0 ? (
          <p className="empty-note">{t(lang, 'pileModal.empty')}</p>
        ) : (
          <div className="deck-grid">
            {cardsToShow.map((cardInst) => (
              <CardView key={cardInst.uid} cardInstance={cardInst} lang={lang} compact />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
