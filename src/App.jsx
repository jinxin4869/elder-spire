import { useCallback, useEffect, useRef, useState } from 'react';
import { isMuted, setMuted, sfx } from './audio/sfx.js';
import AnalyticsModal from './components/AnalyticsModal.jsx';
import BattleScreen from './components/BattleScreen.jsx';
import BossFinisherOverlay from './components/BossFinisherOverlay.jsx';
import BossIntroOverlay from './components/BossIntroOverlay.jsx';
import CampScreen from './components/CampScreen.jsx';
import CompendiumModal from './components/CompendiumModal.jsx';
import DeckModal from './components/DeckModal.jsx';
import EventScreen from './components/EventScreen.jsx';
import HeaderBar from './components/HeaderBar.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import RewardScreen from './components/RewardScreen.jsx';
import StageBackdrop from './components/StageBackdrop.jsx';
import TitleScreen from './components/TitleScreen.jsx';
import TitlesModal from './components/TitlesModal.jsx';
import TowerProgressBar from './components/TowerProgressBar.jsx';
import UltimateCutIn from './components/UltimateCutIn.jsx';
import { resolveCard } from './data/cards.js';
import { getStageForFloor, STAGES } from './data/stages.js';
import { endPlayerTurn, playCard } from './engine/combat.js';
import { calculateRunScore, getDailyKey, getDailySeed } from './engine/daily.js';
import { clearActiveRun, loadActiveRun, saveActiveRun } from './engine/persistence.js';
import { createRng } from './engine/rng.js';
import { resolveCardVfx } from './engine/vfx.js';
import {
  applyCampRest,
  applyCampUpgrade,
  applyEventChoice,
  createRun,
  handleBattleDefeat,
  handleBattleVictory,
  openStageEvent,
  pickRewardCard,
} from './engine/run.js';
import {
  commitRunToLifetime,
  getDamageBreakdown,
  loadLifetimeStats,
} from './engine/stats.js';
import { applyTitleEvaluation, equipTitle } from './engine/titles.js';
import { loadInitialLang, saveLang } from './i18n/index.js';

const IDLE_ANIM = {
  playerAnim: 'idle',
  enemyAnim: 'idle',
  playerPopup: null,
  enemyPopup: null,
  vfx: [],
  shake: false,
  slowMo: false,
};

