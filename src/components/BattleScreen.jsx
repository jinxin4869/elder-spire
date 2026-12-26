import { useEffect, useState } from 'react';
import { resolveCard } from '../data/cards.js';
import { AWAKENING_MAX, calculateAttackDamage } from '../engine/combat.js';
import { isStageOpeningFloor } from '../engine/ending.js';
import { t } from '../i18n/index.js';
import BattleVfx from './BattleVfx.jsx';
import CardView from './CardView.jsx';
import PileModal from './PileModal.jsx';
import PixelIcon from './PixelIcon.jsx';
import PixelSprite from './PixelSprite.jsx';

function EnemyIntent({ lang, enemy }) {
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
      {block > 0 && (
        <span className="block-badge icon-label">
          <PixelIcon name="shield" size={13} />
          <span>{block}</span>
        </span>
      )}
    </div>
  );
}

function StatusRow({ entity, lang }) {
  const items = [];
  if (entity.strength > 0) {
    items.push(
      <span key="str" className="status-tag status-str icon-label">
        <PixelIcon name="flame" size={12} />
        <span>
          {t(lang, 'battle.strength')} +{entity.strength}
        </span>
      </span>
    );
  }
  if (entity.weak > 0) {
    items.push(
      <span key="weak" className="status-tag status-weak icon-label">
        <PixelIcon name="eye" size={12} />
        <span>
          {t(lang, 'battle.weak')} {entity.weak}
        </span>
      </span>
    );
  }
  if (entity.poison > 0) {
    items.push(
      <span key="poison" className="status-tag status-poison icon-label">
        <PixelIcon name="skull" size={12} />
        <span>
          {t(lang, 'battle.poison')} {entity.poison}
        </span>
      </span>
    );
  }
  if (entity.retainBlockHalf) {
    items.push(
      <span key="retain" className="status-tag status-retain icon-label">
        <PixelIcon name="shield" size={12} />
        <span>{t(lang, 'battle.retainBlock')}</span>
      </span>
    );
  }
  if (!items.length) return null;
  return <div className="status-row">{items}</div>;
}

