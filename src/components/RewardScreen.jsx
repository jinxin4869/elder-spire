import { RELICS } from '../data/relics.js';
import { createCardInstance } from '../engine/deck.js';
import { t } from '../i18n/index.js';
import CardView from './CardView.jsx';
import PixelIcon from './PixelIcon.jsx';

export default function RewardScreen({
  lang,
  floor,
  stageId,
  stageClearHeal,
  newRelicId = null,
  rewardChoices,
  onPickCard,
}) {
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
            {(stageId === 1 || stageId === 2) && (
              <blockquote className="boss-chronicle-note">
                <span className="icon-label">
                  <PixelIcon name="scroll" size={14} />
                  <strong>{t(lang, `story.bossClear.${stageId}.title`)}</strong>
                </span>
                <p>{t(lang, `story.bossClear.${stageId}.body`)}</p>
              </blockquote>
            )}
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
        <p className="panel-subtitle">{t(lang, 'reward.subtitle')}</p>

        <div className="reward-cards">
          {rewardChoices.map((cardId) => (
            <CardView
              key={cardId}
              cardInstance={createCardInstance(cardId, false)}
              lang={lang}
              onClick={() => onPickCard(cardId)}
            />
          ))}
        </div>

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
