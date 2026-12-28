/**
 * Card visual helpers: pixel-art icon resolver and JP/EN keyword highlighter.
 */

const KEYWORD_TONES = {
  // Japanese keywords
  ダメージ: 'damage',
  シールド: 'block',
  エナジー: 'energy',
  筋力: 'strength',
  弱体: 'weak',
  回復: 'heal',
  使い捨て: 'exhaust',
  毒: 'poison',
  SAN: 'sanity',
  覚醒: 'energy',
  // English keywords
  damage: 'damage',
  Block: 'block',
  Energy: 'energy',
  STR: 'strength',
  Weak: 'weak',
  Heal: 'heal',
  HP: 'heal',
  Exhaust: 'exhaust',
  Poison: 'poison',
  Awakening: 'energy',
};

const KEYWORD_REGEX =
  /(ダメージ|シールド|エナジー|筋力|弱体|回復|使い捨て|覚醒|毒|\b(?:damage|Block|Energy|STR|Weak|Heal|HP|Exhaust|Poison|SAN|Awakening)\b)/g;

/**
 * Selects an 8x8 pixel-art icon key that visually represents a card's primary role.
 */
export function resolveCardArtIcon(card) {
  if (!card) return 'book';
  const effects = card.effects || {};

  if (card.type === 'ultimate') return 'sparkle';
  if (effects.sanCost) return effects.damage ? 'blood' : 'eye';
  if (effects.heal) return 'potion';
  if (effects.poisonMultiplier || (effects.poison && !effects.damage)) return 'skull';
  if (effects.poison && effects.damage) return 'flame';
  if (effects.strength) return 'flame';
  if (effects.weak && card.type !== 'defense') return 'eye';
  if (effects.energy) return 'lightning';
  if (card.type === 'defense' || effects.damageFromBlock) return 'shield';
  if (card.type === 'attack') return 'sword';
  return 'book';
}

/**
 * Builds the complete i18n interpolation parameter object for a resolved card description,
 * ensuring every effect field (including sanRestore, poisonMultiplier, etc.) is populated.
 */
export function buildCardDescParams(card, displayDamage = null) {
  const effects = card?.effects || {};
  return {
    ...effects,
    damage: displayDamage ?? effects.damage ?? 0,
    hits: effects.hits ?? 1,
    block: effects.block ?? 0,
    draw: effects.draw ?? 0,
    energy: effects.energy ?? 0,
    strength: effects.strength ?? 0,
    weak: effects.weak ?? 0,
    poison: effects.poison ?? 0,
    multiplier: effects.poisonMultiplier ?? 1,
    heal: effects.heal ?? 0,
    sanCost: effects.sanCost ?? 0,
    sanRestore: effects.sanRestore ?? 0,
    awakening: effects.awakening ?? 0,
  };
}

/**
 * Splits a localized card description into plain text and highlighted keyword tokens.
 * Returns an array of `{ text, tone }` objects where `tone` is null for plain text.
 */
export function tokenizeCardDescription(text) {
  if (!text) return [];

  const segments = [];
  let lastIndex = 0;

  for (const match of text.matchAll(KEYWORD_REGEX)) {
    const token = match[0];
    const start = match.index;

    if (start > lastIndex) {
      segments.push({ text: text.slice(lastIndex, start), tone: null });
    }

    segments.push({
      text: token,
      tone: KEYWORD_TONES[token] || null,
    });

    lastIndex = start + token.length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), tone: null });
  }

  return segments;
}
