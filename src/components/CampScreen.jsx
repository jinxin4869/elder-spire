import { useState } from 'react';
import { CARDS, FUSION_ALT_BLOCK_BONUS, resolveCard } from '../data/cards.js';
import { getCampSceneKey, getStageForScenarioFloor } from '../data/scenarios.js';
import { getFusableCardGroups, getUpgradableCards } from '../engine/deck.js';
import { t } from '../i18n/index.js';
import CardView from './CardView.jsx';
import PixelIcon from './PixelIcon.jsx';
import PixelSprite from './PixelSprite.jsx';

const DIFF_FIELDS = [
  { key: 'cost', fromRoot: true, i18nKey: 'camp.diffCost' },
  { key: 'damage', i18nKey: 'camp.diffDamage' },
  { key: 'block', i18nKey: 'camp.diffBlock' },
  { key: 'draw', i18nKey: 'camp.diffDraw' },
  { key: 'strength', i18nKey: 'camp.diffStrength' },
  { key: 'weak', i18nKey: 'camp.diffWeak' },
  { key: 'poison', i18nKey: 'camp.diffPoison' },
  { key: 'poisonMultiplier', i18nKey: 'camp.diffMultiplier' },
  { key: 'heal', i18nKey: 'camp.diffHeal' },
  { key: 'energy', i18nKey: 'camp.diffEnergy' },
  { key: 'awakening', i18nKey: 'camp.diffAwakening' },
];

function computeUpgradeDiffs(cardInst) {
  const before = resolveCard({ ...cardInst, upgraded: false });
  const after = resolveCard({ ...cardInst, upgraded: true });
  const diffs = [];

  for (const field of DIFF_FIELDS) {
    const prevVal = field.fromRoot ? before[field.key] : before.effects[field.key];
    const nextVal = field.fromRoot ? after[field.key] : after.effects[field.key];
    if (prevVal !== nextVal && (prevVal !== undefined || nextVal !== undefined)) {
      diffs.push({
        key: field.key,
        i18nKey: field.i18nKey,
        before: prevVal ?? 0,
        after: nextVal ?? 0,
      });
    }
  }
  return diffs;
}