export default function App() {
  const [lang, setLang] = useState(loadInitialLang);
  const [muted, setMutedState] = useState(isMuted);
  const [run, setRun] = useState(null);
  const [savedRun, setSavedRun] = useState(() => loadActiveRun());
  const [showDeck, setShowDeck] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showCompendium, setShowCompendium] = useState(false);
  const [showTitles, setShowTitles] = useState(false);
  const [newlyUnlockedTitles, setNewlyUnlockedTitles] = useState([]);
  const [lifetimeStats, setLifetimeStats] = useState(loadLifetimeStats);
  const [animState, setAnimState] = useState(IDLE_ANIM);
  const [ultimateNotice, setUltimateNotice] = useState(null);
  const [cutIn, setCutIn] = useState(null);
  const [bossIntro, setBossIntro] = useState(null);
  const [bossFinisher, setBossFinisher] = useState(null);

  const rngRef = useRef(createRng(Date.now()));
  const animTimerRef = useRef(null);
  const ultTimerRef = useRef(null);
  const cutInTimerRef = useRef(null);
  const victoryTimerRef = useRef(null);
  const pendingVictoryRef = useRef(null);
  const shownBossIntroRef = useRef(null);

  useEffect(() => {
    if (!run) return;
    if (run.screen === 'result') {
      clearActiveRun();
      setSavedRun(null);
    } else {
      saveActiveRun(run);
      setSavedRun(run);
    }
  }, [run]);

  const flashAnim = useCallback((nextAnim, durationMs = 480) => {
    if (animTimerRef.current) clearTimeout(animTimerRef.current);
    setAnimState({ ...IDLE_ANIM, ...nextAnim });
    animTimerRef.current = setTimeout(() => {
      setAnimState(IDLE_ANIM);
    }, durationMs);
  }, []);

  useEffect(() => {
    if (!run || run.screen !== 'battle' || !run.battle?.enemy?.isBoss) return;
    const encounterKey = `${run.seed}-${run.floor}-${run.battle.enemy.id}`;
    if (shownBossIntroRef.current === encounterKey) return;
    shownBossIntroRef.current = encounterKey;
    sfx.bossIntro();
    setBossIntro({
      enemyId: run.battle.enemy.id,
      sprite: run.battle.enemy.sprite,
      floor: run.floor,
    });
  }, [run]);

  const handleCloseBossIntro = useCallback(() => {
    setBossIntro(null);
    flashAnim({ shake: true });
  }, [flashAnim]);

  const flashUltimateBanner = useCallback((cardId) => {
    if (ultTimerRef.current) clearTimeout(ultTimerRef.current);
    setUltimateNotice(cardId);
    sfx.ultimateReady();
    ultTimerRef.current = setTimeout(() => {
      setUltimateNotice(null);
    }, 2600);
  }, []);

  const finalizeRunRecord = useCallback((finishedRun) => {
    const breakdown = getDamageBreakdown(finishedRun.stats);
    const score = calculateRunScore({
      floorReached: finishedRun.floor,
      victory: finishedRun.outcome === 'victory',
      remainingHp: finishedRun.player.hp,
      totalTurns: finishedRun.stats.totalTurns,
      totalDamageDealt: finishedRun.stats.totalDamageDealt,
    });
    const updated = commitRunToLifetime({
      playerName: finishedRun.player.name,
      classId: finishedRun.player.classId,
      victory: finishedRun.outcome === 'victory',
      floorReached: finishedRun.floor,
      totalDamageDealt: finishedRun.stats.totalDamageDealt,
      ultimatesTriggered: finishedRun.stats.ultimatesTriggered,
      maxBlockInBattle: finishedRun.stats.maxBlockInBattle,
      byCard: finishedRun.stats.byCard,
      topCardId: breakdown[0]?.cardId || null,
      deckCardIds: finishedRun.deck.map((c) => c.cardId),
      mode: finishedRun.mode || 'normal',
      dailyKey: finishedRun.dailyKey || null,
      score,
    });
    const evaluated = applyTitleEvaluation(updated);
    setLifetimeStats(evaluated.stats);
    setNewlyUnlockedTitles(evaluated.newlyUnlocked);
  }, []);

  const completePendingVictory = useCallback(() => {
    const pending = pendingVictoryRef.current;
    if (!pending) return;
    pendingVictoryRef.current = null;
    if (victoryTimerRef.current) clearTimeout(victoryTimerRef.current);
    setBossFinisher(null);
    setAnimState(IDLE_ANIM);

    const nextRun = handleBattleVictory(
      pending.sourceRun,
      pending.nextBattle,
      pending.nextStats,
      rngRef.current
    );
    if (nextRun.screen === 'result') {
      finalizeRunRecord(nextRun);
    }
    setRun(nextRun);
  }, [finalizeRunRecord]);

  const transitionVictory = useCallback(
    (sourceRun, nextBattle, nextStats, { lastDamage = 0, delayMs = 0 } = {}) => {
      if (!nextBattle.enemy.isBoss) {
        sfx.victory();
        const nextRun = handleBattleVictory(sourceRun, nextBattle, nextStats, rngRef.current);
        if (nextRun.screen === 'result') {
          finalizeRunRecord(nextRun);
        }
        setAnimState(IDLE_ANIM);
        setRun(nextRun);
        return;
      }

      if (victoryTimerRef.current) clearTimeout(victoryTimerRef.current);
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
      pendingVictoryRef.current = { sourceRun, nextBattle, nextStats };
      setRun({ ...sourceRun, battle: nextBattle, stats: nextStats });

      const startSlowMoFinisher = () => {
        sfx.bossFinisher();
        setAnimState((prev) => ({
          ...prev,
          enemyAnim: 'dissolve-slow',
          shake: true,
          slowMo: true,
        }));
        setBossFinisher({
          enemyId: nextBattle.enemy.id,
          damage: lastDamage,
          floor: sourceRun.floor,
          isFinalBoss: sourceRun.floor >= 15,
        });
      };

      if (delayMs > 0) {
        victoryTimerRef.current = setTimeout(startSlowMoFinisher, delayMs);
      } else {
        startSlowMoFinisher();
      }
    },
    [finalizeRunRecord]
  );
  const handleToggleLang = () => {
    sfx.click();
    const next = lang === 'ja' ? 'en' : 'ja';
    setLang(next);
    saveLang(next);
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
    if (!next) sfx.click();
  };

  const handleStartRun = ({ playerName, classId, colorTheme, mode = 'normal' }) => {
    sfx.click();
    clearActiveRun();
    const isDaily = mode === 'daily';
    const dailyKey = isDaily ? getDailyKey() : null;
    const seed = isDaily ? getDailySeed() : Date.now();
    rngRef.current = createRng(seed + 1);
    setUltimateNotice(null);
    setNewlyUnlockedTitles([]);
    setAnimState(IDLE_ANIM);
    setRun(createRun({ playerName, classId, colorTheme, mode, dailyKey, seed }));
  };

  const handleResumeRun = () => {
    if (!savedRun) return;
    sfx.click();
    rngRef.current = createRng((savedRun.seed || Date.now()) + savedRun.floor);
    setUltimateNotice(null);
    setNewlyUnlockedTitles([]);
    setAnimState(IDLE_ANIM);
    setRun(savedRun);
  };

  const handleDiscardSave = () => {
    sfx.click();
    clearActiveRun();
    setSavedRun(null);
  };

  const handlePlayCard = useCallback(
    (cardUid) => {
      if (!run || run.screen !== 'battle' || !run.battle) return;

      const cardInst = run.battle.hand.find((c) => c.uid === cardUid);
      if (!cardInst) return;
      const resolved = resolveCard(cardInst);
      if (run.battle.player.energy < resolved.cost) return;

      const { battle: nextBattle, stats: nextStats } = playCard(
        run.battle,
        cardUid,
        run.stats,
        rngRef.current
      );

      // SFX & animations
      const isUltimate = resolved.type === 'ultimate';
      if (isUltimate) {
        sfx.ultimateCast();
        if (cutInTimerRef.current) clearTimeout(cutInTimerRef.current);
        setCutIn({
          classId: run.player.classId,
          sprite: run.player.sprite,
          colorTheme: run.player.colorTheme,
          cardId: resolved.id,
          playerName: run.player.name,
        });
        cutInTimerRef.current = setTimeout(() => {
          setCutIn(null);
        }, 720);
      } else if (resolved.effects.damage || resolved.effects.damageFromBlock) {
        sfx.attack();
      } else if (resolved.effects.block) {
        sfx.shield();
      } else {
        sfx.skill();
      }

      const dmgEvents = nextBattle.events.filter((e) => e.type === 'enemy_damaged');
      const totalDmg = dmgEvents.reduce((sum, e) => sum + e.amount, 0);
      const blockEvent = nextBattle.events.find((e) => e.type === 'player_block');
      const healEvent = nextBattle.events.find((e) => e.type === 'player_heal');
      const ultEvent = nextBattle.events.find((e) => e.type === 'ultimate_granted');

      const vfx = resolveCardVfx({
        card: resolved,
        classId: run.player.classId,
        events: nextBattle.events,
      });

      flashAnim(
        {
          playerAnim:
            totalDmg > 0 ? 'attack' : blockEvent || resolved.type === 'skill' ? 'defend' : 'idle',
          enemyAnim: totalDmg > 0 ? 'hit' : 'idle',
          enemyPopup: totalDmg > 0 ? { text: `-${totalDmg}`, tone: 'dmg' } : null,
          playerPopup: healEvent
            ? { text: `+${healEvent.amount} HP`, tone: 'heal' }
            : blockEvent
              ? { text: `+${blockEvent.amount} 🛡️`, tone: 'block' }
              : null,
          vfx,
          shake: isUltimate || totalDmg >= 15,
        },
        isUltimate ? 760 : 480
      );

      if (ultEvent) {
        flashUltimateBanner(ultEvent.cardId);
      }

      if (nextBattle.status === 'victory') {
        transitionVictory(run, nextBattle, nextStats, {
          lastDamage: totalDmg,
          delayMs: isUltimate && nextBattle.enemy.isBoss ? 680 : 0,
        });
        return;
      }

      setRun({
        ...run,
        battle: nextBattle,
        stats: nextStats,
      });
    },
    [run, flashAnim, flashUltimateBanner, transitionVictory]
  );

  const handleEndTurn = useCallback(() => {
    if (!run || run.screen !== 'battle' || !run.battle) return;

    const { battle: nextBattle, stats: nextStats } = endPlayerTurn(
      run.battle,
      run.stats,
      rngRef.current
    );

    const playerHitEvents = nextBattle.events.filter((e) => e.type === 'player_damaged');
    const hpLost = playerHitEvents.reduce((sum, e) => sum + e.hpDamage, 0);
    const totalIncoming = playerHitEvents.reduce((sum, e) => sum + e.amount, 0);
    const poisonEvent = nextBattle.events.find((e) => e.type === 'enemy_poison');
    const ultEvent = nextBattle.events.find((e) => e.type === 'ultimate_granted');

    if (hpLost > 0) {
      sfx.hit();
    } else if (totalIncoming > 0) {
      sfx.shield();
    } else {
      sfx.click();
    }

    flashAnim({
      playerAnim: hpLost > 0 ? 'hit' : totalIncoming > 0 ? 'defend' : 'idle',
      enemyAnim: totalIncoming > 0 ? 'attack' : 'idle',
      playerPopup:
        hpLost > 0
          ? { text: `-${hpLost}`, tone: 'dmg' }
          : totalIncoming > 0
            ? { text: 'BLOCKED', tone: 'block' }
            : null,
      enemyPopup: poisonEvent ? { text: `☠️ -${poisonEvent.amount}`, tone: 'poison' } : null,
    });

    if (ultEvent) {
      flashUltimateBanner(ultEvent.cardId);
    }

    if (nextBattle.status === 'victory') {
      transitionVictory(run, nextBattle, nextStats, {
        lastDamage: poisonEvent?.amount || 0,
      });
      return;
    }

    if (nextBattle.status === 'defeat') {
      sfx.defeat();
      const nextRun = handleBattleDefeat(run, nextBattle, nextStats);
      finalizeRunRecord(nextRun);
      setRun(nextRun);
      return;
    }

    setRun({
      ...run,
      battle: nextBattle,
      stats: nextStats,
    });
  }, [run, flashAnim, flashUltimateBanner, finalizeRunRecord, transitionVictory]);

  const handlePickReward = (cardId) => {
    sfx.click();
    setUltimateNotice(null);
    setRun((prev) => pickRewardCard(prev, cardId, rngRef.current));
  };

  const handleCampRest = () => {
    sfx.heal();
    setRun((prev) => applyCampRest(prev, rngRef.current));
  };

  const handleCampUpgrade = (cardUid) => {
    sfx.upgrade();
    setRun((prev) => applyCampUpgrade(prev, cardUid, rngRef.current));
  };

  const handleEventChoice = (choiceId) => {
    sfx.skill();
    setRun((prev) => applyEventChoice(prev, choiceId, rngRef.current));
  };

  const handleOpenCampEvent = () => {
    sfx.click();
    setRun((prev) => openStageEvent(prev));
  };

  const currentStage = run ? getStageForFloor(run.floor) : STAGES[0];

  return (
    <div className="app-shell">
      <StageBackdrop theme={currentStage.theme} />

      <div className="app-foreground">
        <HeaderBar
          lang={lang}
          onToggleLang={handleToggleLang}
          muted={muted}
          onToggleMute={handleToggleMute}
          run={run}
          equippedTitle={lifetimeStats.equippedTitle}
          onOpenDeck={() => {
            sfx.click();
            setShowDeck(true);
          }}
          onReturnTitle={() => {
            sfx.click();
            setShowDeck(false);
            setRun(null);
          }}
        />

        {run && run.screen !== 'result' && (
          <TowerProgressBar currentFloor={run.floor} lang={lang} />
        )}

        {!run && (
          <TitleScreen
            lang={lang}
            lifetimeStats={lifetimeStats}
            savedRun={savedRun}
            onStart={handleStartRun}
            onResume={handleResumeRun}
            onDiscardSave={handleDiscardSave}
            onOpenAnalytics={() => {
              sfx.click();
              setShowAnalytics(true);
            }}
            onOpenCompendium={() => {
              sfx.click();
              setShowCompendium(true);
            }}
            onOpenTitles={() => {
              sfx.click();
              setShowTitles(true);
            }}
          />
        )}

        {run?.screen === 'battle' && (
          <BattleScreen
            lang={lang}
            stage={currentStage}
            battle={run.battle}
            animState={animState}
            ultimateNotice={ultimateNotice}
            onPlayCard={handlePlayCard}
            onEndTurn={handleEndTurn}
          />
        )}

        {run?.screen === 'reward' && (
          <RewardScreen
            lang={lang}
            floor={run.floor}
            stageId={currentStage.id}
            stageClearHeal={run.stageClearHeal}
            newRelicId={run.newRelicId}
            rewardChoices={run.rewardChoices}
            onPickCard={handlePickReward}
          />
        )}

        {run?.screen === 'camp' && (
          <CampScreen
            lang={lang}
            run={run}
            onRest={handleCampRest}
            onUpgrade={handleCampUpgrade}
            onExploreEvent={handleOpenCampEvent}
          />
        )}

        {run?.screen === 'event' && (
          <EventScreen
            lang={lang}
            floor={run.floor}
            eventId={run.activeEventId}
            onChoose={handleEventChoice}
          />
        )}

        {run?.screen === 'result' && (
          <ResultScreen
            lang={lang}
            run={run}
            newlyUnlockedTitles={newlyUnlockedTitles}
            onRetry={() =>
              handleStartRun({
                playerName: run.player.name,
                classId: run.player.classId,
                colorTheme: run.player.colorTheme,
                mode: run.mode || 'normal',
              })
            }
            onBackToTitle={() => {
              sfx.click();
              setRun(null);
            }}
          />
        )}

        {showDeck && run && (
          <DeckModal lang={lang} deck={run.deck} onClose={() => setShowDeck(false)} />
        )}

        {showAnalytics && (
          <AnalyticsModal
            lang={lang}
            lifetimeStats={lifetimeStats}
            onClose={() => setShowAnalytics(false)}
          />
        )}

        {showCompendium && (
          <CompendiumModal
            lang={lang}
            lifetimeStats={lifetimeStats}
            onClose={() => setShowCompendium(false)}
          />
        )}

        {showTitles && (
          <TitlesModal
            lang={lang}
            lifetimeStats={lifetimeStats}
            onEquip={(titleId) => {
              sfx.click();
              setLifetimeStats((prev) => equipTitle(prev, titleId));
            }}
            onClose={() => setShowTitles(false)}
          />
        )}

        <UltimateCutIn cutIn={cutIn} lang={lang} />
        <BossIntroOverlay intro={bossIntro} lang={lang} onDone={handleCloseBossIntro} />
        <BossFinisherOverlay
          finisher={bossFinisher}
          lang={lang}
          onDone={completePendingVictory}
        />
      </div>
    </div>
  );
}
