import { describe, expect, it } from 'vitest';
import { CARDS } from '../src/data/cards.js';
import { CLASSES } from '../src/data/classes.js';
import { ENEMIES } from '../src/data/enemies.js';
import { AVATAR_PALETTES } from '../src/data/palettes.js';
import { STAGES } from '../src/data/stages.js';
import { t } from '../src/i18n/index.js';

describe('i18n completeness (JP & EN)', () => {
  const langs = ['ja', 'en'];

  it('has name and description translations for every card in both languages', () => {
    for (const lang of langs) {
      for (const cardId of Object.keys(CARDS)) {
        const nameKey = `cards.${cardId}.name`;
        const descKey = `cards.${cardId}.desc`;
        expect(t(lang, nameKey), `${lang}:${nameKey}`).not.toBe(nameKey);
        expect(t(lang, descKey), `${lang}:${descKey}`).not.toBe(descKey);
      }
    }
  });

  it('has translations for every enemy, class, and stage in both languages', () => {
    for (const lang of langs) {
      for (const enemyId of Object.keys(ENEMIES)) {
        const key = `enemies.${enemyId}`;
        expect(t(lang, key), `${lang}:${key}`).not.toBe(key);
      }
      for (const classId of Object.keys(CLASSES)) {
        expect(t(lang, `classes.${classId}.name`)).not.toBe(`classes.${classId}.name`);
        expect(t(lang, `classes.${classId}.role`)).not.toBe(`classes.${classId}.role`);
        expect(t(lang, `classes.${classId}.desc`)).not.toBe(`classes.${classId}.desc`);
      }
      for (const stage of STAGES) {
        expect(t(lang, `stages.${stage.key}.name`)).not.toBe(`stages.${stage.key}.name`);
      }
      for (const palette of AVATAR_PALETTES) {
        expect(t(lang, `palettes.${palette.id}`)).not.toBe(`palettes.${palette.id}`);
      }
    }
  });

  it('interpolates template parameters cleanly', () => {
    expect(t('ja', 'header.floor', { floor: 3, total: 15 })).toBe('3F / 15F');
    expect(t('en', 'header.floor', { floor: 3, total: 15 })).toBe('FL 3/15');
  });
});
