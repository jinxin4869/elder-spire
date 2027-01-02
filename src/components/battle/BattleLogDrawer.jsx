import { t } from '../../i18n/index.js';

export default function BattleLogDrawer({ lang, entries }) {
  return (
    <section className="battle-log-drawer" aria-label={t(lang, 'battle.logHeading')}>
      {entries.length === 0 ? (
        <p className="battle-log-empty">{t(lang, 'battle.logEmpty')}</p>
      ) : (
        <ul className="battle-log-list">
          {entries.slice(0, 6).map((item, idx) => (
            <li
              key={`${item.turn}-${item.key}-${idx}`}
              className={`battle-log-item kind-${item.kind}`}
            >
              <span className="battle-log-turn">T{item.turn}</span>
              <span>
                {t(lang, item.key, {
                  ...item.params,
                  card: item.params?.cardId ? t(lang, `cards.${item.params.cardId}.name`) : '',
                })}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
