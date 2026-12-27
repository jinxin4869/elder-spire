import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import CinematicSceneOverlay from '../src/components/CinematicSceneOverlay.jsx';
import { getInterlude, SCENARIO_INTERLUDES } from '../src/data/interludes.js';
import { SCENARIO_LIST } from '../src/data/scenarios.js';
import { getSpriteFrames, NPC_SPRITES } from '../src/data/sprites.js';
import { createRng } from '../src/engine/rng.js';
import { applyInterludeChoice, createRun, pickRewardCard } from '../src/engine/run.js';
import { t } from '../src/i18n/index.js';

afterEach(() => {
  cleanup();
});

describe('scenario NPC interludes (#98)', () => {
  it('defines 10 valid 16x16 NPC portrait sprites referenced by all 5 scenarios', () => {
    const npcNames = Object.keys(NPC_SPRITES);
    expect(npcNames).toHaveLength(10);

    for (const name of npcNames) {
      const frames = getSpriteFrames(name, 'idle');
      expect(frames).toHaveLength(1);
      expect(frames[0], `${name} height`).toHaveLength(16);
      for (const row of frames[0]) {
        expect(row, `${name} width`).toHaveLength(16);
      }
    }

    const usedSprites = new Set();
    for (const scenario of SCENARIO_LIST) {
      for (const slot of ['after_stage1', 'after_stage2']) {
        const interlude = getInterlude(scenario.id, slot);
        expect(interlude, `${scenario.id}.${slot}`).toBeTruthy();
        expect(NPC_SPRITES[interlude.npcSprite]).toBeDefined();
        usedSprites.add(interlude.npcSprite);
      }
    }
    expect(usedSprites.size).toBe(10);
  });

  it('provides complete JP and EN dialogues and aid choices for all 5 scenarios x 2 stages', () => {
    for (const scenario of SCENARIO_LIST) {
      expect(SCENARIO_INTERLUDES[scenario.id]).toBeDefined();
      for (const slot of ['after_stage1', 'after_stage2']) {
        for (const lang of ['ja', 'en']) {
          const base = `cinema.interludes.${scenario.id}.${slot}`;
          for (const key of ['speaker', 'location', 'p1', 'p2', 'choices.aid_ward', 'choices.aid_insight']) {
            const fullKey = `${base}.${key}`;
            const text = t(lang, fullKey);
            expect(text, `${lang}:${fullKey}`).not.toBe(fullKey);
            expect(text.length, `${lang}:${fullKey}`).toBeGreaterThan(2);
          }
        }
      }
    }
  });

  it('triggers pendingInterlude on 5F->6F and 10F->11F in Normal mode, but skips Daily Abyss', () => {
    const rng = createRng(42);
    const normalRun = createRun({
      playerName: 'Seeker',
      classId: 'warrior',
      scenarioId: 'mountains_of_madness',
      seed: 42,
    });

    // Floor 1 -> 2 does NOT trigger interlude
    const floor2 = pickRewardCard({ ...normalRun, floor: 1, screen: 'reward' }, null, rng);
    expect(floor2.floor).toBe(2);
    expect(floor2.pendingInterlude).toBeNull();

    // Floor 5 -> 6 triggers after_stage1
    const floor6 = pickRewardCard({ ...normalRun, floor: 5, screen: 'reward' }, null, rng);
    expect(floor6.floor).toBe(6);
    expect(floor6.screen).toBe('battle');
    expect(floor6.pendingInterlude).toBe('after_stage1');

    // Floor 10 -> 11 triggers after_stage2
    const floor11 = pickRewardCard({ ...normalRun, floor: 10, screen: 'reward' }, null, rng);
    expect(floor11.floor).toBe(11);
    expect(floor11.screen).toBe('battle');
    expect(floor11.pendingInterlude).toBe('after_stage2');

    // Daily Abyss skips interludes so daily runs stay fast and standardized
    const dailyRun = createRun({
      playerName: 'DailyRunner',
      classId: 'warrior',
      mode: 'daily',
      dailyKey: '2026-12-28',
      seed: 77,
    });
    const dailyFloor6 = pickRewardCard({ ...dailyRun, floor: 5, screen: 'reward' }, null, rng);
    expect(dailyFloor6.floor).toBe(6);
    expect(dailyFloor6.pendingInterlude).toBeNull();
  });

  it('applies aid_ward, aid_insight, and Skip cleanly to both run.player and battle.player', () => {
    const rng = createRng(108);
    const baseRun = createRun({
      playerName: 'Investigator',
      classId: 'occultist',
      scenarioId: 'dunwich_horror',
      seed: 108,
    });
    const woundedRun = {
      ...baseRun,
      floor: 5,
      screen: 'reward',
      player: { ...baseRun.player, hp: 20, sanity: 70, awakening: 10 },
    };
    const floor6 = pickRewardCard(woundedRun, null, rng);
    expect(floor6.pendingInterlude).toBe('after_stage1');

    // Aid Ward: +6 HP / +8 SAN
    const afterWard = applyInterludeChoice(floor6, 'aid_ward');
    expect(afterWard.pendingInterlude).toBeNull();
    expect(afterWard.player.hp).toBe(26);
    expect(afterWard.player.sanity).toBe(78);
    expect(afterWard.battle.player.hp).toBe(26);
    expect(afterWard.battle.player.sanity).toBe(78);

    // Aid Insight: +20 Awakening
    const afterInsight = applyInterludeChoice(floor6, 'aid_insight');
    expect(afterInsight.pendingInterlude).toBeNull();
    expect(afterInsight.player.awakening).toBe(30);
    expect(afterInsight.battle.player.awakening).toBe(30);

    // Skip (null): clears pendingInterlude without changing stats
    const afterSkip = applyInterludeChoice(floor6, null);
    expect(afterSkip.pendingInterlude).toBeNull();
    expect(afterSkip.player.hp).toBe(20);
    expect(afterSkip.player.sanity).toBe(70);
    expect(afterSkip.player.awakening).toBe(10);
  });

  it('renders NPC portrait, dialogue pages, and aid choice buttons inside CinematicSceneOverlay', () => {
    const onChoose = vi.fn();
    const onComplete = vi.fn();

    render(
      <CinematicSceneOverlay
        lang="ja"
        scenarioId="dream_quest_kadath"
        mood="opening"
        kicker={t('ja', 'cinema.interludeStage1Kicker')}
        locationTitle={t('ja', 'cinema.interludes.dream_quest_kadath.after_stage1.location')}
        portraitSprite="npc_ulthar_cat"
        speakerName={t('ja', 'cinema.interludes.dream_quest_kadath.after_stage1.speaker')}
        pages={[
          t('ja', 'cinema.interludes.dream_quest_kadath.after_stage1.p1'),
          t('ja', 'cinema.interludes.dream_quest_kadath.after_stage1.p2'),
        ]}
        choices={[
          {
            id: 'aid_ward',
            label: t('ja', 'cinema.interludes.dream_quest_kadath.after_stage1.choices.aid_ward'),
            effect: t('ja', 'cinema.interludeEffectWard', { hp: 6, san: 8 }),
          },
          {
            id: 'aid_insight',
            label: t('ja', 'cinema.interludes.dream_quest_kadath.after_stage1.choices.aid_insight'),
            effect: t('ja', 'cinema.interludeEffectInsight', { awakening: 20 }),
          },
        ]}
        onChoose={onChoose}
        onComplete={onComplete}
      />
    );

    expect(screen.getByText('ウルタールの黒猫長老')).toBeInTheDocument();
    expect(screen.getByText(/見事だ、夢見人よ/)).toBeInTheDocument();

    // Advance from Page 1 -> Page 2 to reveal aid choices
    fireEvent.click(screen.getByRole('button', { name: '次へ' }));
    const insightBtn = screen.getByRole('button', { name: /猫族が知る月獣の弱点を教わる/ });
    fireEvent.click(insightBtn);
    expect(onChoose).toHaveBeenCalledWith('aid_insight');

    // 1-click Skip button calls onComplete
    fireEvent.click(screen.getByRole('button', { name: 'スキップ' }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});
