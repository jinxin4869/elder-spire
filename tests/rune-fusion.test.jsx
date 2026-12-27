import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CampScreen from '../src/components/CampScreen.jsx';
import { FUSION_ALT_BLOCK_BONUS, resolveCard } from '../src/data/cards.js';
import { createCardInstance, fuseDeckCards, getFusableCardGroups } from '../src/engine/deck.js';
import { applyCampFuse, createRun } from '../src/engine/run.js';

describe('Camp Rune Fusion (Option B: separate slot, 1 per camp)', () => {
  it('reduces cost by 1 on normal duplicates, preserves upgrades, and guards 0-cost/draw-energy loops', () => {
    const strike1 = createCardInstance('strike', true);
    const strike2 = createCardInstance('strike', false);
    const dagger1 = createCardInstance('silver_dagger', false);
    const dagger2 = createCardInstance('silver_dagger', false);
    const ritual1 = createCardInstance('lunar_ritual', false);
    const ritual2 = createCardInstance('lunar_ritual', false);

    const deck = [strike1, strike2, dagger1, dagger2, ritual1, ritual2];
    const groups = getFusableCardGroups(deck);
    expect(groups).toHaveLength(3);

    // 1. Fuse Strike+ & Strike -> 1 Strike+ ★ with Cost 0 (1 -> 0) and upgraded preserved
    const afterStrike = fuseDeckCards(deck, 'strike');
    expect(afterStrike).toHaveLength(5);
    const fusedStrike = afterStrike.find((c) => c.cardId === 'strike');
    expect(fusedStrike.fused).toBe(true);
    expect(fusedStrike.upgraded).toBe(true);
    const resolvedStrike = resolveCard(fusedStrike);
    expect(resolvedStrike.cost).toBe(0);
    expect(resolvedStrike.effects.damage).toBe(9);
    expect(resolvedStrike.fusionBonusKind).toBe('cost');

    // 2. Fuse 0-cost Silver Dagger -> gets +4 Block instead of negative cost
    const afterDagger = fuseDeckCards(afterStrike, 'silver_dagger');
    const resolvedDagger = resolveCard(afterDagger.find((c) => c.cardId === 'silver_dagger'));
    expect(resolvedDagger.cost).toBe(0);
    expect(resolvedDagger.effects.block).toBe(FUSION_ALT_BLOCK_BONUS);
    expect(resolvedDagger.fusionBonusKind).toBe('block');

    // 3. Fuse draw+energy Lunar Ritual -> guarded from 0-cost infinite loop, gains +4 Block
    const afterRitual = fuseDeckCards(afterDagger, 'lunar_ritual');
    const resolvedRitual = resolveCard(afterRitual.find((c) => c.cardId === 'lunar_ritual'));
    expect(resolvedRitual.cost).toBe(1);
    expect(resolvedRitual.effects.block).toBe(FUSION_ALT_BLOCK_BONUS);
    expect(resolvedRitual.fusionBonusKind).toBe('block');
  });

  it('allows fusing once per camp without consuming Rest/Upgrade and updates CampScreen UI', () => {
    const base = createRun({ playerName: 'Alchemist', classId: 'warrior', seed: 123 });
    const campRun = { ...base, floor: 3, screen: 'camp', battle: null, campFused: false };

    // Engine: Option B keeps screen === 'camp' and sets campFused = true
    const afterFuse = applyCampFuse(campRun, 'strike');
    expect(afterFuse.screen).toBe('camp');
    expect(afterFuse.campFused).toBe(true);
    expect(afterFuse.deck).toHaveLength(campRun.deck.length - 1);

    // Second fuse attempt in the same camp is ignored
    const secondAttempt = applyCampFuse(afterFuse, 'guard');
    expect(secondAttempt.deck).toHaveLength(afterFuse.deck.length);

    // UI flow in CampScreen
    const onFuse = vi.fn();
    const onRest = vi.fn();
    const { rerender } = render(
      <CampScreen
        lang="ja"
        run={campRun}
        onRest={onRest}
        onUpgrade={vi.fn()}
        onFuse={onFuse}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /ルーンを融合する/ }));
    expect(screen.getByText('融合する同名カード（2枚→1枚）を選択')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /2枚を融合する/ }));
    expect(onFuse).toHaveBeenCalledWith('strike');

    // After fusion completes, CampScreen still allows Rest / Upgrade while fusion button is disabled
    rerender(
      <CampScreen
        lang="ja"
        run={afterFuse}
        onRest={onRest}
        onUpgrade={vi.fn()}
        onFuse={onFuse}
      />
    );
    expect(screen.getByRole('button', { name: /融合済み/ })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: /休息する/ }));
    expect(onRest).toHaveBeenCalledTimes(1);
  });
});
