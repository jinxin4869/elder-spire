import { useCallback, useEffect, useRef, useState } from 'react';
import { sfx } from '../audio/sfx.js';
import { resolveCard } from '../data/cards.js';
import {
  getNewlyUnlockedTruthLevels,
  getScenarioMaxAbyssDepth,
} from '../engine/ascension.js';
import { endPlayerTurn, playCard } from '../engine/combat.js';
import { resolveEnding } from '../engine/ending.js';
import { clearActiveRun, loadActiveRun, saveActiveRun } from '../engine/persistence.js';
import { calculateRunXp, computeProgressionModifiers } from '../engine/progression.js';
import { createRng } from '../engine/rng.js';
import { calculateRunScore } from '../engine/score.js';
import {
  applyCampFuse,
  applyCampRest,
  applyCampUpgrade,
  applyEventChoice,
  applyInterludeChoice,
  createRun,
  handleBattleDefeat,
  handleBattleVictory,
  openStageEvent,
  pickRewardCard,
} from '../engine/run.js';
import {
  commitRunToLifetime,
  getDamageBreakdown,
  importLifetimeStatsCode,
  loadLifetimeStats,
  updateClassLoadout,
  updateProfileName,
} from '../engine/stats.js';
import { applyTitleEvaluation, equipTitle } from '../engine/titles.js';
import { resolveCardVfx } from '../engine/vfx.js';
import { useBattleCinematics } from './useBattleCinematics.js';

/**
 * Orchestrates active tower runs, persistence, lifetime telemetry, combat actions,
 * and delegates visual/audio cinematics to useBattleCinematics.
 */
