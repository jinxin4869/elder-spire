import { createCardInstance } from '../engine/deck.js';
import { t } from '../i18n/index.js';
import CardView from './CardView.jsx';

export default function RewardScreen({
  lang,
  floor,
  stageId,
  stageClearHeal,
  rewardChoices,
  onPickCard,
}) {
  return (
    <main className="screen reward-screen">
      <div className="panel-box reward-panel">
        <h2 className="panel-title">{t(lang, 'reward.victory', { floor })}</h2>
        {stageClearHeal > 0 && (
          <p className="stage-clear-note">
            ✨ {t(lang, 'reward.stageClear', { stage: stageId, heal: stageClearHeal })}
          </p>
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
