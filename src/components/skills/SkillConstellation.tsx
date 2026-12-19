import React from 'react';
import { CONSTELLATION_EDGES, SKILL_GROUPS, type SkillGroup } from '../../data/skills';

interface SkillConstellationProps {
  activeGroupId: string;
  onSelectGroup: (id: string) => void;
}

export const SkillConstellation: React.FC<SkillConstellationProps> = ({
  activeGroupId,
  onSelectGroup,
}) => {
  const byId = Object.fromEntries(SKILL_GROUPS.map((g) => [g.id, g])) as Record<
    string,
    SkillGroup
  >;

  return (
    <div className="relative hidden md:block w-full aspect-[16/9] max-h-[420px] rounded-2xl border border-line bg-[#08061a]/90 overflow-hidden mb-8">
      {/* Subtle nebula glows */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 24% 30%, rgba(139,92,246,0.16), transparent 45%), radial-gradient(circle at 76% 72%, rgba(34,211,238,0.14), transparent 48%)',
        }}
        aria-hidden="true"
      />

      {/* Constellation Lines */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {CONSTELLATION_EDGES.map(([fromId, toId]) => {
          const from = byId[fromId];
          const to = byId[toId];
          const active = activeGroupId === fromId || activeGroupId === toId;
          return (
            <line
              key={`${fromId}-${toId}`}
              x1={from.anchor.x}
              y1={from.anchor.y}
              x2={to.anchor.x}
              y2={to.anchor.y}
              stroke={active ? from.color : 'rgba(167,139,250,0.22)'}
              strokeWidth={active ? 0.45 : 0.22}
              strokeDasharray={active ? 'none' : '1.2 1.2'}
              style={{ transition: 'all 0.25s ease' }}
            />
          );
        })}
      </svg>

      {/* Subtle ambient stars */}
      {[
        { x: 10, y: 14 }, { x: 34, y: 12 }, { x: 66, y: 11 }, { x: 92, y: 18 },
        { x: 8, y: 52 }, { x: 40, y: 48 }, { x: 64, y: 50 }, { x: 94, y: 56 },
        { x: 14, y: 88 }, { x: 44, y: 90 }, { x: 72, y: 88 }, { x: 92, y: 86 },
      ].map((s, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-white/35"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          aria-hidden="true"
        />
      ))}

      {/* Interactive domain star nodes */}
      {SKILL_GROUPS.map((group) => {
        const active = group.id === activeGroupId;
        return (
          <button
            key={group.id}
            type="button"
            onClick={() => onSelectGroup(group.id)}
            onMouseEnter={() => onSelectGroup(group.id)}
            style={{
              left: `${group.anchor.x}%`,
              top: `${group.anchor.y}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 focus:outline-none group"
            aria-label={`Inspect ${group.label} skills`}
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-250 ${
                active ? 'scale-110' : 'opacity-85 hover:scale-105 hover:opacity-100'
              }`}
              style={{
                borderColor: group.color,
                backgroundColor: active ? `${group.color}30` : 'rgba(9,6,26,0.9)',
                boxShadow: active ? `0 0 28px ${group.glow}` : `0 0 12px ${group.glow}`,
              }}
            >
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{ backgroundColor: group.color }}
              />
            </span>
            <span
              className={`px-3 py-1 rounded-full border font-mono text-[11px] whitespace-nowrap transition-colors ${
                active
                  ? 'border-white/35 bg-[#120d2a] text-white'
                  : 'border-white/15 bg-[#09061a]/85 text-[#c7c3e6]'
              }`}
            >
              {group.label}
              <span className="ml-1.5 text-[10px] opacity-65">({group.skills.length})</span>
            </span>
          </button>
        );
      })}
    </div>
  );
};
