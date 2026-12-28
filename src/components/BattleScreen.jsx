import { useCallback, useEffect, useState } from 'react';
import { sfx } from '../audio/sfx.js';
import { resolveCard } from '../data/cards.js';
import {
  calculateEnemyHpPreview,
  calculateIncomingDamageForecast,
  hasPlayableCardInHand,
  summarizeBattleEvents,
} from '../engine/battleUx.js';
import { AWAKENING_MAX, calculateAttackDamage } from '../engine/combat.js';
import { isStageOpeningFloor } from '../engine/ending.js';
import { t } from '../i18n/index.js';
import BattleVfx from './BattleVfx.jsx';
import CardView from './CardView.jsx';
import HoverTooltip from './HoverTooltip.jsx';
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

function HpBar({ hp, maxHp, block, color = 'player', preview = null, lang = 'ja' }) {
  const safeMax = Math.max(1, maxHp || 1);
  const pct = Math.max(0, Math.min(100, Math.round((hp / safeMax) * 100)));
  const hasHpLoss = Boolean(preview && preview.hpDamage > 0);
  const projectedPct = hasHpLoss
    ? Math.max(0, Math.min(pct, Math.round((preview.projectedHp / safeMax) * 100)))
    : pct;
  const lossPct = hasHpLoss ? Math.max(0, pct - projectedPct) : 0;
  const hasBlockPreview = Boolean(preview && preview.blocked > 0);

  return (
    <div className={`hp-wrap ${preview ? 'has-hp-preview' : ''}`}>
      <div className="hp-bar-column">
        {preview && (
          <span
            className={`hp-preview-chip ${
              preview.isLethal ? 'is-lethal' : preview.hpDamage === 0 ? 'is-blocked' : ''
            }`}
            data-testid="enemy-hp-preview-chip"
          >
            {preview.isLethal
              ? t(lang, 'battle.previewLethal', { damage: preview.hpDamage })
              : preview.hpDamage > 0
                ? t(lang, 'battle.previewDamage', { damage: preview.hpDamage })
                : t(lang, 'battle.previewBlocked', { damage: preview.blocked })}
          </span>
        )}
        <div className={`hp-bar hp-${color} ${preview?.isLethal ? 'is-lethal-preview' : ''}`}>
          <div className="hp-fill" style={{ width: `${projectedPct}%` }} />
          {lossPct > 0 && (
            <div
              className="hp-fill-preview"
              data-testid="enemy-hp-preview-bar"
              style={{ left: `${projectedPct}%`, width: `${lossPct}%` }}
            />
          )}
          <span className="hp-text">
            {hasHpLoss ? `${hp} → ${preview.projectedHp} / ${maxHp}` : `${hp} / ${maxHp}`}
          </span>
        </div>
      </div>
      {block > 0 && (
        <span className={`block-badge icon-label ${hasBlockPreview ? 'is-block-preview' : ''}`}>
          <PixelIcon name="shield" size={13} />
          <span>{hasBlockPreview ? `${block}→${preview.remainingBlock}` : block}</span>
        </span>
      )}
    </div>
  );
}

