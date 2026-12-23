import { useEffect } from 'react';
import { resolveCard } from '../data/cards.js';
import { AWAKENING_MAX, calculateAttackDamage } from '../engine/combat.js';
import { t } from '../i18n/index.js';
import BattleVfx from './BattleVfx.jsx';
import CardView from './CardView.jsx';
import PixelSprite from './PixelSprite.jsx';

function formatIntent(lang, enemy) {
  const { intent } = enemy;
  if (!intent) return '';

  const dmg = intent.damage ? calculateAttackDamage(intent.damage, enemy, {}) : 0;

  if (intent.kind === 'attack' && intent.hits > 1) {
    return `⚔️ ${t(lang, 'battle.intentMultiAttack', { damage: dmg, hits: intent.hits })}`;
  }
  if (intent.kind === 'attack') {
    return `⚔️ ${t(lang, 'battle.intentAttack', { damage: dmg })}`;
  }
  if (intent.kind === 'defend') {
    return `🛡️ ${t(lang, 'battle.intentDefend', { block: intent.block })}`;
  }
  if (intent.kind === 'defend_attack') {
    return `⚔️${dmg} / 🛡️+${intent.block}`;
  }
  if (intent.kind === 'buff') {
    const parts = [];
    if (intent.strength) parts.push(`🔥+${intent.strength}`);
    if (intent.block) parts.push(`🛡️+${intent.block}`);
    return `${t(lang, 'battle.intentBuff')} (${parts.join(' ')})`;
  }
  if (intent.kind === 'debuff') {
    return `👁️ ${t(lang, 'battle.intentDebuff')}`;
  }
  if (intent.kind === 'drain') {
    return `🩸 ${t(lang, 'battle.intentDrain', { damage: dmg })}`;
  }
  if (intent.kind === 'attack_poison') {
    return `☠️ ${t(lang, 'battle.intentPoison', { damage: dmg })}`;
  }
  if (intent.kind === 'attack_debuff') {
    return `⚔️ ${t(lang, 'battle.intentAttack', { damage: dmg })} + 👁️`;
  }
  return '';
}

function HpBar({ hp, maxHp, block, color = 'player' }) {
  const pct = Math.max(0, Math.min(100, Math.round((hp / maxHp) * 100)));
  return (
    <div className="hp-wrap">
      <div className={`hp-bar hp-${color}`}>
        <div className="hp-fill" style={{ width: `${pct}%` }} />
        <span className="hp-text">
          {hp} / {maxHp}
        </span>
      </div>
      {block > 0 && <span className="block-badge">🛡️ {block}</span>}
    </div>
  );
}

function StatusRow({ entity, lang }) {
  const items = [];
  if (entity.strength > 0) {
    items.push(
      <span key="str" className="status-tag status-str">
        🔥 {t(lang, 'battle.strength')} +{entity.strength}
      </span>
    );
  }
  if (entity.weak > 0) {
    items.push(
      <span key="weak" className="status-tag status-weak">
        👁️ {t(lang, 'battle.weak')} {entity.weak}
      </span>
    );
  }
  if (entity.poison > 0) {
    items.push(
      <span key="poison" className="status-tag status-poison">
        ☠️ {t(lang, 'battle.poison')} {entity.poison}
      </span>
    );
  }
  if (!items.length) return null;
  return <div className="status-row">{items}</div>;
}

