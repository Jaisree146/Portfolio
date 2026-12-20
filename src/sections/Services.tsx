import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Endpoint, Reveal } from '../components/ui';
import { PROJECTS, type ProjectItem } from '../data/projects';

// Backend-first ordering: what a backend recruiter wants to see first.
const ORDER = ['movie-booking-system', 'careerforge', 'civicpulse', 'hiremind', 'wiperecov'];
const PORTS: Record<string, string> = {
  'movie-booking-system': ':8081 · :8082 · :8083',
  careerforge: ':8080',
  civicpulse: ':5000',
  hiremind: ':7070',
  wiperecov: ':9090',
};
const BACKEND_TECH = /java|spring|kafka|postgres|jpa|hibernate|jwt|rest|mysql|websocket|stomp|flask|docker|aws/i;

const sorted = ORDER.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean) as ProjectItem[];

const Service: React.FC<{ p: ProjectItem; open: boolean; onToggle: () => void; i: number }> = ({ p, open, onToggle, i }) => {
  const label = (id: string) => p.architecture.nodes.find((n) => n.id === id)?.label ?? id;
  const isUp = p.status === 'Demo Available';
  return (
    <Reveal delay={i * 0.05}>
      <motion.article layout className={`panel svc ${open ? 'open' : ''}`}>
        <button className="svc-head" onClick={onToggle} aria-expanded={open}>
          <div className="svc-port">
            <b>{p.code}</b>
            {PORTS[p.id]}
          </div>
          <div>
            <h3>{p.title}</h3>
            <p className="sub">{p.subtitle}</p>
            <div className="chips">
              {p.techStack.slice(0, 7).map((t) => (
                <span key={t} className={`chip ${BACKEND_TECH.test(t) ? 'hot' : ''}`}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="svc-side">
            <span className={`status ${isUp ? 'up' : ''}`}>
              <i /> {isUp ? 'UP · demo live' : 'DEPLOYING · in build'}
            </span>
            <span className="plus" aria-hidden>
              +
            </span>
          </div>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div className="svc-body">
                <div>
                  <h5>// THE PROBLEM</h5>
                  <p>{p.problemStatement}</p>
                  <h5>// ENGINEERING DECISIONS</h5>
                  <ul>
                    {p.engineeringDecisions.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  {p.links.demo && !p.links.demoIsPlaceholder && (
                    <div className="links">
                      <a className="btn btn-primary btn-sm" href={p.links.demo} target="_blank" rel="noreferrer">
                        ▶ {p.links.demoLabel ?? 'Watch demo'}
                      </a>
                    </div>
                  )}
                </div>
                <div>
                  <h5>// REQUEST FLOW</h5>
                  <div className="flows">
                    {p.architecture.flows.map((f, k) => (
                      <motion.div
                        key={k}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + k * 0.07 }}
                      >
                        <div className="flow">
                          <span className="n">{label(f.from)}</span>
                          <span className="arr" />
                          <span className="n">{label(f.to)}</span>
                        </div>
                        <div className="flow-lbl">{f.label}</div>
                      </motion.div>
                    ))}
                  </div>
                  {p.challenges[0] && (
                    <>
                      <h5 style={{ marginTop: 20 }}>// HARDEST BUG, SOLVED</h5>
                      <p style={{ marginBottom: 6 }}>
                        <b style={{ color: 'var(--text)' }}>{p.challenges[0].challenge}</b>
                      </p>
                      <p>{p.challenges[0].solution}</p>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </Reveal>
  );
};

export const Services: React.FC = () => {
  const [open, setOpen] = useState<string | null>('movie-booking-system');
  return (
    <section id="services">
      <div className="wrap">
        <Endpoint verb="GET" path="/api/v1/services" />
        <Reveal>
          <h2 className="h2">
            Deployed <em>services</em>.
          </h2>
          <p className="lede">
            Every project is a running system with real constraints. Expand one to see the problem, the decisions behind
            it, and how requests flow through it.
          </p>
        </Reveal>
        <div className="services">
          {sorted.map((p, i) => (
            <Service key={p.id} p={p} i={i} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} />
          ))}
        </div>
      </div>
    </section>
  );
};
