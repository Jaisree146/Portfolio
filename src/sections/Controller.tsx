import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LayerHead, Split, Fade, EASE } from '../components/motion';
import { PROJECTS, type ProjectItem } from '../data/projects';

const ROUTES: Array<{ id: string; path: string; title: string }> = [
  { id: 'movie-booking-system', path: '/movie-booking', title: 'Movie *Booking*' },
  { id: 'careerforge', path: '/careerforge', title: 'Career*Forge*' },
  { id: 'civicpulse', path: '/civicpulse', title: 'Civic*Pulse*' },
  { id: 'hiremind', path: '/hiremind', title: 'Hire*Mind*' },
  { id: 'wiperecov', path: '/wiperecov', title: 'Wipe*Recov*' },
];

const Title: React.FC<{ t: string }> = ({ t }) => {
  const parts = t.split(/\*(.+?)\*/);
  return (
    <span className="title">
      {parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : <React.Fragment key={i}>{p}</React.Fragment>))}
    </span>
  );
};

const Route: React.FC<{ r: (typeof ROUTES)[number]; p: ProjectItem; open: boolean; toggle: () => void; i: number }> = ({ r, p, open, toggle, i }) => {
  const label = (id: string) => p.architecture.nodes.find((n) => n.id === id)?.label ?? id;
  return (
    <motion.div
      className={`route ${open ? 'open' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay: i * 0.06 }}
    >
      <span className="sweep" />
      <button className="route-btn" onClick={toggle} aria-expanded={open}>
        <span className="map">
          @GetMapping(<b>"{r.path}"</b>)
        </span>
        <span>
          <Title t={r.title} />
          <span className="subt">{p.subtitle}</span>
        </span>
        <span className="arrow" aria-hidden>
          →
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            style={{ overflow: 'hidden' }}
          >
            <div className="route-body">
              <div className="meta">
                <div>{p.code}</div>
                <div>{p.category}</div>
                <div className="st">● {p.status}</div>
              </div>
              <div>
                <p className="summary">{p.overview}</p>
                <div className="cols">
                  <div>
                    <h5>ENGINEERING DECISIONS</h5>
                    <ul>
                      {p.engineeringDecisions.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5>REQUEST FLOW</h5>
                    {p.architecture.flows.map((f, k) => (
                      <motion.div
                        key={k}
                        className="flowline"
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + k * 0.08 }}
                      >
                        <span>{label(f.from)}</span>
                        <span className="wire" />
                        <span style={{ textAlign: 'right' }}>
                          {label(f.to)}
                          <small>{f.label}</small>
                        </span>
                      </motion.div>
                    ))}
                    {p.challenges[0] && (
                      <>
                        <h5 style={{ marginTop: 28 }}>HARDEST PROBLEM</h5>
                        <ul>
                          <li>
                            <b style={{ color: 'var(--paper)', fontWeight: 450 }}>{p.challenges[0].challenge}</b>
                            <br />
                            {p.challenges[0].solution}
                          </li>
                        </ul>
                      </>
                    )}
                  </div>
                </div>
                <div className="tags">
                  {p.techStack.map((t) => (
                    <span key={t}>{t.replace(/\s+/g, '')}</span>
                  ))}
                </div>
                {p.links.demo && !p.links.demoIsPlaceholder && (
                  <a className="pill-link" href={p.links.demo} target="_blank" rel="noreferrer">
                    ▶ {p.links.demoLabel ?? 'Watch demo'}
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const Controller: React.FC = () => {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="layer pad" id="controller">
      <LayerHead num="L02" name="ProjectController" ann={`${ROUTES.length} mappings registered`} />
      <Fade>
        <div className="ann-code">
          @RestController
          <br />
          @RequestMapping(<span>"/api/v1/projects"</span>)
        </div>
      </Fade>
      <Split className="h2" text="Things I've / *shipped* & *building.*" />
      <div className="routes">
        {ROUTES.map((r, i) => {
          const p = PROJECTS.find((x) => x.id === r.id);
          if (!p) return null;
          return <Route key={r.id} r={r} p={p} i={i} open={open === r.id} toggle={() => setOpen(open === r.id ? null : r.id)} />;
        })}
      </div>
    </section>
  );
};
