import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

type N = { id: string; x: number; y: number; label: string; sub: string; color?: string };

const NODES: N[] = [
  { id: 'client', x: 70, y: 220, label: 'Recruiter', sub: 'you, right now' },
  { id: 'gw', x: 220, y: 220, label: 'API Gateway', sub: 'JWT filter' },
  { id: 'auth', x: 390, y: 80, label: 'auth-service', sub: 'BCrypt · RBAC' },
  { id: 'book', x: 390, y: 220, label: 'booking-svc', sub: 'row locks' },
  { id: 'chat', x: 390, y: 360, label: 'chat-service', sub: 'WebSocket' },
  { id: 'kafka', x: 560, y: 145, label: 'Kafka', sub: 'event bus', color: '#f2a93b' },
  { id: 'pg', x: 560, y: 295, label: 'PostgreSQL', sub: 'per-service', color: '#5fa8e8' },
];
const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

const EDGES: Array<[string, string, string]> = [
  ['client', 'gw', '#9be06a'],
  ['gw', 'auth', '#9be06a'],
  ['gw', 'book', '#9be06a'],
  ['gw', 'chat', '#9be06a'],
  ['auth', 'kafka', '#f2a93b'],
  ['book', 'kafka', '#f2a93b'],
  ['book', 'pg', '#5fa8e8'],
  ['chat', 'pg', '#5fa8e8'],
  ['kafka', 'chat', '#f2a93b'],
];

const pathFor = (a: N, b: N) => {
  const mx = (a.x + b.x) / 2;
  return `M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`;
};

const REQUESTS = [
  ['POST', '/auth/login', 201],
  ['GET', '/shows?page=0&sort=time', 200],
  ['POST', '/bookings  Idempotency-Key', 201],
  ['PUBLISH', 'booking.confirmed → kafka', 202],
  ['POST', '/bookings  seat=C4', 409],
  ['SEND', '/app/chat.support (STOMP)', 200],
  ['POST', '/auth/refresh', 200],
  ['PATCH', '/admin/reps/17 PENDING→ACTIVE', 200],
  ['GET', '/actuator/health', 200],
  ['CONSUME', 'seat.hold.expired', 200],
] as const;

const Ticker: React.FC = () => {
  const [rows, setRows] = useState<Array<{ k: number; r: (typeof REQUESTS)[number]; ms: number }>>([]);
  useEffect(() => {
    let k = 0;
    const push = () => {
      const r = REQUESTS[k % REQUESTS.length];
      setRows((prev) => [{ k: k++, r, ms: 3 + Math.round(Math.random() * 38) }, ...prev].slice(0, 5));
    };
    push();
    const t = window.setInterval(push, 1100);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="ticker">
      {rows.map(({ k, r, ms }) => (
        <motion.div key={k} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <span className={r[2] >= 400 ? 'c4' : 'c2'}>{r[2]}</span>
          <span>{r[0]}</span>
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{r[1]}</span>
          <span className="ms">{ms}ms</span>
        </motion.div>
      ))}
    </div>
  );
};

const Topology: React.FC = () => (
  <div className="panel topo">
    <div className="topo-bar">
      <span>● live topology · movie-booking-platform</span>
      <span style={{ color: 'var(--spring)' }}>3/3 services UP</span>
    </div>
    <svg viewBox="0 0 640 440" role="img" aria-label="Animated microservices topology: gateway, auth, booking and chat services connected to Kafka and PostgreSQL">
      <defs>
        {EDGES.map(([a, b], i) => (
          <path key={i} id={`e${i}`} d={pathFor(byId[a], byId[b])} />
        ))}
      </defs>
      {EDGES.map((_, i) => (
        <use key={i} href={`#e${i}`} className="wire" />
      ))}
      {EDGES.map(([, , c], i) =>
        [0, 1].map((j) => (
          <circle key={`${i}-${j}`} r={3.2} fill={c} style={{ filter: `drop-shadow(0 0 5px ${c})` }}>
            <animateMotion dur={`${2.2 + (i % 3) * 0.6}s`} begin={`${i * 0.35 + j * 1.3}s`} repeatCount="indefinite" rotate="auto">
              <mpath href={`#e${i}`} />
            </animateMotion>
          </circle>
        ))
      )}
      {NODES.map((n, i) => (
        <motion.g
          key={n.id}
          className="node"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 + i * 0.09, type: 'spring', stiffness: 220, damping: 18 }}
          style={{ transformOrigin: `${n.x}px ${n.y}px` }}
        >
          <rect x={n.x - 58} y={n.y - 24} width={116} height={48} rx={10} style={n.color ? { stroke: n.color } : undefined} />
          <circle cx={n.x - 44} cy={n.y - 8} r={3} fill={n.color ?? '#6db33f'}>
            <animate attributeName="opacity" values="1;.25;1" dur="1.8s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
          </circle>
          <text x={n.x - 36} y={n.y - 4}>{n.label}</text>
          <text x={n.x - 36} y={n.y + 12} className="sub">{n.sub}</text>
        </motion.g>
      ))}
    </svg>
    <Ticker />
  </div>
);

export const Hero: React.FC<{ ready: boolean }> = ({ ready }) => {
  const item = (d: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.75, delay: d, ease: [0.22, 1, 0.36, 1] },
  });
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <motion.div {...item(0.05)} className="hero-tag">
            <span className="dot" /> Open to SDE / Backend internships · {PROFILE.location.split(',')[0]}, India
          </motion.div>
          <motion.h1 {...item(0.15)} className="h1">
            Jaisree B G<br />
            <span className="grad">builds the backend.</span>
          </motion.h1>
          <motion.p {...item(0.28)} className="hero-sub">
            A <b>Java &amp; Spring Boot</b> engineer who designs <b>microservices</b> that stay correct under pressure —
            JWT-secured auth, Kafka-driven events, and booking flows where two people can <b>never</b> grab the same seat.
          </motion.p>
          <motion.div {...item(0.4)} className="hero-cta">
            <a href="#offers" className="btn btn-primary">POST /offers →</a>
            <a href="#lock-demo" className="btn btn-ghost">Try her concurrency demo</a>
          </motion.div>
          <motion.div {...item(0.52)} className="hero-facts">
            <div><b>9.5</b>CGPA · M.Sc. Software Systems</div>
            <div><b>1st</b>SIH Internal 2026</div>
            <div><b>OCFA</b>Oracle Java certified</div>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {ready && <Topology />}
        </motion.div>
      </div>
    </section>
  );
};
