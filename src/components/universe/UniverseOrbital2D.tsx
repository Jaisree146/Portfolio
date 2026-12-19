import React from 'react';
import { motion } from 'framer-motion';
import { UNIVERSE_PLANETS, type UniversePlanet } from '../../data/planets';

interface UniverseOrbital2DProps {
  hoveredId: string | null;
  onHoverPlanet: (id: string | null) => void;
  onSelectPlanet: (planet: UniversePlanet) => void;
  onCoreClick: () => void;
  reducedMotion: boolean;
  overclocked: boolean;
}

const NODE_POSITIONS = [
  { cx: 50, cy: 14 }, // top
  { cx: 82, cy: 37 }, // upper right
  { cx: 73, cy: 81 }, // lower right
  { cx: 26, cy: 80 }, // lower left
  { cx: 18, cy: 38 }, // upper left
];

export const UniverseOrbital2D: React.FC<UniverseOrbital2DProps> = ({
  hoveredId,
  onHoverPlanet,
  onSelectPlanet,
  onCoreClick,
  reducedMotion,
  overclocked,
}) => {
  return (
    <div className="relative mx-auto w-full max-w-[440px] aspect-square select-none">
      {/* Subtle radial glow behind orbital map */}
      <div
        className={`absolute inset-[14%] rounded-full blur-3xl transition-colors duration-500 ${
          overclocked ? 'bg-azure-electric/25' : 'bg-violet-core/22'
        }`}
        aria-hidden="true"
      />

      {/* Orbital tracks SVG */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="coreGrad2D" cx="35%" cy="35%" r="70%">
            <stop offset="0%" stopColor={overclocked ? '#67e8f9' : '#c4b5fd'} />
            <stop offset="55%" stopColor={overclocked ? '#06b6d4' : '#7c3aed'} />
            <stop offset="100%" stopColor={overclocked ? '#155e75' : '#311068'} />
          </radialGradient>
        </defs>

        {/* Orbit rings */}
        <circle
          cx="50"
          cy="50"
          r="21"
          fill="none"
          stroke="currentColor"
          className="text-violet-glow/20"
          strokeWidth="0.3"
          strokeDasharray="1.8 1.8"
        />
        <circle
          cx="50"
          cy="50"
          r="33"
          fill="none"
          stroke="currentColor"
          className="text-azure-core/20"
          strokeWidth="0.32"
        />
        <circle
          cx="50"
          cy="50"
          r="41"
          fill="none"
          stroke="currentColor"
          className="text-violet-glow/18"
          strokeWidth="0.28"
          strokeDasharray="1 2.2"
        />

        {/* Connection lines from core to each planet */}
        {UNIVERSE_PLANETS.map((planet, idx) => {
          const pos = NODE_POSITIONS[idx];
          const active = hoveredId === planet.id;
          return (
            <line
              key={planet.id}
              x1="50"
              y1="50"
              x2={pos.cx}
              y2={pos.cy}
              stroke={active ? planet.glowColor : 'rgba(167,139,250,0.22)'}
              strokeWidth={active ? 0.55 : 0.25}
              strokeDasharray="1.4 1.4"
            />
          );
        })}

        {/* Central ring */}
        <ellipse
          cx="50"
          cy="50"
          rx="15.5"
          ry="5.5"
          transform="rotate(-24 50 50)"
          fill="none"
          stroke={overclocked ? '#67e8f9' : '#38bdf8'}
          strokeWidth="0.45"
          opacity="0.7"
        />
      </svg>

      {/* Central interactive developer planet */}
      <motion.button
        type="button"
        onClick={onCoreClick}
        whileTap={{ scale: 0.94 }}
        animate={reducedMotion ? undefined : { scale: [1, 1.035, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[22%] w-[22%] min-h-[72px] min-w-[72px] rounded-full border border-violet-glow/60 bg-gradient-to-br from-violet-glow via-violet-core to-violet-dim shadow-[0_0_45px_rgba(139,92,246,0.55)] flex flex-col items-center justify-center text-white focus:outline-none"
        aria-label="Jaisree developer core"
      >
        <span className="font-display text-lg font-bold leading-none">J</span>
        <span className="mt-0.5 font-mono text-[9px] tracking-[0.16em] uppercase opacity-90">
          Core
        </span>
      </motion.button>

      {/* Orbiting planets */}
      {UNIVERSE_PLANETS.map((planet, idx) => {
        const pos = NODE_POSITIONS[idx];
        const active = hoveredId === planet.id;
        return (
          <motion.button
            key={planet.id}
            type="button"
            style={{ left: `${pos.cx}%`, top: `${pos.cy}%` }}
            onMouseEnter={() => onHoverPlanet(planet.id)}
            onMouseLeave={() => onHoverPlanet(null)}
            onFocus={() => onHoverPlanet(planet.id)}
            onBlur={() => onHoverPlanet(null)}
            onClick={() => onSelectPlanet(planet)}
            animate={
              reducedMotion
                ? undefined
                : {
                    y: [0, idx % 2 === 0 ? -4 : 4, 0],
                  }
            }
            transition={{
              duration: 4 + idx * 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 group focus:outline-none"
            aria-label={`Explore ${planet.label}`}
          >
            <span
              className={`relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-transform duration-200 ${
                active ? 'scale-110' : 'group-hover:scale-110'
              }`}
              style={{
                background: `radial-gradient(circle at 32% 30%, ${planet.glowColor}, ${planet.color} 55%, ${planet.secondaryColor})`,
                borderColor: active ? planet.glowColor : 'rgba(255,255,255,0.28)',
                boxShadow: active
                  ? `0 0 24px ${planet.glowColor}`
                  : `0 0 14px ${planet.color}55`,
              }}
            >
              {planet.hasRing && (
                <span
                  className="absolute h-5 w-14 rounded-full border border-white/45 -rotate-[22deg]"
                  aria-hidden="true"
                />
              )}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full border text-[10px] font-mono whitespace-nowrap backdrop-blur-md transition-colors ${
                active
                  ? 'border-line-strong bg-surface text-ink'
                  : 'border-line bg-glass text-ink-secondary'
              }`}
            >
              {planet.shortLabel}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
};