export default function BattleScreen({
  lang,
  floor = 1,
  stage,
  battle,
  animState,
  ultimateNotice,
  tutorialLocked = false,
  onPlayCard,
  onEndTurn,
}) {
  const { player, enemy, hand, drawPile, discardPile, exhaustPile = [], turn } = battle;
  const [activePile, setActivePile] = useState(null);
  const [dismissedChapter, setDismissedChapter] = useState(null);
  const showChapterNote =
    isStageOpeningFloor(floor) && turn === 1 && dismissedChapter !== stage.key;
  const awakeningPct = Math.min(100, Math.round((player.awakening / AWAKENING_MAX) * 100));
  const hasUltimateInHand = hand.some((c) => resolveCard(c).type === 'ultimate');

  // Keyboard shortcuts for desktop: 1-6 to play hand card, E to end turn
  useEffect(() => {
    if (activePile || tutorialLocked) return undefined;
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
  }, [activePile, tutorialLocked, hand, player.energy, onPlayCard, onEndTurn]);

  return (
    <main className="screen battle-screen">
      <div className="stage-banner">
        <span className="stage-name">{t(lang, `stages.${stage.key}.name`)}</span>
        <span className="turn-badge">{t(lang, 'battle.turn', { turn })}</span>
      </div>

      {showChapterNote && (
        <aside className="chapter-journal-strip" aria-label="Chapter Chronicle">
          <span className="chapter-journal-tag icon-label">
            <PixelIcon name="scroll" size={13} />
            <strong>{t(lang, `story.chapters.${stage.key}.chapter`)}</strong>
          </span>
          <span className="chapter-journal-text">
            {t(lang, `story.chapters.${stage.key}.note`)}
          </span>
          <button
            type="button"
            className="chapter-dismiss-btn"
            aria-label={t(lang, 'story.dismissNote')}
            onClick={() => {
              if (!tutorialLocked) setDismissedChapter(stage.key);
            }}
          >
            ×
          </button>
        </aside>
      )}

      {ultimateNotice && (
        <div className="ultimate-banner icon-label" role="status">
          <PixelIcon name="sparkle" size={15} />
          <span>
            {t(lang, 'battle.ultimateBanner', { card: t(lang, `cards.${ultimateNotice}.name`) })}
          </span>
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
              size={104}
              anim={animState.playerAnim}
              colorTheme={player.colorTheme}
            />
            {animState.playerPopup && (
              <span className={`dmg-popup popup-${animState.playerPopup.tone}`}>
                {animState.playerPopup.icon && (
                  <PixelIcon name={animState.playerPopup.icon} size={14} />
                )}
                <span>{animState.playerPopup.text}</span>
              </span>
            )}
          </div>
          <HpBar hp={player.hp} maxHp={player.maxHp} block={player.block} color="player" />
          <StatusRow entity={player} lang={lang} />
        </div>

        {/* Enemy Fighter */}
        <div className="combatant combatant-enemy">
          <div className="enemy-intent-pill" data-tutorial-target="enemy-intent">
            <EnemyIntent lang={lang} enemy={enemy} />
          </div>
          <div className="combatant-name">
            {enemy.isBoss && <span className="boss-chip">{t(lang, 'battle.bossTag')}</span>}
            {t(lang, `enemies.${enemy.id}`)}
          </div>
          <div className={`sprite-stage ${enemy.isBoss ? 'is-boss-stage' : ''}`}>
            <PixelSprite
              name={enemy.sprite}
              size={enemy.isBoss ? 132 : 104}
              anim={animState.enemyAnim}
            />
            {animState.enemyPopup && (
              <span className={`dmg-popup popup-${animState.enemyPopup.tone}`}>
                {animState.enemyPopup.icon && (
                  <PixelIcon name={animState.enemyPopup.icon} size={14} />
                )}
                <span>{animState.enemyPopup.text}</span>
              </span>
            )}
          </div>
          <HpBar hp={enemy.hp} maxHp={enemy.maxHp} block={enemy.block} color="enemy" />
          <StatusRow entity={enemy} lang={lang} />
        </div>
      </section>

      {/* Unified Tactical HUD: Resources | Awakening Gauge | End Turn */}
      <section className="battle-hud" aria-label="Battle Controls">
        <div className="battle-hud-resources">
          <div className="energy-orb" data-tutorial-target="energy">
            <span className="energy-value">
              {player.energy}/{player.maxEnergy}
            </span>
            <span className="energy-label">{t(lang, 'battle.energy')}</span>
          </div>

          <div className="pile-badges" data-tutorial-target="piles">
            <button
              type="button"
              className="pile-chip pile-chip-btn"
              onClick={() => {
                if (!tutorialLocked) setActivePile('draw');
              }}
            >
              {t(lang, 'battle.drawPile')}: <strong>{drawPile.length}</strong>
            </button>
            <button
              type="button"
              className="pile-chip pile-chip-btn"
              onClick={() => {
                if (!tutorialLocked) setActivePile('discard');
              }}
            >
              {t(lang, 'battle.discardPile')}: <strong>{discardPile.length}</strong>
            </button>
            {exhaustPile.length > 0 && (
              <button
                type="button"
                className="pile-chip pile-chip-btn pile-chip-exhaust"
                onClick={() => {
                  if (!tutorialLocked) setActivePile('exhaust');
                }}
              >
                {t(lang, 'battle.exhaustPile')}: <strong>{exhaustPile.length}</strong>
              </button>
            )}
          </div>
        </div>

        <div
          className={`awakening-bar-wrap ${hasUltimateInHand ? 'is-max' : ''}`}
          data-tutorial-target="awakening"
        >
          <div className="awakening-label">
            <span className="icon-label">
              <PixelIcon name="lightning" size={14} />
              <span>{t(lang, 'battle.awakening')}</span>
            </span>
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
        </div>

        <button
          type="button"
          data-tutorial-target="end-turn"
          className="pixel-btn btn-end-turn"
          onClick={() => {
            if (!tutorialLocked) onEndTurn();
          }}
        >
          {t(lang, 'battle.endTurn')}
        </button>
      </section>

      {/* Hand of Cards */}
      <section className="hand-area" aria-label="Hand" data-tutorial-target="hand">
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
              onClick={() => {
                if (!tutorialLocked) onPlayCard(cardInst.uid);
              }}
            />
          );
        })}
      </section>

      <p className="key-hint">{t(lang, 'battle.keyHint')}</p>

      {activePile && (
        <PileModal
          lang={lang}
          pileType={activePile}
          drawPile={drawPile}
          discardPile={discardPile}
          exhaustPile={exhaustPile}
          onSelectPile={setActivePile}
          onClose={() => setActivePile(null)}
        />
      )}
    </main>
  );
}
