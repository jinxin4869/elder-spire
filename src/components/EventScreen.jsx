import { STORY_EVENTS } from '../data/events.js';
import { t } from '../i18n/index.js';

export default function EventScreen({ lang, floor, eventId, onChoose }) {
  const eventDef = STORY_EVENTS[eventId] || STORY_EVENTS.drowned_altar;

  return (
    <main className="screen event-screen">
      <div className="panel-box event-panel">
        <div className="event-icon" aria-hidden="true">
          {eventDef.icon}
        </div>
        <span className="event-kicker">
          {t(lang, 'events.kicker', { floor })}
        </span>
        <h2 className="panel-title">{t(lang, `events.${eventDef.id}.title`)}</h2>
        <p className="event-story">{t(lang, `events.${eventDef.id}.body`)}</p>

        <div className="event-choices">
          {eventDef.choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              className="camp-option event-choice-btn"
              onClick={() => onChoose(choice.id)}
            >
              <strong>{t(lang, `events.${eventDef.id}.choices.${choice.id}.label`)}</strong>
              <span>{t(lang, `events.${eventDef.id}.choices.${choice.id}.effect`)}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
