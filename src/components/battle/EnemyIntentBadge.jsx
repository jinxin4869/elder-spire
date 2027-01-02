import { calculateAttackDamage } from '../../engine/combat.js';
import { t } from '../../i18n/index.js';
import PixelIcon from '../PixelIcon.jsx';

export default function EnemyIntentBadge({ lang, enemy }) {
  const { intent } = enemy;
  if (!intent) return null;

  const dmg = intent.damage ? calculateAttackDamage(intent.damage, enemy, {}) : 0;

  if (intent.kind === 'attack' && intent.hits > 1) {
    return (
      <span className="icon-label">
        <PixelIcon name="sword" size={14} />
        <span>{t(lang, 'battle.intentMultiAttack', { damage: dmg, hits: intent.hits })}</span>
      </span>
    );
  }
  if (intent.kind === 'attack') {
    return (
      <span className="icon-label">
        <PixelIcon name="sword" size={14} />
        <span>{t(lang, 'battle.intentAttack', { damage: dmg })}</span>
      </span>
    );
  }
  if (intent.kind === 'defend') {
    return (
      <span className="icon-label">
        <PixelIcon name="shield" size={14} />
        <span>{t(lang, 'battle.intentDefend', { block: intent.block })}</span>
      </span>
    );
  }
  if (intent.kind === 'defend_attack') {
    return (
      <span className="icon-label">
        <PixelIcon name="sword" size={14} />
        <span>{dmg}</span>
        <span>/</span>
        <PixelIcon name="shield" size={14} />
        <span>+{intent.block}</span>
      </span>
    );
  }
  if (intent.kind === 'buff') {
    return (
      <span className="icon-label">
        <span>{t(lang, 'battle.intentBuff')} (</span>
        {intent.strength ? (
          <span className="icon-label">
            <PixelIcon name="flame" size={13} />
            <span>+{intent.strength}</span>
          </span>
        ) : null}
        {intent.block ? (
          <span className="icon-label">
            <PixelIcon name="shield" size={13} />
            <span>+{intent.block}</span>
          </span>
        ) : null}
        <span>)</span>
      </span>
    );
  }
  if (intent.kind === 'debuff') {
    return (
      <span className="icon-label">
        <PixelIcon name="eye" size={14} />
        <span>{t(lang, 'battle.intentDebuff')}</span>
      </span>
    );
  }
  if (intent.kind === 'drain') {
    return (
      <span className="icon-label">
        <PixelIcon name="blood" size={14} />
        <span>{t(lang, 'battle.intentDrain', { damage: dmg })}</span>
      </span>
    );
  }
  if (intent.kind === 'attack_poison') {
    return (
      <span className="icon-label">
        <PixelIcon name="skull" size={14} />
        <span>{t(lang, 'battle.intentPoison', { damage: dmg })}</span>
      </span>
    );
  }
  if (intent.kind === 'attack_debuff') {
    return (
      <span className="icon-label">
        <PixelIcon name="sword" size={14} />
        <span>{t(lang, 'battle.intentAttack', { damage: dmg })} +</span>
        <PixelIcon name="eye" size={14} />
      </span>
    );
  }
  return null;
}
