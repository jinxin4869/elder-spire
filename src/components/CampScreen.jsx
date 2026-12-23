import { useState } from 'react';
import { getUpgradableCards } from '../engine/deck.js';
import { t } from '../i18n/index.js';
import CardView from './CardView.jsx';
import PixelSprite from './PixelSprite.jsx';

export default function CampScreen({ lang, run, onRest, onUpgrade, onExploreEvent }) {
  const [mode, setMode] = useState('choose');
  const healAmount = Math.round(run.player.maxHp * 0.35);
  const upgradable = getUpgradableCards(run.deck);

  return (
    <main className="screen camp-screen">
      <div className="panel-box camp-panel">
        <div className="camp-sprite">
          <PixelSprite name="campfire" size={96} anim="idle" />
        </div>
        <h2 className="panel-title">{t(lang, 'camp.title', { floor: run.floor })}</h2>
        <p className="panel-subtitle">{t(lang, 'camp.subtitle')}</p>

        {mode === 'choose' ? (
          <div className="camp-choices">
            <button type="button" className="camp-option" onClick={onRest}>
              <strong>🔥 {t(lang, 'camp.restTitle')}</strong>
              <span>{t(lang, 'camp.restDesc', { heal: healAmount })}</span>
            </button>

            <button
              type="button"
              className="camp-option"
              disabled={upgradable.length === 0}
              onClick={() => setMode('upgrade')}
            >
              <strong>⚒️ {t(lang, 'camp.forgeTitle')}</strong>
              <span>
                {upgradable.length > 0
                  ? t(lang, 'camp.forgeDesc')
                  : t(lang, 'camp.noUpgradable')}
              </span>
            </button>

            {onExploreEvent && run.floor === 3 && (
              <button type="button" className="camp-option camp-option-mythos" onClick={onExploreEvent}>
                <strong>🌊 {t(lang, 'camp.altarTitle')}</strong>
                <span>{t(lang, 'camp.altarDesc')}</span>
              </button>
            )}
          </div>
        ) : (
          <div className="camp-upgrade-picker">
            <div className="upgrade-header">
              <h3>{t(lang, 'camp.pickUpgrade')}</h3>
              <button
                type="button"
                className="pixel-btn btn-sm btn-ghost"
                onClick={() => setMode('choose')}
              >
                {t(lang, 'camp.cancel')}
              </button>
            </div>

            <div className="deck-grid">
              {upgradable.map((cardInst) => (
                <CardView
                  key={cardInst.uid}
                  cardInstance={cardInst}
                  lang={lang}
                  compact
                  onClick={() => onUpgrade(cardInst.uid)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
