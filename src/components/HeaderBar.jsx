import { TOTAL_FLOORS } from '../data/stages.js';
import { t } from '../i18n/index.js';

export default function HeaderBar({
  lang,
  onToggleLang,
  muted,
  onToggleMute,
  run,
  equippedTitle = null,
  onOpenDeck,
  onReturnTitle,
}) {
  return (
    <header className="header-bar">
      <div className="header-left">
        <span className="brand-mark">ELDER SPIRE</span>
        {run && (
          <div className="header-run-meta">
            <span className="pill pill-floor">
              {t(lang, 'header.floor', { floor: run.floor, total: TOTAL_FLOORS })}
            </span>
            <span className="pill pill-player">
              {equippedTitle && (
                <span className="equipped-title-prefix">
                  《{t(lang, `titles.${equippedTitle}.name`)}》{' '}
                </span>
              )}
              {run.player.name || t(lang, 'title.defaultName')} ·{' '}
              {t(lang, `classes.${run.player.classId}.name`)}
            </span>
            <span className="pill pill-hp">
              HP {run.battle ? run.battle.player.hp : run.player.hp}/{run.player.maxHp}
            </span>
          </div>
        )}
      </div>

      <div className="header-actions">
        {run && (
          <>
            <button type="button" className="pixel-btn btn-sm" onClick={onOpenDeck}>
              {t(lang, 'header.deck', { count: run.deck.length })}
            </button>
            <button type="button" className="pixel-btn btn-sm btn-ghost" onClick={onReturnTitle}>
              {t(lang, 'header.giveUp')}
            </button>
          </>
        )}
        <button type="button" className="pixel-btn btn-sm btn-ghost" onClick={onToggleMute}>
          {muted ? t(lang, 'header.muteOn') : t(lang, 'header.muteOff')}
        </button>
        <button type="button" className="pixel-btn btn-sm btn-ghost" onClick={onToggleLang}>
          {lang === 'ja' ? 'EN' : 'JP'}
        </button>
      </div>
    </header>
  );
}
