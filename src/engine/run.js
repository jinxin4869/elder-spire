import { CLASSES } from '../data/classes.js';
import { getInterlude } from '../data/interludes.js';
import { DEFAULT_PALETTE_ID } from '../data/palettes.js';
import {
  DEFAULT_SCENARIO_ID,
  getEventIdForScenarioStage,
  getScenario,
  getStageForScenarioFloor,
} from '../data/scenarios.js';
import { getFloorType, TOTAL_FLOORS } from '../data/stages.js';
import { clampAbyssDepth } from './ascension.js';
import { createBattleState } from './combat.js';
import { applyVictoryRelics, pickBossDropRelic } from './relics.js';
import { MAX_SANITY, restoreSanity } from './sanity.js';
import {
  addOrReplaceDeckCard,
  createCardInstance,
  createStarterDeck,
  fuseDeckCards,
  generateDraftChoices,
  upgradeDeckCard,
} from './deck.js';
import { resolveStoryEventChoice } from './events.js';
import { createRng, pickRandom } from './rng.js';
import { createRunStats } from './stats.js';

export function selectEnemyForFloor(floor, rng = Math.random, scenarioId = DEFAULT_SCENARIO_ID) {
  const stage = getStageForScenarioFloor(scenarioId, floor);
  if (getFloorType(floor) === 'boss') {
    return stage.bossId;
  }
  return pickRandom(stage.enemyPool, rng);
}

export function createRun({
  playerName,
  classId,
  colorTheme = DEFAULT_PALETTE_ID,
  seed = Date.now(),
  progression = null,
  scenarioId = DEFAULT_SCENARIO_ID,
  abyssDepth = 0,
}) {
  const cls = CLASSES[classId];
  if (!cls) {
    throw new Error(`Unknown classId: ${classId}`);
  }
  const resolvedScenarioId = getScenario(scenarioId).id;
  const resolvedDepth = clampAbyssDepth(abyssDepth);

  const rng = createRng(seed);
  let deck = createStarterDeck(classId);

  // Apply meta-progression loadout & rank perks
  let upgradedTargetIdx = 0;
  if (progression?.starterSwapCardId) {
    const swapIdx = deck.findIndex((c) => c.cardId === progression.replaceTargetCardId);
    if (swapIdx !== -1) {
      deck = [...deck];
      deck[swapIdx] = createCardInstance(progression.starterSwapCardId, false);
      upgradedTargetIdx = swapIdx;
    }
  }

  // Rank 6 (Depth Lv5 Truth Reward): start the expedition with 1 pre-upgraded (+) card
  if (progression?.starterUpgradeBonus && deck[upgradedTargetIdx]) {
    deck = upgradeDeckCard(deck, deck[upgradedTargetIdx].uid);
  }

  const maxHp = cls.maxHp + (progression?.bonusMaxHp || 0);
  const startRelics = Array.isArray(progression?.startingRelicIds)
    ? [...progression.startingRelicIds]
    : progression?.startingRelicId
      ? [progression.startingRelicId]
      : [];
  const startAwakening = progression?.bonusAwakening || 0;

  const player = {
    name: playerName?.trim() || '',
    classId,
    sprite: cls.sprite,
    colorTheme,
    hp: maxHp,
    maxHp,
    maxEnergy: cls.baseEnergy,
    handSize: cls.handSize,
    awakening: startAwakening,
    sanity: MAX_SANITY,
    relics: startRelics,
  };

  const enemyId = selectEnemyForFloor(1, rng, resolvedScenarioId);
  const battle = createBattleState({
    player,
    deck,
    enemyId,
    rng,
    abyssDepth: resolvedDepth,
  });

  return {
    seed,
    scenarioId: resolvedScenarioId,
    abyssDepth: resolvedDepth,
    screen: 'battle',
    outcome: null,
    floor: 1,
    player,
    deck,
    battle,
    stats: createRunStats(),
    rewardChoices: [],
    stageClearHeal: 0,
  };
}

