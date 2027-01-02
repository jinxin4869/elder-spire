import { CLASS_LIST } from '../../data/classes.js';
import { RELIC_IDS, RELICS } from '../../data/relics.js';
import { isTrueArchiveUnlocked } from '../../engine/ascension.js';
import {
  CLASS_RANK_BONUSES,
  CLASS_SWAP_OPTIONS,
  computeProgressionModifiers,
  getClassRank,
} from '../../engine/progression.js';
import { t } from '../../i18n/index.js';
import PixelIcon from '../PixelIcon.jsx';
import PixelSprite from '../PixelSprite.jsx';

export default function ClassLoadoutTab({
  lang,
  lifetimeStats,
  selectedClass,
  onSelectClass,
  onUpdateLoadout,
  onShowCardTooltip,
  onShowRelicTooltip,
  onHideTooltip,
}) {
  const truthUnlocked = isTrueArchiveUnlocked(lifetimeStats);
  const rankInfo = getClassRank(lifetimeStats.classXp?.[selectedClass] || 0, { truthUnlocked });
  const mods = computeProgressionModifiers(selectedClass, lifetimeStats);
  const perks = CLASS_RANK_BONUSES[selectedClass];
  const swapConfig = CLASS_SWAP_OPTIONS[selectedClass];

  const handleToggleStartingRelic = (relicId) => {
    const currentIds = mods.startingRelicIds || [];
    if (mods.maxRelicSlots <= 1) {
      onUpdateLoadout(selectedClass, {
        startingRelicId: relicId,
        startingRelicIds: relicId ? [relicId] : [],
      });
      return;
    }
    if (!relicId) {
      onUpdateLoadout(selectedClass, { startingRelicId: null, startingRelicIds: [] });
      return;
    }
    let nextIds;
    if (currentIds.includes(relicId)) {
      nextIds = currentIds.filter((id) => id !== relicId);
    } else if (currentIds.length < mods.maxRelicSlots) {
      nextIds = [...currentIds, relicId];
    } else {
      nextIds = [...currentIds.slice(1), relicId];
    }
    onUpdateLoadout(selectedClass, {
      startingRelicId: nextIds[0] || null,
      startingRelicIds: nextIds,
    });
  };

  return (
    <section className="mypage-section">
      <div className="mypage-class-tabs">
        {CLASS_LIST.map((cls) => {
          const info = getClassRank(lifetimeStats.classXp?.[cls.id] || 0, { truthUnlocked });
          return (
            <button
              key={cls.id}
              type="button"
              className={`mypage-class-pill ${selectedClass === cls.id ? 'is-selected' : ''}`}
              onClick={() => onSelectClass(cls.id)}
            >
              <PixelSprite name={cls.sprite} size={36} anim="still" />
              <div>
                <strong>{t(lang, `classes.${cls.id}.name`)}</strong>
                <span>Rank {info.rank}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mypage-rank-panel">
        <div className="mypage-rank-head">
          <strong>
            {t(lang, `classes.${selectedClass}.name`)} · Rank {rankInfo.rank}
          </strong>
          <span>
            {rankInfo.isMax
              ? t(lang, 'mypage.rankMax', { xp: rankInfo.xp })
              : `XP ${rankInfo.xp} / ${rankInfo.nextRankXp}`}
          </span>
        </div>
        <div className="awakening-track">
          <div className="awakening-fill" style={{ width: `${rankInfo.progressPct}%` }} />
        </div>

        <ul className="mypage-perk-list">
          <li className={rankInfo.rank >= 2 ? 'is-unlocked' : 'is-locked'}>
            <span>Rank 2</span>
            <span>{t(lang, 'mypage.perkHp', { value: perks.rank2Hp })}</span>
          </li>
          <li className={mods.swapUnlocked ? 'is-unlocked' : 'is-locked'}>
            <span>Rank 3 / 1 Clear</span>
            <span>{t(lang, 'mypage.perkSwap')}</span>
          </li>
          <li className={rankInfo.rank >= 4 ? 'is-unlocked' : 'is-locked'}>
            <span>Rank 4</span>
            <span>
              {t(lang, 'mypage.perkRank4', {
                hp: perks.rank4Hp,
                awakening: perks.rank4Awakening,
              })}
            </span>
          </li>
          <li className={mods.relicSlotUnlocked ? 'is-unlocked' : 'is-locked'}>
            <span>Rank 5 / 2 Clears</span>
            <span>{t(lang, 'mypage.perkRelic')}</span>
          </li>
          <li className={mods.starterUpgradeBonus ? 'is-unlocked' : 'is-locked'}>
            <span>Rank 6 · Lv5 Truth</span>
            <span>{t(lang, 'mypage.perkRank6')}</span>
          </li>
        </ul>
      </div>

      <div className="mypage-loadout-grid">
        <div className="mypage-loadout-box">
          <h4>{t(lang, 'mypage.loadoutSwapTitle')}</h4>
          {!mods.swapUnlocked ? (
            <p className="empty-note">{t(lang, 'mypage.loadoutSwapLocked')}</p>
          ) : (
            <div className="loadout-choice-row">
              <button
                type="button"
                className={`pixel-btn btn-sm ${
                  !mods.starterSwapCardId ? 'btn-primary' : 'btn-ghost'
                }`}
                onClick={() => onUpdateLoadout(selectedClass, { starterSwapCardId: null })}
              >
                {t(lang, 'mypage.loadoutDefault')}
              </button>
              {swapConfig.choices.map((cardId) => (
                <button
                  key={cardId}
                  type="button"
                  className={`pixel-btn btn-sm ${
                    mods.starterSwapCardId === cardId ? 'btn-primary' : 'btn-ghost'
                  }`}
                  onMouseEnter={(e) => onShowCardTooltip(cardId, e.currentTarget)}
                  onMouseLeave={onHideTooltip}
                  onFocus={(e) => onShowCardTooltip(cardId, e.currentTarget)}
                  onBlur={onHideTooltip}
                  onClick={() => onUpdateLoadout(selectedClass, { starterSwapCardId: cardId })}
                >
                  {t(lang, `cards.${cardId}.name`)}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mypage-loadout-box">
          <h4>
            {t(lang, 'mypage.loadoutRelicTitle')}{' '}
            {mods.relicSlotUnlocked && (
              <span className="pill">
                {t(lang, 'mypage.loadoutRelicSlotBadge', {
                  selected: mods.startingRelicIds.length,
                  max: mods.maxRelicSlots,
                })}
              </span>
            )}
          </h4>
          {!mods.relicSlotUnlocked ? (
            <p className="empty-note">{t(lang, 'mypage.loadoutRelicLocked')}</p>
          ) : (
            <>
              <p className="upgrade-count-meta">
                {mods.truthUnlocked
                  ? t(lang, 'mypage.loadoutRelicTruthActive')
                  : t(lang, 'mypage.loadoutRelicTruthHint')}
              </p>
              <div className="loadout-choice-row">
                <button
                  type="button"
                  className={`pixel-btn btn-sm ${
                    mods.startingRelicIds.length === 0 ? 'btn-primary' : 'btn-ghost'
                  }`}
                  onMouseEnter={onHideTooltip}
                  onClick={() => handleToggleStartingRelic(null)}
                >
                  {t(lang, 'mypage.loadoutNone')}
                </button>
                {RELIC_IDS.map((relicId) => {
                  const relicDef = RELICS[relicId];
                  const lockedByTruth = Boolean(
                    relicDef.requiresTruthClear && !mods.truthUnlocked
                  );
                  const isPicked = mods.startingRelicIds.includes(relicId);
                  return (
                    <button
                      key={relicId}
                      type="button"
                      disabled={lockedByTruth}
                      className={`pixel-btn btn-sm icon-label ${
                        isPicked ? 'btn-primary' : 'btn-ghost'
                      }`}
                      onMouseEnter={(e) => onShowRelicTooltip(relicId, e.currentTarget)}
                      onMouseLeave={onHideTooltip}
                      onFocus={(e) => onShowRelicTooltip(relicId, e.currentTarget)}
                      onBlur={onHideTooltip}
                      onClick={() => !lockedByTruth && handleToggleStartingRelic(relicId)}
                    >
                      <PixelIcon name={lockedByTruth ? 'lock' : relicDef.icon} size={13} />
                      <span>{t(lang, `relics.${relicId}.name`)}</span>
                    </button>
                  );
                })}
              </div>
              {mods.startingRelicIds.map((relicId) => (
                <p key={relicId} className="loadout-active-desc icon-label">
                  <PixelIcon name={RELICS[relicId].icon} size={13} />
                  <span>
                    <strong>{t(lang, `relics.${relicId}.name`)}:</strong>{' '}
                    {t(lang, `relics.${relicId}.desc`)}
                  </span>
                </p>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
