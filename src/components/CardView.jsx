import { resolveCard } from '../data/cards.js';
import { t } from '../i18n/index.js';

export default function CardView({
  cardInstance,
  lang,
  disabled = false,
  shortcut = null,
  onClick,
  compact = false,
}) {
  const card = resolveCard(cardInstance);
  const name = t(lang, `cards.${card.id}.name`) + (card.upgraded ? '+' : '');
  const desc = t(lang, `cards.${card.id}.desc`, {
    damage: card.effects.damage ?? 0,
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
    </button>
  );
}
