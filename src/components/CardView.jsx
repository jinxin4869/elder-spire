import { resolveCard } from '../data/cards.js';
import {
  buildCardDescParams,
  resolveCardArtIcon,
  tokenizeCardDescription,
} from '../engine/cardText.js';
import { previewCardDamage } from '../engine/combat.js';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';

export default function CardView({
  cardInstance,
  lang,
  disabled = false,
  shortcut = null,
  onClick,
  compact = false,
  battleContext = null,
}) {
  const card = resolveCard(cardInstance);
  const preview = battleContext
    ? previewCardDamage(cardInstance, battleContext.player, battleContext.enemy)
    : null;

  const displayDamage =
    preview?.hasDamage && !card.effects.damageFromBlock
      ? preview.previewDamage
      : card.effects.damage ?? 0;

  const name =
    t(lang, `cards.${card.id}.name`) +
    (card.upgraded ? '+' : '') +
    (card.fused ? ' ★' : '');
  const desc = t(lang, `cards.${card.id}.desc`, buildCardDescParams(card, displayDamage));

  const artIcon = resolveCardArtIcon(card);
  const descSegments = tokenizeCardDescription(desc);

  return (
    <button
      type="button"
      className={`card-tile type-${card.type} rarity-${card.rarity} ${
        card.upgraded ? 'is-upgraded' : ''
      } ${card.fused ? 'is-fused' : ''} ${compact ? 'is-compact' : ''}`}
      disabled={disabled}
      onClick={onClick}
    >
      <div className="card-top">
        <span
          className={`card-cost ${card.costReduced ? 'is-reduced' : ''}`}
          aria-label="Energy Cost"
        >
          {card.cost}
        </span>
        <span className="card-type-badge">{t(lang, `cardTypes.${card.type}`)}</span>
        {card.fused && <span className="card-fused-tag">★</span>}
        <span className={`card-rarity-pip pip-${card.rarity}`} aria-hidden="true" />
        {shortcut !== null && <span className="card-shortcut">[{shortcut}]</span>}
      </div>

      <div className="card-header-row">
        <span className="card-art-frame" aria-hidden="true">
          <PixelIcon name={artIcon} size={compact ? 16 : 18} />
        </span>
        <div className="card-name">{name}</div>
      </div>

      <p className="card-desc">
        {descSegments.map((seg, idx) =>
          seg.tone ? (
            <span key={idx} className={`kw kw-${seg.tone}`}>
              {seg.text}
            </span>
          ) : (
            seg.text
          )
        )}
      </p>

      {card.fused && card.fusionBonusKind === 'block' && (
        <div className="card-fusion-bonus icon-label">
          <PixelIcon name="shield" size={11} />
          <span>{t(lang, 'camp.fusionAltBonusTag')}</span>
        </div>
      )}

      {preview?.hasDamage && (
        <div className={`card-dmg-preview icon-label trend-${preview.trend}`}>
          <PixelIcon name="sword" size={12} />
          <span>
            {preview.hits > 1 ? `${preview.previewDamage}×${preview.hits}` : preview.previewDamage}
          </span>
        </div>
      )}
    </button>
  );
}
