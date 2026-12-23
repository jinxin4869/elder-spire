/**
 * Pixel-art battle VFX overlay rendered inside the combat arena.
 * Supports slash arcs, flying arcane bolts, elder barriers, miasma particles,
 * shield slams, healing sparkles, and multi-hit stagger animations.
 */

function SlashEffect({ index }) {
  return (
    <svg
      className={`vfx-item vfx-slash vfx-delay-${index}`}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="12" y="1" width="3" height="2" fill="#fef08a" />
      <rect x="10" y="3" width="3" height="2" fill="#ffffff" />
      <rect x="8" y="5" width="3" height="2" fill="#fef08a" />
      <rect x="6" y="7" width="3" height="2" fill="#ffffff" />
      <rect x="4" y="9" width="3" height="2" fill="#f97316" />
      <rect x="2" y="11" width="3" height="2" fill="#ff5d73" />
      <rect x="1" y="13" width="2" height="2" fill="#ff5d73" />
    </svg>
  );
}

function BoltEffect({ index }) {
  return (
    <svg
      className={`vfx-item vfx-bolt vfx-delay-${index}`}
      viewBox="0 0 16 8"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="3" width="4" height="2" fill="#818cf8" />
      <rect x="4" y="2" width="4" height="4" fill="#c084fc" />
      <rect x="8" y="1" width="5" height="6" fill="#f472b6" />
      <rect x="11" y="2" width="4" height="4" fill="#ffffff" />
      <rect x="14" y="3" width="2" height="2" fill="#5eead4" />
    </svg>
  );
}

function ShieldBashEffect() {
  return (
    <svg
      className="vfx-item vfx-bash"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="4" height="8" fill="#4cd6b5" />
      <rect x="6" y="2" width="4" height="12" fill="#7be3ce" />
      <rect x="10" y="1" width="4" height="14" fill="#e6fffa" />
      <rect x="14" y="3" width="2" height="10" fill="#f6c453" />
    </svg>
  );
}

function BarrierEffect() {
  return (
    <svg
      className="vfx-item vfx-barrier"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="4" y="1" width="8" height="2" fill="#5eead4" />
      <rect x="2" y="3" width="2" height="10" fill="#4cd6b5" />
      <rect x="12" y="3" width="2" height="10" fill="#4cd6b5" />
      <rect x="4" y="13" width="8" height="2" fill="#5eead4" />
      <rect x="7" y="4" width="2" height="8" fill="#e6fffa" />
      <rect x="5" y="7" width="6" height="2" fill="#e6fffa" />
    </svg>
  );
}

function MiasmaEffect() {
  return (
    <svg
      className="vfx-item vfx-miasma"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="11" width="3" height="3" fill="#65a30d" />
      <rect x="6" y="7" width="4" height="4" fill="#a3e635" />
      <rect x="11" y="10" width="3" height="3" fill="#9333ea" />
      <rect x="4" y="4" width="3" height="3" fill="#bef264" />
      <rect x="10" y="3" width="3" height="3" fill="#c084fc" />
    </svg>
  );
}

function HealEffect() {
  return (
    <svg
      className="vfx-item vfx-heal"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="7" y="3" width="2" height="10" fill="#86efac" />
      <rect x="3" y="7" width="10" height="2" fill="#86efac" />
      <rect x="7" y="7" width="2" height="2" fill="#ffffff" />
    </svg>
  );
}

function BuffEffect() {
  return (
    <svg
      className="vfx-item vfx-buff"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="7" y="2" width="2" height="12" fill="#f6c453" />
      <rect x="5" y="4" width="2" height="2" fill="#fef08a" />
      <rect x="9" y="4" width="2" height="2" fill="#fef08a" />
      <rect x="3" y="6" width="2" height="2" fill="#f97316" />
      <rect x="11" y="6" width="2" height="2" fill="#f97316" />
    </svg>
  );
}

export default function BattleVfx({ effects = [] }) {
  if (!effects.length) return null;

  return (
    <div className="battle-vfx-layer" data-testid="battle-vfx-layer" aria-hidden="true">
      {effects.map((fx) => {
        const count = Math.min(3, fx.hits || 1);
        return Array.from({ length: count }, (_, idx) => {
          const key = `${fx.id}-${idx}`;
          if (fx.kind === 'slash') return <SlashEffect key={key} index={idx} />;
          if (fx.kind === 'bolt') return <BoltEffect key={key} index={idx} />;
          if (fx.kind === 'shield_bash') return <ShieldBashEffect key={key} />;
          if (fx.kind === 'barrier') return <BarrierEffect key={key} />;
          if (fx.kind === 'miasma') return <MiasmaEffect key={key} />;
          if (fx.kind === 'heal') return <HealEffect key={key} />;
          if (fx.kind === 'buff') return <BuffEffect key={key} />;
          return null;
        });
      })}
    </div>
  );
}
