import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';
import { JOURNEY_ENTRIES } from '../data/journey';
import { EASE } from './motion';

interface EndpointDef {
  id: string;
  method: 'GET' | 'POST';
  path: string;
  status: string;
  ms: number;
  jumpTo?: string;
  payload: () => unknown;
}

const ENDPOINTS: EndpointDef[] = [
  {
    id: 'about',
    method: 'GET',
    path: '/api/v1/engineers/jaisree',
    status: '200 OK',
    ms: 4,
    jumpTo: '#filter',
    payload: () => ({
      name: PROFILE.fullName,
      role: PROFILE.role,
      education: `${PROFILE.education} · ${PROFILE.institution}`,
      cgpa: Number(PROFILE.cgpa),
      awards: ['3× Academic Excellence Award', '1st Place — SIH Internal Hackathon 2026', '3rd Place — College Techno-Cultural Fest'],
      leadership: 'Additional Secretary — Coding Club, KEC',
      graduation: PROFILE.graduation,
      location: PROFILE.location,
      adaptability: 'Ready to learn anything based on requirement',
      certifications: PROFILE.certifications.map((c) => `${c.title} (${c.date})`),
      profiles: {
        github: PROFILE.contact.github.href,
        linkedin: PROFILE.contact.linkedin.href,
        leetcode: PROFILE.contact.leetcode.href,
      },
    }),
  },
  {
    id: 'projects',
    method: 'GET',
    path: '/api/v1/projects',
    status: '200 OK',
    ms: 6,
    jumpTo: '#controller',
    payload: () =>
      PROJECTS.map((p) => ({
        id: p.id,
        title: p.title,
        status: p.status,
        category: p.category,
        demo: p.links.demo && !p.links.demoIsPlaceholder ? p.links.demo : null,
      })),
  },
  {
    id: 'civicpulse',
    method: 'GET',
    path: '/api/v1/projects/civicpulse',
    status: '200 OK',
    ms: 8,
    jumpTo: '#controller',
    payload: () => {
      const p = PROJECTS.find((x) => x.id === 'civicpulse')!;
      return {
        title: p.title,
        subtitle: p.subtitle,
        stack: p.techStack,
        demoVideo: p.links.demo,
        decisions: p.engineeringDecisions,
      };
    },
  },
  {
    id: 'booking',
    method: 'GET',
    path: '/api/v1/projects/movie-booking',
    status: '200 OK',
    ms: 9,
    jumpTo: '#transaction',
    payload: () => {
      const p = PROJECTS.find((x) => x.id === 'movie-booking-system')!;
      return {
        title: p.title,
        architecture: '3 independent Spring Boot microservices + Kafka + PostgreSQL',
        services: ['Auth Service (JWT/RBAC/BCrypt)', 'Booking Service (Row Lock/Idempotency)', 'Chat Service (WebSocket/STOMP)'],
        stack: p.techStack,
      };
    },
  },
  {
    id: 'skills',
    method: 'GET',
    path: '/api/v1/skills',
    status: '200 OK',
    ms: 3,
    jumpTo: '#database',
    payload: () =>
      Object.fromEntries(SKILL_GROUPS.map((g) => [g.label, g.skills.map((s) => s.name)])),
  },
  {
    id: 'experience',
    method: 'GET',
    path: '/api/v1/experience',
    status: '200 OK',
    ms: 5,
    jumpTo: '#kafka',
    payload: () =>
      JOURNEY_ENTRIES.map((e) => ({
        period: e.period,
        type: e.category,
        title: e.title,
        organization: e.organization,
      })),
  },
  {
    id: 'hire',
    method: 'POST',
    path: '/api/v1/offers',
    status: '202 ACCEPTED',
    ms: 11,
    jumpTo: '#response',
    payload: () => ({
      message: 'Channel ready. Open mail composer to reach Jaisree directly.',
      email: PROFILE.contact.email,
      phone: PROFILE.phone,
      availability: PROFILE.contact.availabilityNote,
    }),
  },
];

const highlightJson = (obj: unknown): React.ReactNode => {
  const json = JSON.stringify(obj, null, 2);
  return json.split('\n').map((line, idx) => {
    const keyMatch = line.match(/^(\s*)"([^"]+)":\s*(.*)$/);
    if (keyMatch) {
      const [, indent, key, rest] = keyMatch;
      const cls = rest.startsWith('"')
        ? 'ap-str'
        : /^(true|false|null)/.test(rest)
        ? 'ap-kw'
        : /^\d/.test(rest)
        ? 'ap-num'
        : 'ap-p';
      return (
        <div key={idx}>
          {indent}
          <span className="ap-key">"{key}"</span>
          <span className="ap-p">: </span>
          <span className={cls}>{rest}</span>
        </div>
      );
    }
    const trimmed = line.trim();
    const cls = trimmed.startsWith('"') ? 'ap-str' : 'ap-p';
    return (
      <div key={idx} className={cls}>
        {line}
      </div>
    );
  });
};

export const ApiExplorer: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const [selected, setSelected] = useState<EndpointDef>(ENDPOINTS[0]);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<number>();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [open, onClose]);

  const send = (ep: EndpointDef) => {
    setSelected(ep);
    setLoading(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setLoading(false), 160);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-bg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Live API Explorer"
        >
          <motion.div
            className="api-modal"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="api-hd">
              <div className="api-title">
                <span className="pulse" />
                <span>API Explorer — jaisree-service:8080</span>
              </div>
              <button className="api-close" onClick={onClose} aria-label="Close API explorer">
                ESC ✕
              </button>
            </div>

            <div className="api-body">
              <nav className="api-list" aria-label="Available endpoints">
                {ENDPOINTS.map((ep) => {
                  const active = ep.id === selected.id;
                  return (
                    <button
                      key={ep.id}
                      type="button"
                      className={`api-ep ${active ? 'on' : ''}`}
                      onClick={() => send(ep)}
                    >
                      <span className={`ep-m ${ep.method === 'POST' ? 'post' : ''}`}>{ep.method}</span>
                      <span className="ep-p">{ep.path.replace('/api/v1', '')}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="api-out">
                <div className="api-meta">
                  <span className="ap-ok">{loading ? 'sending…' : selected.status}</span>
                  <span>
                    curl -X {selected.method} {selected.path}
                  </span>
                  <span className="ap-p">{selected.ms}ms</span>
                </div>

                <pre className="api-json">
                  {loading ? <span className="ap-p">awaiting response from service…</span> : highlightJson(selected.payload())}
                </pre>

                <div className="api-foot">
                  {selected.id === 'hire' ? (
                    <a
                      className="pill-link"
                      style={{ marginTop: 0 }}
                      href={`mailto:${PROFILE.contact.email}?subject=${encodeURIComponent('Opportunity for Jaisree')}`}
                    >
                      Open mail composer →
                    </a>
                  ) : selected.jumpTo ? (
                    <a className="retry" style={{ marginTop: 0 }} href={selected.jumpTo} onClick={onClose}>
                      Jump to {selected.jumpTo} section →
                    </a>
                  ) : (
                    <span />
                  )}
                  <span className="ap-p">Shortcut: Ctrl / ⌘ + K</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
