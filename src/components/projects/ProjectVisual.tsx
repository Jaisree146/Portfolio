import React from 'react';
import type { ProjectItem } from '../../data/projects';

interface ProjectVisualProps {
  project: ProjectItem;
}

/**
 * Custom schematic vector visuals for all 5 featured engineering systems.
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project }) => {
  if (project.visualMotif === 'pulse') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-line bg-[#08061a]">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(circle at 28% 35%, rgba(34,211,238,0.45), transparent 55%), radial-gradient(circle at 78% 72%, rgba(139,92,246,0.42), transparent 55%)',
          }}
        />
        <svg viewBox="0 0 360 176" className="relative h-full w-full" aria-hidden="true">
          <g stroke="rgba(148,163,184,0.12)" strokeWidth="1">
            {[36, 72, 108, 144].map((y) => (
              <line key={y} x1="0" y1={y} x2="360" y2={y} />
            ))}
            {[60, 120, 180, 240, 300].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="176" />
            ))}
          </g>
          <g stroke="#22d3ee" strokeOpacity="0.65" strokeWidth="1.5" fill="none">
            <path d="M58 88 L128 52 L208 88 L292 56" />
            <path d="M128 52 L176 128 L292 122" stroke="#a78bfa" />
            <path d="M58 88 L176 128" stroke="#38bdf8" strokeDasharray="4 4" />
            <path d="M208 88 L292 122" stroke="#22d3ee" strokeDasharray="4 4" />
          </g>
          {[
            { x: 58, y: 88, label: 'REACT', c: '#38bdf8' },
            { x: 128, y: 52, label: 'FLASK', c: '#8b5cf6' },
            { x: 208, y: 88, label: 'GRAPH', c: '#22d3ee' },
            { x: 176, y: 128, label: 'MYSQL', c: '#c084fc' },
            { x: 292, y: 56, label: 'RAG', c: '#67e8f9' },
            { x: 292, y: 122, label: 'ECS', c: '#34d399' },
          ].map((node) => (
            <g key={node.label}>
              <circle cx={node.x} cy={node.y} r="18" fill={node.c} fillOpacity="0.16" />
              <circle cx={node.x} cy={node.y} r="10" fill="#0d0a24" stroke={node.c} strokeWidth="2" />
              <text
                x={node.x}
                y={node.y + 28}
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
        <span className="absolute top-2.5 left-3 font-mono text-[10px] tracking-widest uppercase text-azure-glow">
          {project.code} · {project.orbitalTag}
        </span>
      </div>
    );
  }

  if (project.visualMotif === 'career') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-line bg-[#08061a]">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(circle at 24% 72%, rgba(52,211,153,0.42), transparent 55%), radial-gradient(circle at 80% 25%, rgba(56,189,248,0.4), transparent 55%)',
          }}
        />
        <svg viewBox="0 0 360 176" className="relative h-full w-full" aria-hidden="true">
          <g transform="translate(28, 36)">
            <rect width="104" height="106" rx="10" fill="#0d0a24" stroke="#38bdf8" strokeOpacity="0.65" strokeWidth="1.4" />
            <circle cx="24" cy="24" r="10" fill="#38bdf8" fillOpacity="0.22" stroke="#7dd3fc" strokeWidth="1.2" />
            <rect x="42" y="18" width="46" height="5" rx="2.5" fill="#e2e8f0" fillOpacity="0.7" />
            <rect x="42" y="27" width="32" height="4" rx="2" fill="#94a3b8" fillOpacity="0.45" />
            <rect x="14" y="48" width="76" height="5" rx="2.5" fill="#34d399" fillOpacity="0.6" />
            <rect x="14" y="60" width="64" height="5" rx="2.5" fill="#94a3b8" fillOpacity="0.35" />
            <rect x="14" y="72" width="72" height="5" rx="2.5" fill="#a78bfa" fillOpacity="0.55" />
            <rect x="14" y="86" width="42" height="8" rx="4" fill="#34d399" fillOpacity="0.2" stroke="#34d399" strokeOpacity="0.7" />
          </g>
          <g stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" fill="none">
            <path d="M134 68 L174 68" />
            <path d="M134 102 L174 102" stroke="#38bdf8" />
          </g>
          <g transform="translate(178, 34)" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            {[
              { y: 0, label: 'RBAC & JOB CORE', color: '#38bdf8' },
              { y: 30, label: 'AI RESUME ANALYSIS', color: '#22d3ee' },
              { y: 60, label: 'JOB & SKILL-GAP', color: '#34d399' },
              { y: 90, label: 'HIBERNATE · MYSQL', color: '#c084fc' },
            ].map((layer, idx) => (
              <g key={layer.label}>
                <rect
                  x="0"
                  y={layer.y}
                  width="154"
                  height="22"
                  rx="6"
                  fill="#0d0a24"
                  stroke={layer.color}
                  strokeOpacity="0.7"
                  strokeWidth="1.2"
                />
                <circle cx="13" cy={layer.y + 11} r="3" fill={layer.color} />
                <text x="24" y={layer.y + 14} fill="#e2e8f0">
                  {layer.label}
                </text>
                {idx < 3 && (
                  <line
                    x1="77"
                    y1={layer.y + 22}
                    x2="77"
                    y2={layer.y + 30}
                    stroke={layer.color}
                    strokeOpacity="0.5"
                  />
                )}
              </g>
            ))}
          </g>
        </svg>
        <span className="absolute top-2.5 left-3 font-mono text-[10px] tracking-widest uppercase text-emerald-signal">
          {project.code} · {project.orbitalTag}
        </span>
      </div>
    );
  }

  if (project.visualMotif === 'microservices') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-line bg-[#08061a]">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(circle at 20% 35%, rgba(56,189,248,0.42), transparent 55%), radial-gradient(circle at 82% 72%, rgba(192,132,252,0.42), transparent 55%)',
          }}
        />
        <svg viewBox="0 0 360 176" className="relative h-full w-full" aria-hidden="true">
          {/* Top 3 Microservices */}
          {[
            { x: 24, title: 'AUTH SVC', sub: 'JWT · RBAC', c: '#a78bfa' },
            { x: 132, title: 'BOOKING SVC', sub: 'LOCK · ACID', c: '#38bdf8' },
            { x: 240, title: 'CHAT SVC', sub: 'WS · STOMP', c: '#34d399' },
          ].map((svc) => (
            <g key={svc.title} transform={`translate(${svc.x}, 38)`}>
              <rect
                width="96"
                height="48"
                rx="8"
                fill="#0d0a24"
                stroke={svc.c}
                strokeOpacity="0.75"
                strokeWidth="1.4"
              />
              <circle cx="14" cy="18" r="3" fill={svc.c} />
              <text x="23" y="21" fill="#f1f5f9" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
                {svc.title}
              </text>
              <text x="14" y="36" fill="#94a3b8" fontSize="7.4" fontFamily="JetBrains Mono, monospace">
                {svc.sub}
              </text>
            </g>
          ))}

          {/* REST arrows between services */}
          <g stroke="#7dd3fc" strokeOpacity="0.55" strokeWidth="1.2">
            <line x1="120" y1="62" x2="132" y2="62" />
            <line x1="228" y1="62" x2="240" y2="62" />
          </g>

          {/* Kafka Event Bus */}
          <g stroke="#c084fc" strokeOpacity="0.6" strokeDasharray="3 3" strokeWidth="1.2">
            <line x1="72" y1="86" x2="72" y2="108" />
            <line x1="180" y1="86" x2="180" y2="108" />
            <line x1="288" y1="86" x2="288" y2="108" />
          </g>
          <rect
            x="40"
            y="108"
            width="280"
            height="24"
            rx="12"
            fill="#140c30"
            stroke="#c084fc"
            strokeOpacity="0.75"
            strokeWidth="1.3"
          />
          <text
            x="180"
            y="123"
            textAnchor="middle"
            fill="#e9d5ff"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
          >
            APACHE KAFKA · ASYNC EVENT BUS
          </text>

          {/* PostgreSQL footer bar */}
          <rect
            x="88"
            y="142"
            width="184"
            height="20"
            rx="6"
            fill="#0d0a24"
            stroke="#38bdf8"
            strokeOpacity="0.5"
          />
          <text
            x="180"
            y="155"
            textAnchor="middle"
            fill="#bae6fd"
            fontSize="7.8"
            fontFamily="JetBrains Mono, monospace"
          >
            POSTGRESQL · REST · JAVA 21
          </text>
        </svg>
        <span className="absolute top-2.5 left-3 font-mono text-[10px] tracking-widest uppercase text-azure-glow">
          {project.code} · {project.orbitalTag}
        </span>
      </div>
    );
  }

  if (project.visualMotif === 'multiagent') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-line bg-[#08061a]">
        <div
          className="absolute inset-0 opacity-38"
          style={{
            background:
              'radial-gradient(circle at 50% 52%, rgba(251,113,133,0.42), transparent 58%), radial-gradient(circle at 80% 25%, rgba(167,139,250,0.4), transparent 52%)',
          }}
        />
        <svg viewBox="0 0 360 176" className="relative h-full w-full" aria-hidden="true">
          {/* Orbit rings */}
          <ellipse cx="180" cy="92" rx="116" ry="52" fill="none" stroke="rgba(167,139,250,0.25)" strokeDasharray="4 4" />
          <circle cx="180" cy="92" r="24" fill="rgba(251,113,133,0.18)" stroke="#fb7185" strokeWidth="1.6" />
          <text
            x="180"
            y="95"
            textAnchor="middle"
            fill="#fff1f2"
            fontSize="8.2"
            fontFamily="JetBrains Mono, monospace"
          >
            HIRE
          </text>

          {/* Connecting lines */}
          <g stroke="rgba(244,114,182,0.5)" strokeWidth="1.2">
            <line x1="74" y1="54" x2="159" y2="82" />
            <line x1="286" y1="54" x2="201" y2="82" />
            <line x1="74" y1="132" x2="159" y2="102" />
            <line x1="286" y1="132" x2="201" y2="102" />
          </g>

          {/* 4 Agents + CV badge */}
          {[
            { x: 22, y: 38, w: 96, label: 'RESUME AGENT', c: '#38bdf8' },
            { x: 242, y: 38, w: 96, label: 'GIT AGENT', c: '#34d399' },
            { x: 18, y: 118, w: 108, label: 'INTERVIEWER', c: '#a78bfa' },
            { x: 234, y: 118, w: 108, label: 'EVALUATION', c: '#fbbf24' },
          ].map((ag) => (
            <g key={ag.label} transform={`translate(${ag.x}, ${ag.y})`}>
              <rect
                width={ag.w}
                height="26"
                rx="7"
                fill="#0d0a24"
                stroke={ag.c}
                strokeOpacity="0.8"
                strokeWidth="1.2"
              />
              <circle cx="11" cy="13" r="3" fill={ag.c} />
              <text
                x="20"
                y="16"
                fill="#f1f5f9"
                fontSize="7.8"
                fontFamily="JetBrains Mono, monospace"
              >
                {ag.label}
              </text>
            </g>
          ))}

          {/* Computer Vision Pill at bottom center */}
          <rect
            x="128"
            y="144"
            width="104"
            height="19"
            rx="9.5"
            fill="#1f1030"
            stroke="#fb7185"
            strokeOpacity="0.75"
          />
          <text
            x="180"
            y="156.5"
            textAnchor="middle"
            fill="#fecdd3"
            fontSize="7.3"
            fontFamily="JetBrains Mono, monospace"
          >
            + COMPUTER VISION
          </text>
        </svg>
        <span className="absolute top-2.5 left-3 font-mono text-[10px] tracking-widest uppercase text-rose-signal">
          {project.code} · {project.orbitalTag}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-line bg-[#08061a]">
      <div
        className="absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(167,139,250,0.45), transparent 60%)',
        }}
      />
      <svg viewBox="0 0 360 176" className="relative h-full w-full" aria-hidden="true">
        <circle cx="180" cy="88" r="64" fill="none" stroke="rgba(167,139,250,0.22)" strokeDasharray="5 5" />
        <circle cx="180" cy="88" r="46" fill="none" stroke="rgba(56,189,248,0.4)" />
        <circle cx="180" cy="88" r="28" fill="rgba(139,92,246,0.2)" stroke="#a78bfa" strokeWidth="1.8" />
        <polygon
          points="180,68 197,78 197,98 180,108 163,98 163,78"
          fill="#0d0a24"
          stroke="#7dd3fc"
          strokeWidth="1.8"
        />
        <circle cx="180" cy="88" r="4" fill="#38bdf8" />
        <g fill="#0d0a24" stroke="#a78bfa" strokeOpacity="0.6" strokeWidth="1.2">
          <rect x="24" y="64" width="72" height="20" rx="5" />
          <rect x="24" y="92" width="72" height="20" rx="5" />
          <rect x="264" y="64" width="72" height="20" rx="5" />
          <rect x="264" y="92" width="72" height="20" rx="5" />
        </g>
        <g fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#d3cff0" textAnchor="middle">
          <text x="60" y="77">DOD WIPE</text>
          <text x="60" y="105">CRYPTO ERASE</text>
          <text x="300" y="77">RBAC GATE</text>
          <text x="300" y="105">FORENSICS</text>
        </g>
        <g stroke="rgba(125,211,252,0.45)" strokeWidth="1.2">
          <line x1="96" y1="74" x2="118" y2="82" />
          <line x1="96" y1="102" x2="118" y2="94" />
          <line x1="242" y1="82" x2="264" y2="74" />
          <line x1="242" y1="94" x2="264" y2="102" />
        </g>
      </svg>
      <span className="absolute top-2.5 left-3 font-mono text-[10px] tracking-widest uppercase text-violet-glow">
        {project.code} · {project.orbitalTag}
      </span>
    </div>
  );
};
