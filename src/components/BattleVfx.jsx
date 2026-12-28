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

function UltCleaveEffect() {
  return (
    <svg
      className="vfx-item vfx-ult-cleave"
      data-testid="vfx-ult-cleave"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="19" y="1" width="4" height="3" fill="#ffffff" />
      <rect x="16" y="4" width="5" height="3" fill="#fef08a" />
      <rect x="13" y="7" width="6" height="3" fill="#f6c453" />
      <rect x="10" y="10" width="6" height="3" fill="#ffffff" />
      <rect x="7" y="13" width="6" height="3" fill="#f97316" />
      <rect x="4" y="16" width="5" height="3" fill="#ff5d73" />
      <rect x="1" y="19" width="4" height="3" fill="#f6c453" />
    </svg>
  );
}

function UltStarfallEffect() {
  return (
    <div className="vfx-ult-starfall-group" data-testid="vfx-ult-starfall">
      {[0, 1, 2].map((idx) => (
        <svg
          key={idx}
          className={`vfx-item vfx-ult-meteor vfx-meteor-${idx}`}
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="11" y="1" width="3" height="3" fill="#a78bfa" />
          <rect x="8" y="4" width="4" height="4" fill="#c084fc" />
          <rect x="5" y="7" width="5" height="5" fill="#f472b6" />
          <rect x="3" y="10" width="5" height="5" fill="#ffffff" />
          <rect x="2" y="12" width="3" height="3" fill="#5eead4" />
        </svg>
      ))}
    </div>
  );
}

function UltAegisEffect() {
  return (
    <svg
      className="vfx-item vfx-ult-aegis"
      data-testid="vfx-ult-aegis"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="6" y="2" width="12" height="2" fill="#7be3ce" />
      <rect x="2" y="6" width="2" height="12" fill="#4cd6b5" />
      <rect x="20" y="6" width="2" height="12" fill="#4cd6b5" />
      <rect x="6" y="20" width="12" height="2" fill="#7be3ce" />
      <rect x="11" y="4" width="2" height="16" fill="#e6fffa" />
      <rect x="5" y="11" width="14" height="2" fill="#e6fffa" />
      <rect x="9" y="9" width="6" height="6" fill="#f6c453" />
    </svg>
  );
}

function UltChoirEffect() {
  return (
    <svg
      className="vfx-item vfx-ult-choir"
      data-testid="vfx-ult-choir"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="8" y="1" width="8" height="2" fill="#fb7185" />
      <rect x="4" y="4" width="16" height="2" fill="#e11d48" />
      <rect x="2" y="8" width="20" height="8" fill="#9f1239" />
      <rect x="6" y="10" width="12" height="4" fill="#fef08a" />
      <rect x="10" y="9" width="4" height="6" fill="#ffffff" />
      <rect x="4" y="18" width="16" height="2" fill="#e11d48" />
      <rect x="8" y="21" width="8" height="2" fill="#fb7185" />
    </svg>
  );
}

function UltDeductionEffect() {
  return (
    <svg
      className="vfx-item vfx-ult-deduction"
      data-testid="vfx-ult-deduction"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="11" y="1" width="2" height="22" fill="#38bdf8" />
      <rect x="1" y="11" width="22" height="2" fill="#38bdf8" />
      <rect x="6" y="6" width="12" height="2" fill="#fef08a" />
      <rect x="6" y="16" width="12" height="2" fill="#fef08a" />
      <rect x="6" y="6" width="2" height="12" fill="#fef08a" />
      <rect x="16" y="6" width="2" height="12" fill="#fef08a" />
      <rect x="10" y="10" width="4" height="4" fill="#ffffff" />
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
          if (fx.kind === 'ult_cleave') return <UltCleaveEffect key={key} />;
          if (fx.kind === 'ult_starfall') return <UltStarfallEffect key={key} />;
          if (fx.kind === 'ult_aegis') return <UltAegisEffect key={key} />;
          if (fx.kind === 'ult_choir') return <UltChoirEffect key={key} />;
          if (fx.kind === 'ult_deduction') return <UltDeductionEffect key={key} />;
          return null;
        });
      })}
    </div>
  );
}
