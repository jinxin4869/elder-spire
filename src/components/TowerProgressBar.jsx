import { getFloorType, STAGES } from '../data/stages.js';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';

const FLOOR_ICON = {
  combat: 'sword',
  camp: 'flame',
  event: 'question',
  boss: 'boss_skull',
};

/**
 * Displays a 15-floor visual progression strip grouped across Stages 1-3.
 */
export default function TowerProgressBar({ currentFloor, lang }) {
  return (
    <nav className="tower-minimap" aria-label={t(lang, 'minimap.label')}>
      {STAGES.map((stage) => (
        <div key={stage.id} className="minimap-stage-group">
          <span className="minimap-stage-tag">S{stage.id}</span>
          <div className="minimap-nodes">
            {stage.floors.map((floor) => {
              const type = getFloorType(floor);
              const state =
                floor < currentFloor ? 'cleared' : floor === currentFloor ? 'current' : 'upcoming';
              const typeLabel = t(lang, `minimap.${type}`);
              const tooltip = `${floor}F · ${typeLabel}`;

              return (
                <span
                  key={floor}
                  title={tooltip}
                  aria-label={tooltip}
                  aria-current={state === 'current' ? 'step' : undefined}
                  className={`minimap-node state-${state} type-${type}`}
                >
                  <span className="minimap-icon">
                    <PixelIcon
                      name={state === 'cleared' ? 'check' : FLOOR_ICON[type]}
                      size={12}
                    />
                  </span>
                  <span className="minimap-floor-num">{floor}</span>
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