function StatusRow({ entity, lang, onShowTooltip, onToggleTooltip, onHideTooltip }) {
  const items = [];
  if (entity.strength > 0) {
    const payload = (el) => ({
      key: `str-${entity.id || 'player'}`,
      icon: 'flame',
      title: `${t(lang, 'battle.strength')} +${entity.strength}`,
      desc: t(lang, 'battle.statusDesc.strength', { value: entity.strength }),
      rect: el.getBoundingClientRect(),
    });
    items.push(
      <span
        key="str"
        className="status-tag status-str icon-label"
        tabIndex={0}
        data-tooltip-trigger="true"
        onClick={(e) => {
          e.stopPropagation();
          onToggleTooltip(payload(e.currentTarget));
        }}
        onMouseEnter={(e) => onShowTooltip(payload(e.currentTarget))}
        onMouseLeave={onHideTooltip}
        onFocus={(e) => onShowTooltip(payload(e.currentTarget))}
        onBlur={onHideTooltip}
      >
        <PixelIcon name="flame" size={12} />
        <span>
          {t(lang, 'battle.strength')} +{entity.strength}
        </span>
      </span>
    );
  }
  if (entity.weak > 0) {
    const payload = (el) => ({
      key: `weak-${entity.id || 'player'}`,
      icon: 'eye',
      title: `${t(lang, 'battle.weak')} ${entity.weak}`,
      desc: t(lang, 'battle.statusDesc.weak', { value: entity.weak }),
      rect: el.getBoundingClientRect(),
    });
    items.push(
      <span
        key="weak"
        className="status-tag status-weak icon-label"
        tabIndex={0}
        data-tooltip-trigger="true"
        onClick={(e) => {
          e.stopPropagation();
          onToggleTooltip(payload(e.currentTarget));
        }}
        onMouseEnter={(e) => onShowTooltip(payload(e.currentTarget))}
        onMouseLeave={onHideTooltip}
        onFocus={(e) => onShowTooltip(payload(e.currentTarget))}
        onBlur={onHideTooltip}
      >
        <PixelIcon name="eye" size={12} />
        <span>
          {t(lang, 'battle.weak')} {entity.weak}
        </span>
      </span>
    );
  }
  if (entity.poison > 0) {
    const payload = (el) => ({
      key: `poison-${entity.id || 'player'}`,
      icon: 'skull',
      title: `${t(lang, 'battle.poison')} ${entity.poison}`,
      desc: t(lang, 'battle.statusDesc.poison', { value: entity.poison }),
      rect: el.getBoundingClientRect(),
    });
    items.push(
      <span
        key="poison"
        className="status-tag status-poison icon-label"
        tabIndex={0}
        data-tooltip-trigger="true"
        onClick={(e) => {
          e.stopPropagation();
          onToggleTooltip(payload(e.currentTarget));
        }}
        onMouseEnter={(e) => onShowTooltip(payload(e.currentTarget))}
        onMouseLeave={onHideTooltip}
        onFocus={(e) => onShowTooltip(payload(e.currentTarget))}
        onBlur={onHideTooltip}
      >
        <PixelIcon name="skull" size={12} />
        <span>
          {t(lang, 'battle.poison')} {entity.poison}
        </span>
      </span>
    );
  }
  if (entity.retainBlockHalf) {
    const payload = (el) => ({
      key: `retain-${entity.id || 'player'}`,
      icon: 'shield',
      title: t(lang, 'battle.retainBlock'),
      desc: t(lang, 'battle.statusDesc.retainBlock'),
      rect: el.getBoundingClientRect(),
    });
    items.push(
      <span
        key="retain"
        className="status-tag status-retain icon-label"
        tabIndex={0}
        data-tooltip-trigger="true"
        onClick={(e) => {
          e.stopPropagation();
          onToggleTooltip(payload(e.currentTarget));
        }}
        onMouseEnter={(e) => onShowTooltip(payload(e.currentTarget))}
        onMouseLeave={onHideTooltip}
        onFocus={(e) => onShowTooltip(payload(e.currentTarget))}
        onBlur={onHideTooltip}
      >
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
  const [statusTooltip, setStatusTooltip] = useState(null);
  const toggleStatusTooltip = useCallback((nextPayload) => {
    setStatusTooltip((prev) => (prev?.key && prev.key === nextPayload.key ? null : nextPayload));
  }, []);
  const [endTurnArmed, setEndTurnArmed] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [battleLog, setBattleLog] = useState([]);
  const [hoveredCardUid, setHoveredCardUid] = useState(null);

  const showChapterNote =
    isStageOpeningFloor(floor) && turn === 1 && dismissedChapter !== stage.key;
  const awakeningPct = Math.min(100, Math.round((player.awakening / AWAKENING_MAX) * 100));
  const hasUltimateInHand = hand.some((c) => resolveCard(c).type === 'ultimate');
  const damageForecast = calculateIncomingDamageForecast(enemy, player);
  const hasPlayableCard = hasPlayableCardInHand(hand, player.energy);
  const hoveredCard =
    !tutorialLocked && hoveredCardUid
      ? hand.find((c) => c.uid === hoveredCardUid) || null
      : null;
  const hoveredPlayable = hoveredCard ? player.energy >= resolveCard(hoveredCard).cost : false;
  const enemyHpPreview =
    hoveredCard && hoveredPlayable
      ? calculateEnemyHpPreview(hoveredCard, player, enemy)
      : null;

  // Reset Battle Log when entering a new floor/enemy encounter
  useEffect(() => {
    setBattleLog([]);
    setEndTurnArmed(false);
    setHoveredCardUid(null);
  }, [floor, enemy.id]);

  // Append newly generated combat events into the collapsible battle log
  useEffect(() => {
    const summarized = summarizeBattleEvents(battle.events, turn);
    if (!summarized.length) return;
    setBattleLog((prev) => [...summarized, ...prev].slice(0, 12));
  }, [battle.events, turn]);

  // Reset End-Turn confirmation whenever player plays a card, turn changes, or no playable cards remain
  useEffect(() => {
    setEndTurnArmed(false);
    setHoveredCardUid(null);
  }, [turn, player.energy, hand.length]);

  const requestEndTurn = useCallback(() => {
    if (tutorialLocked) return;
    if (hasPlayableCard && !endTurnArmed) {
      sfx.click();
      setEndTurnArmed(true);
      return;
    }
    setEndTurnArmed(false);
    onEndTurn();
  }, [tutorialLocked, hasPlayableCard, endTurnArmed, onEndTurn]);

  // Keyboard shortcuts for desktop: 1-6 to play hand card, E to end turn
  useEffect(() => {
    if (activePile || tutorialLocked) return undefined;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'e' || e.key === 'E') {
        requestEndTurn();
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= 6) {
        const targetCard = hand[num - 1];
        if (targetCard) {
          const resolved = resolveCard(targetCard);
          if (player.energy >= resolved.cost) {
            setEndTurnArmed(false);
            onPlayCard(targetCard.uid);
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePile, tutorialLocked, hand, player.energy, onPlayCard, requestEndTurn]);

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
          <StatusRow
            entity={player}
            lang={lang}
            onShowTooltip={setStatusTooltip}
            onToggleTooltip={toggleStatusTooltip}
            onHideTooltip={() => setStatusTooltip(null)}
          />
        </div>

        {/* Enemy Fighter */}
        <div className="combatant combatant-enemy">
          <div className="enemy-intent-row">
            <div className="enemy-intent-pill" data-tutorial-target="enemy-intent">
              <EnemyIntent lang={lang} enemy={enemy} />
            </div>
            {damageForecast && (
              <span
                className={`forecast-pill icon-label ${
                  damageForecast.isFullyBlocked
                    ? 'is-safe'
                    : damageForecast.isLethal
                      ? 'is-lethal'
                      : 'is-danger'
                }`}
                aria-label={t(lang, 'battle.forecastLabel')}
              >
                <PixelIcon
                  name={
                    damageForecast.isFullyBlocked
                      ? 'shield'
                      : damageForecast.isLethal
                        ? 'skull'
                        : 'blood'
                  }
                  size={12}
                />
                <span>
                  {damageForecast.isFullyBlocked
                    ? t(lang, 'battle.forecastBlocked')
                    : damageForecast.isLethal
                      ? t(lang, 'battle.forecastLethal', { damage: damageForecast.unblocked })
                      : t(lang, 'battle.forecastPierce', { damage: damageForecast.unblocked })}
                </span>
              </span>
            )}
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
          <HpBar
            hp={enemy.hp}
            maxHp={enemy.maxHp}
            block={enemy.block}
            color="enemy"
            preview={enemyHpPreview}
            lang={lang}
          />
          <StatusRow
            entity={enemy}
            lang={lang}
            onShowTooltip={setStatusTooltip}
            onToggleTooltip={toggleStatusTooltip}
            onHideTooltip={() => setStatusTooltip(null)}
          />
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
            <button
              type="button"
              className={`pile-chip pile-chip-btn ${logOpen ? 'is-active' : ''}`}
              aria-expanded={logOpen}
              onClick={() => {
                if (!tutorialLocked) setLogOpen((prev) => !prev);
              }}
            >
              {t(lang, 'battle.logToggle', { count: battleLog.length })}
            </button>
          </div>
        </div>

        <div
          className={`awakening-bar-wrap ${hasUltimateInHand ? 'is-max' : ''} ${
            enemy.isBoss ? 'is-boss-dread' : ''
          }`}
          data-tutorial-target="awakening"
        >
          <div className="awakening-label">
            <span className="icon-label">
              <PixelIcon name="lightning" size={14} />
              <span>{t(lang, 'battle.awakening')}</span>
              {enemy.isBoss && (
                <span
                  className="dread-chip icon-label"
                  tabIndex={0}
                  data-tooltip-trigger="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleStatusTooltip({
                      key: 'boss-dread',
                      icon: 'eye',
                      title: t(lang, 'battle.bossDreadTitle'),
                      desc: t(lang, 'battle.bossDreadDesc'),
                      rect: e.currentTarget.getBoundingClientRect(),
                    });
                  }}
                  onMouseEnter={(e) =>
                    setStatusTooltip({
                      key: 'boss-dread',
                      icon: 'eye',
                      title: t(lang, 'battle.bossDreadTitle'),
                      desc: t(lang, 'battle.bossDreadDesc'),
                      rect: e.currentTarget.getBoundingClientRect(),
                    })
                  }
                  onMouseLeave={() => setStatusTooltip(null)}
                  onFocus={(e) =>
                    setStatusTooltip({
                      key: 'boss-dread',
                      icon: 'eye',
                      title: t(lang, 'battle.bossDreadTitle'),
                      desc: t(lang, 'battle.bossDreadDesc'),
                      rect: e.currentTarget.getBoundingClientRect(),
                    })
                  }
                  onBlur={() => setStatusTooltip(null)}
                >
                  <PixelIcon name="eye" size={11} />
                  <span>{t(lang, 'battle.bossDreadTag')}</span>
                </span>
              )}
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
          className={`pixel-btn btn-end-turn ${
            endTurnArmed ? 'is-confirm-armed' : hasPlayableCard ? 'has-playable' : ''
          }`}
          onClick={requestEndTurn}
        >
          {endTurnArmed ? t(lang, 'battle.endTurnConfirm') : t(lang, 'battle.endTurn')}
        </button>
      </section>

      {logOpen && (
        <section className="battle-log-drawer" aria-label={t(lang, 'battle.logHeading')}>
          {battleLog.length === 0 ? (
            <p className="battle-log-empty">{t(lang, 'battle.logEmpty')}</p>
          ) : (
            <ul className="battle-log-list">
              {battleLog.slice(0, 6).map((item, idx) => (
                <li key={`${item.turn}-${item.key}-${idx}`} className={`battle-log-item kind-${item.kind}`}>
                  <span className="battle-log-turn">T{item.turn}</span>
                  <span>
                    {t(lang, item.key, {
                      ...item.params,
                      card: item.params?.cardId
                        ? t(lang, `cards.${item.params.cardId}.name`)
                        : '',
                    })}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* Hand of Cards */}
      <section className="hand-area" aria-label="Hand" data-tutorial-target="hand">
        {hand.map((cardInst, idx) => {
          const resolved = resolveCard(cardInst);
          const playable = player.energy >= resolved.cost;
          return (
            <div
              key={`${floor}-${turn}-${cardInst.uid}`}
              className="hand-card-slot"
              style={{ '--deal-delay': `${Math.min(idx, 7) * 45}ms` }}
              onMouseEnter={() => {
                if (!tutorialLocked && playable) setHoveredCardUid(cardInst.uid);
              }}
              onMouseLeave={() => {
                setHoveredCardUid((prev) => (prev === cardInst.uid ? null : prev));
              }}
              onFocus={() => {
                if (!tutorialLocked && playable) setHoveredCardUid(cardInst.uid);
              }}
              onBlur={() => {
                setHoveredCardUid((prev) => (prev === cardInst.uid ? null : prev));
              }}
            >
              <CardView
                cardInstance={cardInst}
                lang={lang}
                disabled={!playable}
                shortcut={idx < 6 ? idx + 1 : null}
                battleContext={{ player, enemy, abyssDepth: battle.abyssDepth || 0 }}
                onClick={() => {
                  if (!tutorialLocked) {
                    setEndTurnArmed(false);
                    setHoveredCardUid(null);
                    onPlayCard(cardInst.uid);
                  }
                }}
              />
            </div>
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
      <HoverTooltip tooltip={statusTooltip} onDismiss={() => setStatusTooltip(null)} />
    </main>
  );
}
