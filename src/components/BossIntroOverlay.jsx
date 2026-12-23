import { useEffect } from 'react';
import { t } from '../i18n/index.js';
import PixelSprite from './PixelSprite.jsx';

/**
 * Dramatic boss entrance cinematic played upon reaching 5F / 10F / 15F.
 * Auto-dismisses cleanly and supports immediate click or keyboard skip.
 */
export default function BossIntroOverlay({ intro, lang, onDone }) {
  useEffect(() => {
    if (!intro) return undefined;

    const timer = window.setTimeout(() => {
      onDone?.();
    }, 1550);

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
  }, [intro, onDone]);

  if (!intro) return null;

  return (
    <div
      className="boss-intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={t(lang, `enemies.${intro.enemyId}`)}
      onClick={onDone}
    >
      <div className="boss-intro-hazard">{t(lang, 'bossIntro.warning', { floor: intro.floor })}</div>
      <div className="boss-intro-stage">
        <div className="boss-intro-sprite">
          <PixelSprite name={intro.sprite} size={160} anim="float" />
        </div>
        <span className="boss-intro-epithet">
          {t(lang, `bossIntro.bosses.${intro.enemyId}.epithet`)}
        </span>
        <h2 className="boss-intro-name">{t(lang, `enemies.${intro.enemyId}`)}</h2>
        <p className="boss-intro-quote">
          {t(lang, `bossIntro.bosses.${intro.enemyId}.quote`)}
        </p>
        <span className="boss-intro-skip">{t(lang, 'bossIntro.skipHint')}</span>
      </div>
      <div className="boss-intro-hazard">{t(lang, 'bossIntro.warning', { floor: intro.floor })}</div>
    </div>
  );
}
