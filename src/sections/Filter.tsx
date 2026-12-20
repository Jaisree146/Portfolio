import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { LayerHead, Split, Fade, EASE } from '../components/motion';
import { PROFILE } from '../data/profile';
import cert from '../assets/oracle-java-certificate.jpg';

const header = { alg: 'HS256', typ: 'JWT' };
const payload = {
  sub: 'jaisree-bg',
  name: PROFILE.fullName,
  roles: ['BACKEND_ENGINEER', 'SPRING_BOOT', 'MICROSERVICES'],
  edu: 'M.Sc. Software Systems · KEC',
  cgpa: 9.5,
  awards: '3× Academic Excellence',
  focus: ['Backend', 'DSA', 'Cloud', 'Agentic AI'],
  open_to: 'SDE / Backend internships',
  adaptability: 'Ready to learn anything on requirement',
  exp: 'never',
};
const b64 = (o: object) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
const T1 = b64(header);
const T2 = b64(payload);
const T3 = 'Xk9vR2xQbFNwcmluZ0Jvb3RfUmVhZHk';

const Val: React.FC<{ v: unknown }> = ({ v }) =>
  typeof v === 'number' ? (
    <span className="n">{v}</span>
  ) : Array.isArray(v) ? (
    <span className="p">
      [{v.map((x, i) => (
        <React.Fragment key={x}>
          <span className="s">"{x}"</span>
          {i < v.length - 1 && ', '}
        </React.Fragment>
      ))}]
    </span>
  ) : (
    <span className="s">"{String(v)}"</span>
  );

const Obj: React.FC<{ o: Record<string, unknown>; start: number; go: boolean }> = ({ o, start, go }) => {
  const e = Object.entries(o);
  return (
    <div>
      <span className="p">{'{'}</span>
      {e.map(([k, v], i) => (
        <motion.div
          key={k}
          style={{ paddingLeft: 18 }}
          initial={{ opacity: 0, x: -8 }}
          animate={go ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: start + i * 0.09, duration: 0.4 }}
        >
          <span className="k">"{k}"</span>
          <span className="p">: </span>
          <Val v={v} />
          {i < e.length - 1 && <span className="p">,</span>}
        </motion.div>
      ))}
      <span className="p">{'}'}</span>
    </div>
  );
};

const Jwt: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const go = useInView(ref, { once: true, margin: '-15% 0px' });
  const chars = (s: string, d: number, cls: string) => (
    <motion.span
      className={cls}
      initial={{ opacity: 0 }}
      animate={go ? { opacity: 1 } : {}}
      transition={{ delay: d, duration: 0.6 }}
    >
      {s}
    </motion.span>
  );
  return (
    <div className="jwt" ref={ref}>
      <div className="eyebrow">Authorization: Bearer</div>
      <div className="token">
        {chars(T1, 0.1, 't1')}
        {chars('.', 0.3, 'p')}
        {chars(T2, 0.35, 't2')}
        {chars('.', 0.6, 'p')}
        {chars(T3, 0.65, 't3')}
      </div>
      <div className="part">
        <div className="lbl t1">HEADER</div>
        <Obj o={header} start={0.9} go={go} />
      </div>
      <div className="part">
        <div className="lbl t2">PAYLOAD · CLAIMS</div>
        <Obj o={payload} start={1.1} go={go} />
      </div>
      <motion.div
        className="verified"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={go ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 2, duration: 0.5, ease: EASE }}
      >
        <span className="pulse" /> signature verified — principal authenticated
      </motion.div>
    </div>
  );
};

export const Filter: React.FC = () => {
  const [certOpen, setCertOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const activeCert = PROFILE.certifications[0];

  useEffect(() => {
    if (!certOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertOpen(false);
    };
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [certOpen]);

  const copyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      setCopiedId(false);
    }
  };

  return (
    <section className="layer pad" id="filter">
      <LayerHead num="L01" name="SecurityFilterChain" ann="JwtAuthenticationFilter.doFilter()" />
      <div className="auth-grid">
        <div>
          <Split className="h2" text="First, *who* / is she?" />
          <Fade delay={0.2}>
            <p className="bio" style={{ marginTop: 40 }}>
              An integrated M.Sc. Software Systems student at Kongu Engineering College who fell for the <em>backend</em> —
              the transactions, the invariants, the clean service boundaries nobody notices until they break. Strongest
              in Java &amp; Spring Boot, and always ready to learn <em>anything</em> a problem or team requires.
            </p>
          </Fade>
          <div className="nums">
            {[
              ['9.5', '/10', 'CGPA, 2023 – 2028'],
              ['3', '×', 'Academic Excellence Awards'],
              ['1', 'st', 'SIH Internal Hackathon 2026'],
              ['98', '%', 'Class XII, CJM HSS Erode'],
            ].map(([v, s, d], i) => (
              <Fade key={d} delay={0.1 + i * 0.1}>
                <div className="v">
                  {v}
                  <sup>{s}</sup>
                </div>
                <div className="d">{d}</div>
              </Fade>
            ))}
          </div>
          {PROFILE.certifications.map((c) => (
            <Fade key={c.id} delay={0.2}>
              <button
                type="button"
                className="cert-row cert-btn"
                onClick={() => setCertOpen(true)}
                aria-label="Inspect Oracle Certified Foundations Associate certificate full size"
              >
                <img src={cert} alt={`${c.title} certificate`} loading="lazy" />
                <div>
                  <h4>Oracle Certified Foundations Associate, Java</h4>
                  <p>
                    {c.issuer}
                    <br />
                    {c.date} · ID {c.credentialId}
                  </p>
                  <span className="cert-cta">Inspect certificate ↗</span>
                </div>
              </button>
            </Fade>
          ))}
        </div>
        <Jwt />
      </div>

      <AnimatePresence>
        {certOpen && activeCert && (
          <motion.div
            className="modal-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCertOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Oracle Java Certificate preview"
          >
            <motion.div
              className="cert-modal"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="api-hd">
                <div className="api-title">
                  <span className="pulse" />
                  <span>{activeCert.title} — {activeCert.subtitle}</span>
                </div>
                <button className="api-close" onClick={() => setCertOpen(false)} aria-label="Close certificate preview">
                  ESC ✕
                </button>
              </div>
              <div className="cert-modal-body">
                <img src={cert} alt={`${activeCert.title} certificate`} />
                <div className="cert-modal-foot">
                  <span>
                    Issued {activeCert.date} · ID: <b>{activeCert.credentialId}</b>
                  </span>
                  <button type="button" className="retry" style={{ marginTop: 0 }} onClick={() => copyId(activeCert.credentialId)}>
                    {copiedId ? '✓ ID copied' : 'Copy credential ID'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