export default function CampScreen({
  lang,
  run,
  stage,
  onRest,
  onUpgrade,
  onFuse,
  onExploreEvent,
}) {
  const [mode, setMode] = useState('choose');
  const [selectedUid, setSelectedUid] = useState(null);
  const [selectedFuseCardId, setSelectedFuseCardId] = useState(null);

  const resolvedStage = stage || getStageForScenarioFloor(run.scenarioId, run.floor);
  const sceneKey = getCampSceneKey(run.scenarioId, resolvedStage.id);
  const healAmount = Math.round(run.player.maxHp * 0.35);
  const upgradable = getUpgradableCards(run.deck);
  const upgradedCount = run.deck.filter((c) => c.upgraded).length;
  const selectedCard = run.deck.find((c) => c.uid === selectedUid) || null;
  const selectedDiffs = selectedCard ? computeUpgradeDiffs(selectedCard) : [];

  const fusableGroups = getFusableCardGroups(run.deck);
  const campFused = Boolean(run.campFused);
  const selectedFuseGroup =
    fusableGroups.find((g) => g.cardId === selectedFuseCardId) || null;
  const fuseBeforeResolved = selectedFuseGroup ? resolveCard(selectedFuseGroup.keeper) : null;
  const fuseAfterResolved = selectedFuseGroup
    ? resolveCard(selectedFuseGroup.previewResult)
    : null;

  return (
    <main className="screen camp-screen">
      <div className="panel-box camp-panel">
        <div className="camp-sprite">
          <PixelSprite name="campfire" size={88} anim="idle" />
        </div>
        <span className="event-kicker">
          {t(lang, 'camp.storyKicker', { floor: run.floor })} ·{' '}
          {t(lang, `campScenes.${sceneKey}.location`)}
        </span>
        <h2 className="panel-title">{t(lang, 'camp.title', { floor: run.floor })}</h2>
        <p className="camp-story-vignette">{t(lang, `campScenes.${sceneKey}.story`)}</p>

        {/* Option B Separate-Slot Bonus Action: Rune Fusion (1 per camp, does not consume Rest/Upgrade) */}
        {mode === 'choose' && onFuse && (
          <section className="camp-fusion-banner" aria-label={t(lang, 'camp.fuseTitle')}>
            <div className="camp-fusion-banner-info">
              <strong className="icon-label">
                <PixelIcon name="sparkle" size={14} />
                <span>{t(lang, 'camp.fuseBonusLabel')}</span>
              </strong>
              <span>
                {campFused
                  ? t(lang, 'camp.fuseDoneNote')
                  : fusableGroups.length > 0
                    ? t(lang, 'camp.fuseDesc', { count: fusableGroups.length })
                    : t(lang, 'camp.noFusable')}
              </span>
            </div>
            <button
              type="button"
              className="pixel-btn btn-sm btn-primary icon-label"
              disabled={campFused || fusableGroups.length === 0}
              onClick={() => {
                setSelectedFuseCardId(fusableGroups[0]?.cardId || null);
                setMode('fuse');
              }}
            >
              <PixelIcon name="gem" size={13} />
              <span>
                {campFused ? t(lang, 'camp.fuseDoneBtn') : t(lang, 'camp.fuseTitle')}
              </span>
            </button>
          </section>
        )}

        {mode === 'choose' && (
          <div className="camp-choices">
            <button type="button" className="camp-option" onClick={onRest}>
              <strong className="icon-label">
                <PixelIcon name="flame" size={15} />
                <span>{t(lang, 'camp.restTitle')}</span>
              </strong>
              <span className="camp-option-story">
                {t(lang, `campScenes.${sceneKey}.restStory`)}
              </span>
              <span className="camp-option-effect">
                {t(lang, 'camp.restDesc', { heal: healAmount })}
              </span>
            </button>

            <button
              type="button"
              className="camp-option"
              disabled={upgradable.length === 0}
              onClick={() => {
                setSelectedUid(null);
                setMode('upgrade');
              }}
            >
              <strong className="icon-label">
                <PixelIcon name="anvil" size={15} />
                <span>{t(lang, 'camp.forgeTitle')}</span>
              </strong>
              <span className="camp-option-story">
                {t(lang, `campScenes.${sceneKey}.forgeStory`)}
              </span>
              <span className="camp-option-effect">
                {upgradable.length > 0
                  ? t(lang, 'camp.forgeDesc')
                  : t(lang, 'camp.noUpgradable')}
              </span>
            </button>

            {onExploreEvent && run.floor === 3 && (
              <button
                type="button"
                className="camp-option camp-option-mythos"
                onClick={onExploreEvent}
              >
                <strong className="icon-label">
                  <PixelIcon name="wave" size={15} />
                  <span>{t(lang, `campScenes.${sceneKey}.eventTitle`)}</span>
                </strong>
                <span className="camp-option-effect">
                  {t(lang, `campScenes.${sceneKey}.eventDesc`)}
                </span>
              </button>
            )}
          </div>
        )}

        {mode === 'upgrade' && (
          <div className="camp-upgrade-picker">
            <div className="upgrade-header">
              <div>
                <h3>{t(lang, 'camp.pickUpgrade')}</h3>
                <p className="upgrade-count-meta">
                  {t(lang, 'camp.upgradeSummary', {
                    upgradable: upgradable.length,
                    upgraded: upgradedCount,
                  })}
                </p>
              </div>
              <button
                type="button"
                className="pixel-btn btn-sm btn-ghost"
                onClick={() => {
                  setSelectedUid(null);
                  setMode('choose');
                }}
              >
                {t(lang, 'camp.cancel')}
              </button>
            </div>

            {selectedCard && (
              <section className="upgrade-preview-panel" aria-label={t(lang, 'camp.previewTitle')}>
                <div className="upgrade-preview-cards">
                  <div className="upgrade-preview-col">
                    <span className="upgrade-preview-label">{t(lang, 'camp.beforeLabel')}</span>
                    <CardView cardInstance={selectedCard} lang={lang} />
                  </div>
                  <span className="upgrade-arrow" aria-hidden="true">
                    →
                  </span>
                  <div className="upgrade-preview-col">
                    <span className="upgrade-preview-label is-after">
                      {t(lang, 'camp.afterLabel')}
                    </span>
                    <CardView
                      cardInstance={{ ...selectedCard, upgraded: true }}
                      lang={lang}
                    />
                  </div>
                </div>

                {selectedDiffs.length > 0 && (
                  <div className="upgrade-diff-chips">
                    {selectedDiffs.map((diff) => (
                      <span key={diff.key} className="upgrade-diff-chip">
                        {t(lang, diff.i18nKey)}: {diff.before} → <strong>{diff.after}</strong>
                      </span>
                    ))}
                  </div>
                )}

                <div className="upgrade-preview-actions">
                  <button
                    type="button"
                    className="pixel-btn btn-primary"
                    onClick={() => onUpgrade(selectedCard.uid)}
                  >
                    {t(lang, 'camp.confirmUpgrade')}
                  </button>
                  <button
                    type="button"
                    className="pixel-btn btn-ghost"
                    onClick={() => setSelectedUid(null)}
                  >
                    {t(lang, 'camp.reselect')}
                  </button>
                </div>
              </section>
            )}

            <div className="deck-grid">
              {run.deck.map((cardInst) => {
                const canUpgrade =
                  !cardInst.upgraded && Boolean(CARDS[cardInst.cardId]?.upgraded);
                const isSelected = selectedUid === cardInst.uid;

                return (
                  <div
                    key={cardInst.uid}
                    className={`upgrade-card-slot ${cardInst.upgraded ? 'is-maxed' : ''} ${
                      isSelected ? 'is-selected' : ''
                    }`}
                  >
                    {cardInst.upgraded && (
                      <span className="upgraded-max-badge icon-label">
                        <PixelIcon name="check" size={11} />
                        <span>{t(lang, 'camp.upgradedBadge')}</span>
                      </span>
                    )}
                    <CardView
                      cardInstance={cardInst}
                      lang={lang}
                      compact
                      disabled={!canUpgrade}
                      onClick={() => canUpgrade && setSelectedUid(cardInst.uid)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {mode === 'fuse' && (
          <div className="camp-upgrade-picker">
            <div className="upgrade-header">
              <div>
                <h3>{t(lang, 'camp.pickFuse')}</h3>
                <p className="upgrade-count-meta">{t(lang, 'camp.fuseRuleHint')}</p>
              </div>
              <button
                type="button"
                className="pixel-btn btn-sm btn-ghost"
                onClick={() => {
                  setSelectedFuseCardId(null);
                  setMode('choose');
                }}
              >
                {t(lang, 'camp.cancel')}
              </button>
            </div>

            {selectedFuseGroup && fuseBeforeResolved && fuseAfterResolved && (
              <section className="upgrade-preview-panel" aria-label={t(lang, 'camp.fusePreviewTitle')}>
                <div className="upgrade-preview-cards">
                  <div className="upgrade-preview-col">
                    <span className="upgrade-preview-label">
                      {t(lang, 'camp.fuseBeforeLabel')}
                    </span>
                    <CardView cardInstance={selectedFuseGroup.keeper} lang={lang} />
                  </div>
                  <span className="upgrade-arrow" aria-hidden="true">
                    →
                  </span>
                  <div className="upgrade-preview-col">
                    <span className="upgrade-preview-label is-after">
                      {t(lang, 'camp.fuseAfterLabel')}
                    </span>
                    <CardView cardInstance={selectedFuseGroup.previewResult} lang={lang} />
                  </div>
                </div>

                <div className="upgrade-diff-chips">
                  <span className="upgrade-diff-chip">
                    {t(lang, 'camp.fuseDeckTrim', {
                      before: run.deck.length,
                      after: run.deck.length - 1,
                    })}
                  </span>
                  {fuseAfterResolved.fusionBonusKind === 'cost' ? (
                    <span className="upgrade-diff-chip">
                      {t(lang, 'camp.diffCost')}: {fuseBeforeResolved.cost} →{' '}
                      <strong>{fuseAfterResolved.cost}</strong>
                    </span>
                  ) : (
                    <span className="upgrade-diff-chip">
                      {t(lang, 'camp.fuseAltDiff', { block: FUSION_ALT_BLOCK_BONUS })}
                    </span>
                  )}
                </div>

                <div className="upgrade-preview-actions">
                  <button
                    type="button"
                    className="pixel-btn btn-primary"
                    onClick={() => {
                      onFuse(selectedFuseGroup.cardId);
                      setSelectedFuseCardId(null);
                      setMode('choose');
                    }}
                  >
                    {t(lang, 'camp.confirmFuse')}
                  </button>
                  <button
                    type="button"
                    className="pixel-btn btn-ghost"
                    onClick={() => setSelectedFuseCardId(null)}
                  >
                    {t(lang, 'camp.reselect')}
                  </button>
                </div>
              </section>
            )}

            <div className="deck-grid">
              {fusableGroups.map((group) => {
                const isSelected = selectedFuseCardId === group.cardId;
                return (
                  <div
                    key={group.cardId}
                    className={`upgrade-card-slot ${isSelected ? 'is-selected' : ''}`}
                  >
                    <span className="fused-pair-badge">×{group.count}</span>
                    <CardView
                      cardInstance={group.keeper}
                      lang={lang}
                      compact
                      onClick={() => setSelectedFuseCardId(group.cardId)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
