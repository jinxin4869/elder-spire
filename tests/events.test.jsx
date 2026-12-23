import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import EventScreen from '../src/components/EventScreen.jsx';
import { STORY_EVENTS } from '../src/data/events.js';
import { resolveStoryEventChoice } from '../src/engine/events.js';
import { createRng } from '../src/engine/rng.js';
import { applyEventChoice, createRun } from '../src/engine/run.js';
import { t } from '../src/i18n/index.js';

describe('Cthulhu Mythos story events', () => {
  it('resolves HP cost, rare card grant, awakening boost, upgrade, and deck thinning', () => {
    const rng = createRng(77);
    const run = createRun({ playerName: 'Carter', classId: 'occultist', seed: 77 });

    const prayed = resolveStoryEventChoice(run, 'drowned_altar', 'pray', rng);
    expect(prayed.run.player.hp).toBe(run.player.hp - 6);
    expect(prayed.run.deck).toHaveLength(run.deck.length + 1);
    expect(prayed.summary.addedCardId).not.toBeNull();

    const meditated = resolveStoryEventChoice(run, 'drowned_altar', 'meditate', rng);
    expect(meditated.run.player.awakening).toBe(40);

    const burned = resolveStoryEventChoice(run, 'necronomicon_fragment', 'burn', rng);
    expect(burned.run.deck).toHaveLength(run.deck.length - 1);
    expect(burned.summary.removedCardId).not.toBeNull();

    const fortified = resolveStoryEventChoice(run, 'whispering_stars', 'fortify', rng);
    expect(fortified.run.deck.some((c) => c.upgraded)).toBe(true);
  });

  it('advances to next floor combat after resolving a story event on floor 7', () => {
    const rng = createRng(88);
    const run = createRun({ playerName: 'Seeker', classId: 'warrior', seed: 88 });
    const next = applyEventChoice(
      { ...run, floor: 7, screen: 'event', activeEventId: 'necronomicon_fragment' },
      'seal',
      rng
    );
    expect(next.floor).toBe(8);
    expect(next.screen).toBe('camp');
  });

  it('has JP/EN translations for all story events and triggers choice callback in UI', () => {
    for (const ev of Object.values(STORY_EVENTS)) {
      for (const lang of ['ja', 'en']) {
        expect(t(lang, `events.${ev.id}.title`)).not.toBe(`events.${ev.id}.title`);
        for (const ch of ev.choices) {
          expect(t(lang, `events.${ev.id}.choices.${ch.id}.label`)).not.toBe(
            `events.${ev.id}.choices.${ch.id}.label`
          );
        }
      }
    }

    const onChoose = vi.fn();
    render(
      <EventScreen lang="ja" floor={7} eventId="necronomicon_fragment" onChoose={onChoose} />
    );
    expect(screen.getByText('ネクロノミコンの断片')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /禁書を解読する/ }));
    expect(onChoose).toHaveBeenCalledWith('decipher');
  });
});
