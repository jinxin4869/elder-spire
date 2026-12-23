import { CLASSES } from '../data/classes.js';
import { t } from '../i18n/index.js';
import PixelSprite from './PixelSprite.jsx';

/**
 * Dramatic cut-in banner shown briefly when a class Ultimate card is unleashed.
 */
export default function UltimateCutIn({ cutIn, lang }) {
  if (!cutIn) return null;

  const cls = CLASSES[cutIn.classId] || CLASSES.warrior;
  const cardName = t(lang, `cards.${cutIn.cardId}.name`);

  return (
    <div
      className={`ultimate-cutin-overlay class-${cutIn.classId}`}
      role="status"
      aria-live="polite"
      style={{ '--cutin-accent': cls.accent }}
    >
      <div className="ultimate-cutin-rays" aria-hidden="true" />
      <div className="ultimate-cutin-band">
        <div className="ultimate-cutin-sprite">
          <PixelSprite
            name={cutIn.sprite}
            size={104}
            anim="attack"
            colorTheme={cutIn.colorTheme}
          />
        </div>
        <div className="ultimate-cutin-text">
          <span className="ultimate-cutin-kicker">AWAKENING BURST</span>
          <strong className="ultimate-cutin-title">{cardName}</strong>
          <span className="ultimate-cutin-caster">
            {cutIn.playerName || t(lang, 'title.defaultName')}
          </span>
        </div>
      </div>
    </div>
  );
}