export function useGameRun() {
  const [run, setRun] = useState(null);
  const [savedRun, setSavedRun] = useState(() => loadActiveRun());
  const [lifetimeStats, setLifetimeStats] = useState(loadLifetimeStats);
  const [newlyUnlockedTitles, setNewlyUnlockedTitles] = useState([]);
  const [newlyUnlockedTruthLevels, setNewlyUnlockedTruthLevels] = useState([]);
  const [lastRunXp, setLastRunXp] = useState(0);

  const rngRef = useRef(createRng(Date.now()));
  const cinematics = useBattleCinematics(run);
  const {
    flashAnim,
    flashUltimateBanner,
    triggerCutIn,
    triggerActionFeedback,
    startBossFinisher,
    resetCinematics,
    clearUltimateNotice,
  } = cinematics;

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

  const finalizeRunRecord = useCallback((finishedRun) => {
    const breakdown = getDamageBreakdown(finishedRun.stats);
    const score = calculateRunScore({
      floorReached: finishedRun.floor,
      victory: finishedRun.outcome === 'victory',
      remainingHp: finishedRun.player.hp,
      totalTurns: finishedRun.stats.totalTurns,
      totalDamageDealt: finishedRun.stats.totalDamageDealt,
    });
    const ending = resolveEnding({
      outcome: finishedRun.outcome,
      sanity: finishedRun.player.sanity,
      classId: finishedRun.player.classId,
      scenarioId: finishedRun.scenarioId,
    });
    const xpGained = calculateRunXp({
      floorReached: finishedRun.floor,
      victory: finishedRun.outcome === 'victory',
      totalDamageDealt: finishedRun.stats.totalDamageDealt,
      abyssDepth: finishedRun.abyssDepth || 0,
    });
    setLastRunXp(xpGained);

    const scenarioId = finishedRun.scenarioId || 'elder_spire';
    const prevScenarioDepth = getScenarioMaxAbyssDepth(loadLifetimeStats(), scenarioId);
    const updated = commitRunToLifetime({
      playerName: finishedRun.player.name,
      classId: finishedRun.player.classId,
      scenarioId,
      abyssDepth: finishedRun.abyssDepth || 0,
      victory: finishedRun.outcome === 'victory',
      endingId: ending?.id || null,
      floorReached: finishedRun.floor,
      totalDamageDealt: finishedRun.stats.totalDamageDealt,
      ultimatesTriggered: finishedRun.stats.ultimatesTriggered,
      maxBlockInBattle: finishedRun.stats.maxBlockInBattle,
      byCard: finishedRun.stats.byCard,
      topCardId: breakdown[0]?.cardId || null,
      deckCardIds: finishedRun.deck.map((c) => c.cardId),
      score,
    });
    const evaluated = applyTitleEvaluation(updated);
    setLifetimeStats(evaluated.stats);
    setNewlyUnlockedTitles(evaluated.newlyUnlocked);
    const nextScenarioDepth = getScenarioMaxAbyssDepth(evaluated.stats, scenarioId);
    setNewlyUnlockedTruthLevels(
      getNewlyUnlockedTruthLevels(prevScenarioDepth, nextScenarioDepth)
    );
  }, []);

  const transitionVictory = useCallback(
    (sourceRun, nextBattle, nextStats, { lastDamage = 0, delayMs = 0 } = {}) => {
      const finish = () => {
        const nextRun = handleBattleVictory(sourceRun, nextBattle, nextStats, rngRef.current);
        if (nextRun.screen === 'result') {
          finalizeRunRecord(nextRun);
        }
        setRun(nextRun);
      };

      if (!nextBattle.enemy.isBoss) {
        sfx.victory();
        resetCinematics();
        finish();
        return;
      }

      setRun({ ...sourceRun, battle: nextBattle, stats: nextStats });
      startBossFinisher({
        enemyId: nextBattle.enemy.id,
        sprite: nextBattle.enemy.sprite,
        scenarioId: sourceRun.scenarioId || 'elder_spire',
        damage: lastDamage,
        floor: sourceRun.floor,
        delayMs,
        onComplete: finish,
      });
    },
    [finalizeRunRecord, resetCinematics, startBossFinisher]
  );

  const startRun = useCallback(
    ({
      playerName,
      classId,
      colorTheme,
      scenarioId = 'elder_spire',
      abyssDepth = 0,
    }) => {
      sfx.click();
      clearActiveRun();
      const seed = Date.now();
      rngRef.current = createRng(seed + 1);
      setNewlyUnlockedTitles([]);
      setNewlyUnlockedTruthLevels([]);
      setLastRunXp(0);
      resetCinematics();
      const progression = computeProgressionModifiers(classId, lifetimeStats);
      setRun(
        createRun({
          playerName,
          classId,
          colorTheme,
          seed,
          progression,
          scenarioId,
          abyssDepth,
        })
      );
    },
    [resetCinematics, lifetimeStats]
  );

  const resumeRun = useCallback(() => {
    if (!savedRun) return;
    sfx.click();
    rngRef.current = createRng((savedRun.seed || Date.now()) + savedRun.floor);
    setNewlyUnlockedTitles([]);
    setNewlyUnlockedTruthLevels([]);
    resetCinematics();
    setRun(savedRun);
  }, [savedRun, resetCinematics]);

  const discardSave = useCallback(() => {
    sfx.click();
    clearActiveRun();
    setSavedRun(null);
  }, []);

  const returnToTitle = useCallback(() => {
    sfx.click();
    resetCinematics();
    setRun(null);
  }, [resetCinematics]);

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

      const isUltimate = resolved.type === 'ultimate';
      if (isUltimate) {
        sfx.ultimateCast();
        triggerCutIn({
          classId: run.player.classId,
          sprite: run.player.sprite,
          colorTheme: run.player.colorTheme,
          cardId: resolved.id,
          playerName: run.player.name,
        });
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
              ? { text: `+${blockEvent.amount}`, icon: 'shield', tone: 'block' }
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

      if (nextBattle.status === 'defeat') {
        sfx.defeat();
        const nextRun = handleBattleDefeat(run, nextBattle, nextStats);
        finalizeRunRecord(nextRun);
        setRun(nextRun);
        return;
      }

      setRun({ ...run, battle: nextBattle, stats: nextStats });
    },
    [run, triggerCutIn, flashAnim, flashUltimateBanner, transitionVictory, finalizeRunRecord]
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
      enemyPopup: poisonEvent ? { text: `-${poisonEvent.amount}`, icon: 'skull', tone: 'poison' } : null,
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

    setRun({ ...run, battle: nextBattle, stats: nextStats });
  }, [run, flashAnim, flashUltimateBanner, finalizeRunRecord, transitionVictory]);

  const handlePickReward = useCallback(
    (cardId, replaceUid = null) => {
      sfx.click();
      clearUltimateNotice();
      if (cardId) {
        triggerActionFeedback({ kind: 'reward', cardId });
      }
      setRun((prev) => pickRewardCard(prev, cardId, rngRef.current, replaceUid));
    },
    [clearUltimateNotice, triggerActionFeedback]
  );

  const handleCampRest = useCallback(() => {
    sfx.heal();
    if (run?.player) {
      triggerActionFeedback({ kind: 'rest', heal: Math.round(run.player.maxHp * 0.35) });
    }
    setRun((prev) => applyCampRest(prev, rngRef.current));
  }, [run, triggerActionFeedback]);

  const handleCampUpgrade = useCallback(
    (cardUid) => {
      sfx.upgrade();
      const target = run?.deck?.find((c) => c.uid === cardUid);
      if (target) {
        triggerActionFeedback({ kind: 'upgrade', cardId: target.cardId });
      }
      setRun((prev) => applyCampUpgrade(prev, cardUid, rngRef.current));
    },
    [run, triggerActionFeedback]
  );

  const handleCampFuse = useCallback(
    (cardId) => {
      sfx.upgrade();
      triggerActionFeedback({ kind: 'fuse', cardId });
      setRun((prev) => applyCampFuse(prev, cardId));
    },
    [triggerActionFeedback]
  );

  const handleEventChoice = useCallback(
    (choiceId) => {
      sfx.skill();
      if (run?.activeEventId) {
        triggerActionFeedback({ kind: 'event', eventId: run.activeEventId, choiceId });
      }
      setRun((prev) => applyEventChoice(prev, choiceId, rngRef.current));
    },
    [run, triggerActionFeedback]
  );

  const handleOpenCampEvent = useCallback(() => {
    sfx.click();
    setRun((prev) => openStageEvent(prev));
  }, []);

  const handleInterludeChoice = useCallback((choiceId) => {
    if (choiceId) {
      sfx.heal();
    } else {
      sfx.click();
    }
    setRun((prev) => applyInterludeChoice(prev, choiceId));
  }, []);

  const handleEquipTitle = useCallback((titleId) => {
    sfx.click();
    setLifetimeStats((prev) => equipTitle(prev, titleId));
  }, []);

  const handleUpdateLoadout = useCallback((classId, patch) => {
    sfx.click();
    setLifetimeStats((prev) => updateClassLoadout(prev, classId, patch));
  }, []);

  const handleUpdateProfileName = useCallback((profileName) => {
    setLifetimeStats((prev) => updateProfileName(prev, profileName));
  }, []);

  const handleImportStats = useCallback((rawText) => {
    const res = importLifetimeStatsCode(rawText);
    if (res.ok) {
      sfx.upgrade();
      setLifetimeStats(res.stats);
    }
    return res;
  }, []);

  return {
    run,
    savedRun,
    lifetimeStats,
    newlyUnlockedTitles,
    newlyUnlockedTruthLevels,
    lastRunXp,
    cinematics,
    startRun,
    resumeRun,
    discardSave,
    returnToTitle,
    handlePlayCard,
    handleEndTurn,
    handlePickReward,
    handleCampRest,
    handleCampUpgrade,
    handleCampFuse,
    handleEventChoice,
    handleOpenCampEvent,
    handleInterludeChoice,
    handleEquipTitle,
    handleUpdateLoadout,
    handleUpdateProfileName,
    handleImportStats,
  };
}
