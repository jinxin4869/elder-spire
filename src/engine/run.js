import { CLASSES } from '../data/classes.js';
import { getEventForStage } from '../data/events.js';
import { DEFAULT_PALETTE_ID } from '../data/palettes.js';
import { RELIC_IDS, RELICS } from '../data/relics.js';
import { getFloorType, getStageForFloor, TOTAL_FLOORS } from '../data/stages.js';
import { createBattleState, MAX_SANITY } from './combat.js';
import {
  createCardInstance,
  createStarterDeck,
  generateDraftChoices,
  upgradeDeckCard,
} from './deck.js';
import { resolveStoryEventChoice } from './events.js';
import { createRng, pickRandom } from './rng.js';
import { createRunStats } from './stats.js';

export function selectEnemyForFloor(floor, rng = Math.random) {
  const stage = getStageForFloor(floor);
  if (getFloorType(floor) === 'boss') {
    return stage.bossId;
  }
  return pickRandom(stage.enemyPool, rng);
}

export function createRun({
  playerName,
  classId,
  colorTheme = DEFAULT_PALETTE_ID,
  mode = 'normal',
  dailyKey = null,
  seed = Date.now(),
}) {
  const cls = CLASSES[classId];
  if (!cls) {
    throw new Error(`Unknown classId: ${classId}`);
  }

  const rng = createRng(seed);
  const deck = createStarterDeck(classId);
  const player = {
    name: playerName?.trim() || '',
    classId,
    sprite: cls.sprite,
    colorTheme,
    hp: cls.maxHp,
    maxHp: cls.maxHp,
    maxEnergy: cls.baseEnergy,
    handSize: cls.handSize,
    awakening: 0,
    sanity: MAX_SANITY,
    relics: [],
  };

  const enemyId = selectEnemyForFloor(1, rng);
  const battle = createBattleState({ player, deck, enemyId, rng });

  return {
    seed,
    mode,
    dailyKey,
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
  let updatedPlayer = syncPlayerFromBattle(run, battle);

  // Apply post-battle victory relics (e.g., Miskatonic Lantern)
  for (const relicId of updatedPlayer.relics || []) {
    const relic = RELICS[relicId];
    if (!relic) continue;
    if (relic.victoryHeal) {
      updatedPlayer = {
        ...updatedPlayer,
        hp: Math.min(updatedPlayer.maxHp, updatedPlayer.hp + relic.victoryHeal),
      };
    }
    if (relic.victorySanity) {
      updatedPlayer = {
        ...updatedPlayer,
        sanity: Math.min(MAX_SANITY, (updatedPlayer.sanity ?? MAX_SANITY) + relic.victorySanity),
      };
    }
  }

  // Final boss on 15F defeated
  if (run.floor >= TOTAL_FLOORS) {
    return {
      ...run,
      screen: 'result',
      outcome: 'victory',
      player: updatedPlayer,
      battle,
      stats,
      rewardChoices: [],
      stageClearHeal: 0,
      newRelicId: null,
    };
  }

  let stageClearHeal = 0;
  let newRelicId = null;
  let healedPlayer = updatedPlayer;

  // Stage Boss clear restores 25% max HP and grants a new Mythos Relic
  if (getFloorType(run.floor) === 'boss') {
    const healAmount = Math.round(updatedPlayer.maxHp * 0.25);
    const nextHp = Math.min(updatedPlayer.maxHp, updatedPlayer.hp + healAmount);
    stageClearHeal = nextHp - updatedPlayer.hp;

    const owned = new Set(updatedPlayer.relics || []);
    const availableRelics = RELIC_IDS.filter((id) => !owned.has(id));
    newRelicId = pickRandom(availableRelics, rng) || null;

    healedPlayer = {
      ...updatedPlayer,
      hp: nextHp,
      relics: newRelicId ? [...(updatedPlayer.relics || []), newRelicId] : updatedPlayer.relics || [],
    };
  }

  const rewardChoices = generateDraftChoices(updatedPlayer.classId, rng, 3);

  return {
    ...run,
    screen: 'reward',
    player: healedPlayer,
    battle,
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
    player: syncPlayerFromBattle(run, battle),
    battle,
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
      rewardChoices: [],
      stageClearHeal: 0,
    };
  }

  if (floorType === 'event') {
    const stage = getStageForFloor(nextFloor);
    const eventDef = getEventForStage(stage.id);
    return {
      ...run,
      floor: nextFloor,
      screen: 'event',
      battle: null,
      activeEventId: eventDef.id,
      rewardChoices: [],
      stageClearHeal: 0,
    };
  }

  const enemyId = selectEnemyForFloor(nextFloor, rng);
  const battle = createBattleState({
    player: run.player,
    deck: run.deck,
    enemyId,
    rng,
  });

  return {
    ...run,
    floor: nextFloor,
    screen: 'battle',
    battle,
    activeEventId: null,
    rewardChoices: [],
    stageClearHeal: 0,
  };
}

export function applyEventChoice(run, choiceId, rng = Math.random) {
  const eventId = run.activeEventId || getEventForStage(getStageForFloor(run.floor).id).id;
  const { run: updatedRun } = resolveStoryEventChoice(run, eventId, choiceId, rng);
  return advanceToFloor(updatedRun, run.floor + 1, rng);
}

export function openStageEvent(run) {
  const stage = getStageForFloor(run.floor);
  const eventDef = getEventForStage(stage.id);
  return {
    ...run,
    screen: 'event',
    activeEventId: eventDef.id,
  };
}

export function pickRewardCard(run, cardIdOrNull, rng = Math.random) {
  const nextDeck = cardIdOrNull
    ? [...run.deck, createCardInstance(cardIdOrNull, false)]
    : run.deck;

  return advanceToFloor({ ...run, deck: nextDeck }, run.floor + 1, rng);
}

export function applyCampRest(run, rng = Math.random) {
  const healAmount = Math.round(run.player.maxHp * 0.35);
  const nextPlayer = {
    ...run.player,
    hp: Math.min(run.player.maxHp, run.player.hp + healAmount),
    sanity: Math.min(MAX_SANITY, (run.player.sanity ?? MAX_SANITY) + 25),
  };
  return advanceToFloor({ ...run, player: nextPlayer }, run.floor + 1, rng);
}

export function applyCampUpgrade(run, cardUid, rng = Math.random) {
  const nextDeck = upgradeDeckCard(run.deck, cardUid);
  return advanceToFloor({ ...run, deck: nextDeck }, run.floor + 1, rng);
}