export default function BattleScreen({
  lang,
  stage,
  battle,
  animState,
  ultimateNotice,
  onPlayCard,
  onEndTurn,
}) {
  const { player, enemy, hand, drawPile, discardPile, turn } = battle;
  const awakeningPct = Math.min(100, Math.round((player.awakening / AWAKENING_MAX) * 100));
  const hasUltimateInHand = hand.some((c) => resolveCard(c).type === 'ultimate');

  // Keyboard shortcuts for desktop: 1-6 to play hand card, E to end turn
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'e' || e.key === 'E') {
        onEndTurn();
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= 6) {
        const targetCard = hand[num - 1];
        if (targetCard) {
          const resolved = resolveCard(targetCard);
          if (player.energy >= resolved.cost) {
            onPlayCard(targetCard.uid);
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hand, player.energy, onPlayCard, onEndTurn]);

  return (
    <main className="screen battle-screen">
      <div className="stage-banner">
        <span className="stage-name">{t(lang, `stages.${stage.key}.name`)}</span>
        <span className="turn-badge">{t(lang, 'battle.turn', { turn })}</span>
      </div>

      {ultimateNotice && (
        <div className="ultimate-banner" role="status">
          ✨ {t(lang, 'battle.ultimateBanner', { card: t(lang, `cards.${ultimateNotice}.name`) })}
        </div>
      )}

      <section
        className={`arena ${animState.shake ? 'arena-shake' : ''} ${
          animState.slowMo ? 'arena-slowmo' : ''
        }`}
      >
        <BattleVfx effects={animState.vfx} />
        {/* Player Fighter */}
        <div className="combatant combatant-player">
          <div className="combatant-name">
            {player.name || t(lang, 'title.defaultName')}
          </div>
          <div className="sprite-stage">
            <PixelSprite
              name={player.sprite}
              size={112}
              anim={animState.playerAnim}
              colorTheme={player.colorTheme}
            />
            {animState.playerPopup && (
              <span className={`dmg-popup popup-${animState.playerPopup.tone}`}>
                {animState.playerPopup.text}
              </span>
            )}
          </div>
          <HpBar hp={player.hp} maxHp={player.maxHp} block={player.block} color="player" />
          <StatusRow entity={player} lang={lang} />
        </div>

        {/* Enemy Fighter */}
        <div className="combatant combatant-enemy">
          <div className="enemy-intent-pill">{formatIntent(lang, enemy)}</div>
          <div className="combatant-name">
            {enemy.isBoss && <span className="boss-chip">{t(lang, 'battle.bossTag')}</span>}
            {t(lang, `enemies.${enemy.id}`)}
          </div>
          <div className={`sprite-stage ${enemy.isBoss ? 'is-boss-stage' : ''}`}>
            <PixelSprite
              name={enemy.sprite}
              size={enemy.isBoss ? 148 : 112}
              anim={animState.enemyAnim}
            />
            {animState.enemyPopup && (
              <span className={`dmg-popup popup-${animState.enemyPopup.tone}`}>
                {animState.enemyPopup.text}
              </span>
            )}
          </div>
          <HpBar hp={enemy.hp} maxHp={enemy.maxHp} block={enemy.block} color="enemy" />
          <StatusRow entity={enemy} lang={lang} />
        </div>
      </section>

      {/* Awakening / Ultimate Gauge */}
      <section className={`awakening-bar-wrap ${hasUltimateInHand ? 'is-max' : ''}`}>
        <div className="awakening-label">
          <span>⚡ {t(lang, 'battle.awakening')}</span>
          <span>
            {hasUltimateInHand
              ? t(lang, 'battle.awakeningReady')
              : `${player.awakening} / ${AWAKENING_MAX}`}
          </span>
        </div>
        <div className="awakening-track">
          <div
            className="awakening-fill"
            style={{ width: `${hasUltimateInHand ? 100 : awakeningPct}%` }}
          />
        </div>
      </section>

      {/* Controls & Piles */}
      <section className="battle-controls">
        <div className="energy-orb">
          <span className="energy-value">
            {player.energy}/{player.maxEnergy}
          </span>
          <span className="energy-label">{t(lang, 'battle.energy')}</span>
        </div>

        <div className="pile-badges">
          <span className="pile-chip">
            {t(lang, 'battle.drawPile')}: <strong>{drawPile.length}</strong>
          </span>
          <span className="pile-chip">
            {t(lang, 'battle.discardPile')}: <strong>{discardPile.length}</strong>
          </span>
        </div>

        <button type="button" className="pixel-btn btn-end-turn" onClick={onEndTurn}>
          {t(lang, 'battle.endTurn')}
        </button>
      </section>

      {/* Hand of Cards */}
      <section className="hand-area" aria-label="Hand">
        {hand.map((cardInst, idx) => {
          const resolved = resolveCard(cardInst);
          const playable = player.energy >= resolved.cost;
          return (
            <CardView
              key={cardInst.uid}
              cardInstance={cardInst}
              lang={lang}
              disabled={!playable}
              shortcut={idx < 6 ? idx + 1 : null}
              battleContext={{ player, enemy }}
              onClick={() => onPlayCard(cardInst.uid)}
            />
          );
        })}
      </section>

      <p className="key-hint">{t(lang, 'battle.keyHint')}</p>
    </main>
  );
}
