import { t } from '../../i18n/index.js';
import PixelIcon from '../PixelIcon.jsx';

export default function StatusTagRow({
  entity,
  lang,
  onShowTooltip,
  onToggleTooltip,
  onHideTooltip,
}) {
  const entityKey = entity.id || 'player';
  const tags = [];

  if (entity.strength > 0) {
    tags.push({
      id: 'str',
      className: 'status-str',
      icon: 'flame',
      label: `${t(lang, 'battle.strength')} +${entity.strength}`,
      desc: t(lang, 'battle.statusDesc.strength', { value: entity.strength }),
    });
  }
  if (entity.weak > 0) {
    tags.push({
      id: 'weak',
      className: 'status-weak',
      icon: 'eye',
      label: `${t(lang, 'battle.weak')} ${entity.weak}`,
      desc: t(lang, 'battle.statusDesc.weak', { value: entity.weak }),
    });
  }
  if (entity.poison > 0) {
    tags.push({
      id: 'poison',
      className: 'status-poison',
      icon: 'skull',
      label: `${t(lang, 'battle.poison')} ${entity.poison}`,
      desc: t(lang, 'battle.statusDesc.poison', { value: entity.poison }),
    });
  }
  if (entity.retainBlockHalf) {
    tags.push({
      id: 'retain',
      className: 'status-retain',
      icon: 'shield',
      label: t(lang, 'battle.retainBlock'),
      desc: t(lang, 'battle.statusDesc.retainBlock'),
    });
  }

  if (!tags.length) return null;

  return (
    <div className="status-row">
      {tags.map((tag) => {
        const payload = (el) => ({
          key: `${tag.id}-${entityKey}`,
          icon: tag.icon,
          title: tag.label,
          desc: tag.desc,
          rect: el.getBoundingClientRect(),
        });
        return (
          <span
            key={tag.id}
            className={`status-tag ${tag.className} icon-label`}
            tabIndex={0}
            data-tooltip-trigger="true"
            onClick={(e) => {
              e.stopPropagation();
              onToggleTooltip(payload(e.currentTarget));
            }}
            onMouseEnter={(e) => onShowTooltip(payload(e.currentTarget))}
            onMouseLeave={onHideTooltip}
            onFocus={(e) => onShowTooltip(payload(e.currentTarget))}
            onBlur={onHideTooltip}
          >
            <PixelIcon name={tag.icon} size={12} />
            <span>{tag.label}</span>
          </span>
        );
      })}
    </div>
  );
}
