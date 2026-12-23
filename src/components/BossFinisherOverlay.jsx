import { useEffect } from 'react';
import { t } from '../i18n/index.js';

/**
 * Hitstop flash + slow-motion FINISH!! overlay played on the lethal blow against 5F/10F/15F bosses.
 */
export default function BossFinisherOverlay({ finisher, lang, onDone }) {
  useEffect(() => {
    if (!finisher) return undefined;

    const timer = window.setTimeout(() => {
      onDone?.();
    }, 1250);

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onDone?.();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [finisher, onDone]);

  if (!finisher) return null;

  return (
    <div
      className="boss-finisher-overlay"
      role="status"
      aria-live="assertive"
      onClick={onDone}
    >
      <div className="finisher-hitstop-flash" aria-hidden="true" />
      <div className="finisher-ribbon">
        <span className="finisher-kicker">
          {finisher.isFinalBoss
            ? t(lang, 'bossFinisher.finalKicker')
            : t(lang, 'bossFinisher.kicker')}
        </span>
        <strong className="finisher-headline">
          {finisher.isFinalBoss
            ? t(lang, 'bossFinisher.finalTitle')
            : t(lang, 'bossFinisher.title')}
        </strong>
        {finisher.damage > 0 && (
          <span className="finisher-damage">-{finisher.damage}</span>
        )}
        <span className="finisher-target">{t(lang, `enemies.${finisher.enemyId}`)}</span>
      </div>
    </div>
  );
}