export function syncPlayerFromBattle(run, battle) {
  return {
    ...run.player,
    hp: battle.player.hp,
    awakening: battle.player.awakening,
    sanity: battle.player.sanity ?? run.player.sanity ?? MAX_SANITY,
    relics: battle.player.relics || run.player.relics || [],
  };
}

export function handleBattleVictory(run, battle, stats, rng = Math.random) {
  const updatedPlayer = applyVictoryRelics(syncPlayerFromBattle(run, battle));

  // Final boss on 15F defeated
  if (run.floor >= TOTAL_FLOORS) {
    return {
      ...run,
      screen: 'result',
      outcome: 'victory',
      player: updatedPlayer,
      battle: null,
      stats,
      rewardChoices: [],
      stageClearHeal: 0,
      newRelicId: null,
    };
  }

  let stageClearHeal = 0;
  let newRelicId = null;
  // Carry over half of the remaining Awakening Gauge into the next encounter
  let healedPlayer = {
    ...updatedPlayer,
    awakening: Math.floor((updatedPlayer.awakening || 0) / 2),
  };

  // Stage Boss clear restores 25% max HP and grants a new Mythos Relic
  if (getFloorType(run.floor) === 'boss') {
    const healAmount = Math.round(healedPlayer.maxHp * 0.25);
    const nextHp = Math.min(healedPlayer.maxHp, healedPlayer.hp + healAmount);
    stageClearHeal = nextHp - healedPlayer.hp;

    newRelicId = pickBossDropRelic(healedPlayer.relics, run.scenarioId, rng);

    healedPlayer = {
      ...healedPlayer,
      hp: nextHp,
      relics: newRelicId ? [...(healedPlayer.relics || []), newRelicId] : healedPlayer.relics || [],
    };
  }

  const rewardChoices = generateDraftChoices(updatedPlayer.classId, rng, 3);

  return {
    ...run,
    screen: 'reward',
    player: healedPlayer,
    battle: null,
    stats,
    rewardChoices,
    stageClearHeal,
    newRelicId,
  };
}

export function handleBattleDefeat(run, battle, stats) {
  return {
    ...run,
    screen: 'result',
    outcome: 'defeat',
    defeatReason: battle.defeatReason || 'hp',
    player: syncPlayerFromBattle(run, battle),
    battle: null,
    stats,
  };
}

function advanceToFloor(run, nextFloor, rng = Math.random) {
  const floorType = getFloorType(nextFloor);

  if (floorType === 'camp') {
    return {
      ...run,
      floor: nextFloor,
      screen: 'camp',
      battle: null,
      activeEventId: null,
      campFused: false,
      rewardChoices: [],
      stageClearHeal: 0,
    };
  }

  if (floorType === 'event') {
    const stage = getStageForScenarioFloor(run.scenarioId, nextFloor);
    const eventId = getEventIdForScenarioStage(run.scenarioId, stage.id);
    return {
      ...run,
      floor: nextFloor,
      screen: 'event',
      battle: null,
      activeEventId: eventId,
      rewardChoices: [],
      stageClearHeal: 0,
    };
  }

  const enemyId = selectEnemyForFloor(nextFloor, rng, run.scenarioId);
  const battle = createBattleState({
    player: run.player,
    deck: run.deck,
    enemyId,
    rng,
    abyssDepth: run.abyssDepth || 0,
  });

  return {
    ...run,
    floor: nextFloor,
    screen: 'battle',
    battle,
    activeEventId: null,
    pendingInterlude: null,
    rewardChoices: [],
    stageClearHeal: 0,
  };
}

export function applyEventChoice(run, choiceId, rng = Math.random) {
  const stage = getStageForScenarioFloor(run.scenarioId, run.floor);
  const eventId = run.activeEventId || getEventIdForScenarioStage(run.scenarioId, stage.id);
  const { run: updatedRun } = resolveStoryEventChoice(run, eventId, choiceId, rng);
  return advanceToFloor(updatedRun, run.floor + 1, rng);
}

