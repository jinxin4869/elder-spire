import { useCallback, useEffect, useRef, useState } from 'react';
import { sfx } from '../audio/sfx.js';

export const IDLE_ANIM = {
  playerAnim: 'idle',
  enemyAnim: 'idle',
  playerPopup: null,
  enemyPopup: null,
  vfx: [],
  shake: false,
  slowMo: false,
};

/**
 * Centralizes battle animations, ultimate cut-ins, boss intros, and slow-mo boss finishers
 * with guaranteed unmount cleanup for all timers.
 */
export function useBattleCinematics(run) {
  const [animState, setAnimState] = useState(IDLE_ANIM);
  const [ultimateNotice, setUltimateNotice] = useState(null);
  const [cutIn, setCutIn] = useState(null);
  const [bossIntro, setBossIntro] = useState(null);
  const [bossFinisher, setBossFinisher] = useState(null);

  const animTimerRef = useRef(null);
  const ultTimerRef = useRef(null);
  const cutInTimerRef = useRef(null);
  const victoryTimerRef = useRef(null);
  const finisherCallbackRef = useRef(null);
  const shownBossIntroRef = useRef(null);

  const clearAllTimers = useCallback(() => {
    if (animTimerRef.current) clearTimeout(animTimerRef.current);
    if (ultTimerRef.current) clearTimeout(ultTimerRef.current);
    if (cutInTimerRef.current) clearTimeout(cutInTimerRef.current);
    if (victoryTimerRef.current) clearTimeout(victoryTimerRef.current);
  }, []);

  useEffect(() => clearAllTimers, [clearAllTimers]);

  const flashAnim = useCallback((nextAnim, durationMs = 480) => {
    if (animTimerRef.current) clearTimeout(animTimerRef.current);
    setAnimState({ ...IDLE_ANIM, ...nextAnim });
    animTimerRef.current = setTimeout(() => {
      setAnimState(IDLE_ANIM);
    }, durationMs);
  }, []);

  // Trigger dramatic boss entrance once per boss encounter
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
      scenarioId: run.scenarioId || 'elder_spire',
      isFinalBoss: run.floor >= 15,
    });
  }, [run]);

  const dismissBossIntro = useCallback(() => {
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

  const triggerCutIn = useCallback((payload) => {
    if (cutInTimerRef.current) clearTimeout(cutInTimerRef.current);
    setCutIn(payload);
    cutInTimerRef.current = setTimeout(() => {
      setCutIn(null);
    }, 960);
  }, []);

  const startBossFinisher = useCallback(
    ({
      enemyId,
      sprite,
      scenarioId = 'elder_spire',
      damage,
      floor,
      delayMs = 0,
      onComplete,
    }) => {
      if (victoryTimerRef.current) clearTimeout(victoryTimerRef.current);
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
      finisherCallbackRef.current = onComplete;

      const launch = () => {
        sfx.bossFinisher();
        setAnimState((prev) => ({
          ...prev,
          enemyAnim: 'dissolve-slow',
          shake: true,
          slowMo: true,
        }));
        setBossFinisher({
          enemyId,
          sprite,
          scenarioId,
          damage,
          floor,
          isFinalBoss: floor >= 15,
        });
      };

      if (delayMs > 0) {
        victoryTimerRef.current = setTimeout(launch, delayMs);
      } else {
        launch();
      }
    },
    []
  );

  const completeBossFinisher = useCallback(() => {
    const callback = finisherCallbackRef.current;
    if (!callback) return;
    finisherCallbackRef.current = null;
    if (victoryTimerRef.current) clearTimeout(victoryTimerRef.current);
    setBossFinisher(null);
    setAnimState(IDLE_ANIM);
    callback();
  }, []);

  const resetCinematics = useCallback(() => {
    clearAllTimers();
    finisherCallbackRef.current = null;
    setAnimState(IDLE_ANIM);
    setUltimateNotice(null);
    setCutIn(null);
    setBossIntro(null);
    setBossFinisher(null);
  }, [clearAllTimers]);

  return {
    animState,
    ultimateNotice,
    cutIn,
    bossIntro,
    bossFinisher,
    flashAnim,
    flashUltimateBanner,
    triggerCutIn,
    dismissBossIntro,
    startBossFinisher,
    completeBossFinisher,
    resetCinematics,
    clearUltimateNotice: () => setUltimateNotice(null),
  };
}
