import { useState } from 'react';
import { RELICS } from '../data/relics.js';
import { createCardInstance, isDeckFull, MAX_DECK_SIZE } from '../engine/deck.js';
import { t } from '../i18n/index.js';
import CardView from './CardView.jsx';
import PixelIcon from './PixelIcon.jsx';

export default function RewardScreen({
  lang,
  floor,
  stageId,
  bossId = null,
  stageClearHeal,
  newRelicId = null,
  deck = [],
  rewardChoices,
  onPickCard,
}) {
  const [pendingCardId, setPendingCardId] = useState(null);
  const deckFull = isDeckFull(deck, MAX_DECK_SIZE);

  const handleRewardClick = (cardId) => {
    if (deckFull) {
      setPendingCardId(cardId);
      return;
    }
    onPickCard(cardId);
  };

  return (
    <main className="screen reward-screen">
      <div className="panel-box reward-panel">
        <h2 className="panel-title">{t(lang, 'reward.victory', { floor })}</h2>
        {stageClearHeal > 0 && (
          <>
            <p className="stage-clear-note icon-label">
              <PixelIcon name="sparkle" size={15} />
              <span>{t(lang, 'reward.stageClear', { stage: stageId, heal: stageClearHeal })}</span>
            </p>
            {(stageId === 1 || stageId === 2) && (() => {
              const bossTitleKey = bossId ? `story.bossClearByBoss.${bossId}.title` : '';
              const bossBodyKey = bossId ? `story.bossClearByBoss.${bossId}.body` : '';
              const hasBossChronicle =
                bossId && t(lang, bossTitleKey) !== bossTitleKey;
              const titleText = hasBossChronicle
                ? t(lang, bossTitleKey)
                : t(lang, `story.bossClear.${stageId}.title`);
              const bodyText = hasBossChronicle
                ? t(lang, bossBodyKey)
                : t(lang, `story.bossClear.${stageId}.body`);
              return (
                <blockquote className="boss-chronicle-note">
                  <span className="icon-label">
                    <PixelIcon name="scroll" size={14} />
                    <strong>{titleText}</strong>
                  </span>
                  <p>{bodyText}</p>
                </blockquote>
              );
            })()}
          </>
        )}
        {newRelicId && (
          <div className="relic-reward-banner">
            <strong className="icon-label">
              <PixelIcon name={RELICS[newRelicId]?.icon} size={16} />
              <span>
                {t(lang, 'relics.acquired')}: {t(lang, `relics.${newRelicId}.name`)}
              </span>
            </strong>
            <span>{t(lang, `relics.${newRelicId}.desc`)}</span>
          </div>
        )}

        <div className={`reward-deck-status ${deckFull ? 'is-full' : ''}`}>
          <span>
            {t(lang, 'reward.deckCount', { count: deck.length, max: MAX_DECK_SIZE })}
          </span>
          {deckFull && <strong>{t(lang, 'reward.deckFullNote', { max: MAX_DECK_SIZE })}</strong>}
        </div>

        {pendingCardId ? (
          <section className="reward-swap-panel" aria-label={t(lang, 'reward.swapTitle')}>
            <div className="upgrade-header">
              <div>
                <h3>{t(lang, 'reward.swapTitle')}</h3>
                <p className="upgrade-count-meta">
                  {t(lang, 'reward.swapSubtitle', {
                    card: t(lang, `cards.${pendingCardId}.name`),
                  })}
                </p>
              </div>
              <button
                type="button"
                className="pixel-btn btn-sm btn-ghost"
                onClick={() => setPendingCardId(null)}
              >
                {t(lang, 'reward.swapCancel')}
              </button>
            </div>

            <div className="swap-incoming-preview">
              <span className="upgrade-preview-label is-after">
                {t(lang, 'reward.swapIncoming')}
              </span>
              <CardView cardInstance={createCardInstance(pendingCardId, false)} lang={lang} compact />
            </div>

            <div className="deck-grid">
              {deck.map((cardInst) => (
                <CardView
                  key={cardInst.uid}
                  cardInstance={cardInst}
                  lang={lang}
                  compact
                  onClick={() => onPickCard(pendingCardId, cardInst.uid)}
                />
              ))}
            </div>
          </section>
        ) : (
          <>
            <p className="panel-subtitle">{t(lang, 'reward.subtitle')}</p>

            <div className="reward-cards">
              {rewardChoices.map((cardId) => (
                <CardView
                  key={cardId}
                  cardInstance={createCardInstance(cardId, false)}
                  lang={lang}
                  onClick={() => handleRewardClick(cardId)}
                />
              ))}
            </div>
          </>
        )}

        <div className="reward-actions">
          <button
            type="button"
            className="pixel-btn btn-ghost"
            onClick={() => onPickCard(null)}
          >
            {t(lang, 'reward.skip')}
          </button>
        </div>
      </div>
    </main>
  );
}
