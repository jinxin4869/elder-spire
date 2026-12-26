import { resolveCard } from '../data/cards.js';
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

  const name = t(lang, `cards.${card.id}.name`) + (card.upgraded ? '+' : '');
  const desc = t(lang, `cards.${card.id}.desc`, {
    damage: displayDamage,
    hits: card.effects.hits ?? 1,
    block: card.effects.block ?? 0,
    draw: card.effects.draw ?? 0,
    energy: card.effects.energy ?? 0,
    strength: card.effects.strength ?? 0,
    weak: card.effects.weak ?? 0,
    poison: card.effects.poison ?? 0,
    heal: card.effects.heal ?? 0,
  });

  return (
    <button
      type="button"
      className={`card-tile type-${card.type} ${card.upgraded ? 'is-upgraded' : ''} ${
        compact ? 'is-compact' : ''
      }`}
      disabled={disabled}
      onClick={onClick}
    >
      <div className="card-top">
        <span className="card-cost" aria-label="Energy Cost">
          {card.cost}
        </span>
        <span className="card-type-badge">{t(lang, `cardTypes.${card.type}`)}</span>
        {shortcut !== null && <span className="card-shortcut">[{shortcut}]</span>}
      </div>

      <div className="card-name">{name}</div>
      <p className="card-desc">{desc}</p>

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
