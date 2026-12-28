import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import TitlesModal from '../src/components/TitlesModal.jsx';
import { TITLES } from '../src/data/titles.js';
import { createEmptyLifetimeStats } from '../src/engine/stats.js';
import { applyTitleEvaluation, equipTitle } from '../src/engine/titles.js';
import { t } from '../src/i18n/index.js';

describe('Titles & achievements system', () => {
  it('unlocks titles accurately when conditions are met and reports newly unlocked diff', () => {
    const base = createEmptyLifetimeStats();
    const first = applyTitleEvaluation({
      ...base,
      bestFloor: 15,
      totalClears: 5,
      maxBlockEver: 34,
      totalUltimates: 6,
      classClears: { warrior: 2, occultist: 2, warden: 1, heretic: 1, detective: 1 },
      discoveredCards: Array.from({ length: 26 }, (_, i) => `c${i}`),
      unlockedEndings: ['lucid_dawn', 'frayed_whisper', 'madness_ascension'],
      scenarioEndings: {
        elder_spire: ['lucid_dawn', 'frayed_whisper'],
        mountains_of_madness: ['lucid_dawn', 'madness_ascension'],
        dunwich_horror: ['lucid_dawn', 'frayed_whisper'],
        haunter_of_the_dark: ['lucid_dawn', 'frayed_whisper'],
        dream_quest_kadath: ['lucid_dawn', 'madness_ascension'],
      },
    });

    expect(first.newlyUnlocked).toHaveLength(TITLES.length);
    expect(first.stats.equippedTitle).toBe(first.newlyUnlocked[0]);

    // Second evaluation yields no duplicate unlocks
    const second = applyTitleEvaluation(first.stats);
    expect(second.newlyUnlocked).toHaveLength(0);
  });

  it('allows equipping unlocked titles and rejects locked ones', () => {
    const stats = {
      ...createEmptyLifetimeStats(),
      unlockedTitles: ['abyss_witness'],
      equippedTitle: null,
    };
    expect(equipTitle(stats, 'elder_banisher').equippedTitle).toBeNull();
    const equipped = equipTitle(stats, 'abyss_witness');
    expect(equipped.equippedTitle).toBe('abyss_witness');
  });

  it('has JP/EN translations for all titles and renders interactive equip button in modal', () => {
    for (const item of TITLES) {
      expect(t('ja', `titles.${item.id}.name`)).not.toBe(`titles.${item.id}.name`);
      expect(t('en', `titles.${item.id}.name`)).not.toBe(`titles.${item.id}.name`);
    }

    const onEquip = vi.fn();
    render(
      <TitlesModal
        lang="ja"
        lifetimeStats={{
          ...createEmptyLifetimeStats(),
          unlockedTitles: ['abyss_witness'],
          equippedTitle: null,
        }}
        onEquip={onEquip}
        onClose={vi.fn()}
      />
    );

    expect(screen.getByText('深淵の目撃者')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '装備する' }));
    expect(onEquip).toHaveBeenCalledWith('abyss_witness');
  });
});
