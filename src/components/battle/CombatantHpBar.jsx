import { t } from '../../i18n/index.js';
import PixelIcon from '../PixelIcon.jsx';

export default function CombatantHpBar({
  hp,
  maxHp,
  block,
  color = 'player',
  preview = null,
  lang = 'ja',
}) {
  const safeMax = Math.max(1, maxHp || 1);
  const pct = Math.max(0, Math.min(100, Math.round((hp / safeMax) * 100)));
  const hasHpLoss = Boolean(preview && preview.hpDamage > 0);
  const projectedPct = hasHpLoss
    ? Math.max(0, Math.min(pct, Math.round((preview.projectedHp / safeMax) * 100)))
    : pct;
  const lossPct = hasHpLoss ? Math.max(0, pct - projectedPct) : 0;
  const hasBlockPreview = Boolean(preview && preview.blocked > 0);

  return (
    <div className={`hp-wrap ${preview ? 'has-hp-preview' : ''}`}>
      <div className="hp-bar-column">
        {preview && (
          <span
            className={`hp-preview-chip ${
              preview.isLethal ? 'is-lethal' : preview.hpDamage === 0 ? 'is-blocked' : ''
            }`}
            data-testid="enemy-hp-preview-chip"
          >
            {preview.isLethal
              ? t(lang, 'battle.previewLethal', { damage: preview.hpDamage })
              : preview.hpDamage > 0
                ? t(lang, 'battle.previewDamage', { damage: preview.hpDamage })
                : t(lang, 'battle.previewBlocked', { damage: preview.blocked })}
          </span>
        )}
        <div className={`hp-bar hp-${color} ${preview?.isLethal ? 'is-lethal-preview' : ''}`}>
          <div className="hp-fill" style={{ width: `${projectedPct}%` }} />
          {lossPct > 0 && (
            <div
              className="hp-fill-preview"
              data-testid="enemy-hp-preview-bar"
              style={{ left: `${projectedPct}%`, width: `${lossPct}%` }}
            />
          )}
          <span className="hp-text">
            {hasHpLoss ? `${hp} → ${preview.projectedHp} / ${maxHp}` : `${hp} / ${maxHp}`}
          </span>
        </div>
      </div>
      {block > 0 && (
        <span className={`block-badge icon-label ${hasBlockPreview ? 'is-block-preview' : ''}`}>
          <PixelIcon name="shield" size={13} />
          <span>{hasBlockPreview ? `${block}→${preview.remainingBlock}` : block}</span>
        </span>
      )}
    </div>
  );
}