export function openStageEvent(run) {
  const stage = getStageForScenarioFloor(run.scenarioId, run.floor);
  const eventId = getEventIdForScenarioStage(run.scenarioId, stage.id);
  return {
    ...run,
    screen: 'event',
    activeEventId: eventId,
  };
}

export function pickRewardCard(run, cardIdOrNull, rng = Math.random, replaceUid = null) {
  const nextDeck = cardIdOrNull
    ? addOrReplaceDeckCard(run.deck, cardIdOrNull, replaceUid)
    : run.deck;

  const nextRun = advanceToFloor({ ...run, deck: nextDeck }, run.floor + 1, rng);

  // Trigger Scenario NPC Interlude between Stage 1->2 (5F->6F) and Stage 2->3 (10F->11F)
  if (run.floor === 5 || run.floor === 10) {
    return {
      ...nextRun,
      pendingInterlude: run.floor === 5 ? 'after_stage1' : 'after_stage2',
    };
  }

  return nextRun;
}

/**
 * Resolves a Stage-transition Scenario NPC Interlude aid choice (or null for Skip).
 * Applies any HP / SAN / Awakening aid to both run.player and active battle.player.
 */
export function applyInterludeChoice(run, choiceId) {
  if (!run?.pendingInterlude) return run;

  const interlude = getInterlude(run.scenarioId, run.pendingInterlude);
  const choice = choiceId ? interlude?.choices?.find((c) => c.id === choiceId) : null;

  if (!choice) {
    return {
      ...run,
      pendingInterlude: null,
    };
  }

  const nextHp = Math.min(run.player.maxHp, run.player.hp + (choice.hpDelta || 0));
  const nextSanity = restoreSanity(run.player.sanity, choice.sanDelta || 0);
  const nextAwakening = Math.min(100, (run.player.awakening || 0) + (choice.awakeningDelta || 0));

  const nextPlayer = {
    ...run.player,
    hp: nextHp,
    sanity: nextSanity,
    awakening: nextAwakening,
  };

  const nextBattle = run.battle
    ? {
        ...run.battle,
        player: {
          ...run.battle.player,
          hp: Math.min(run.battle.player.maxHp, run.battle.player.hp + (choice.hpDelta || 0)),
          sanity: restoreSanity(run.battle.player.sanity, choice.sanDelta || 0),
          awakening: Math.min(
            100,
            (run.battle.player.awakening || 0) + (choice.awakeningDelta || 0)
          ),
        },
      }
    : run.battle;

  return {
    ...run,
    player: nextPlayer,
    battle: nextBattle,
    pendingInterlude: null,
  };
}

export function applyCampRest(run, rng = Math.random) {
  const healAmount = Math.round(run.player.maxHp * 0.35);
  const nextPlayer = {
    ...run.player,
    hp: Math.min(run.player.maxHp, run.player.hp + healAmount),
    sanity: restoreSanity(run.player.sanity, 25),
  };
  return advanceToFloor({ ...run, player: nextPlayer }, run.floor + 1, rng);
}

export function applyCampUpgrade(run, cardUid, rng = Math.random) {
  const nextDeck = upgradeDeckCard(run.deck, cardUid);
  return advanceToFloor({ ...run, deck: nextDeck }, run.floor + 1, rng);
}

/**
 * Option B Rune Fusion: merges 2 duplicate cards inside Camp (once per camp)
 * WITHOUT consuming the player's primary Rest / Upgrade / Event action.
 */
export function applyCampFuse(run, cardId) {
  if (run.screen !== 'camp' || run.campFused) return run;
  const nextDeck = fuseDeckCards(run.deck, cardId);
  if (nextDeck.length === run.deck.length) return run;
  return {
    ...run,
    deck: nextDeck,
    campFused: true,
  };
}
