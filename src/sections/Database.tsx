import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { LayerHead, Split, EASE } from '../components/motion';
import { SKILL_GROUPS, type SkillGroup } from '../data/skills';

const ORDER = ['backend', 'languages', 'databases', 'cloud', 'ai', 'frontend'];
const GROUPS = ORDER.map((id) => SKILL_GROUPS.find((g) => g.id === id)).filter(Boolean) as SkillGroup[];

const SQL = "SELECT domain, stack FROM jaisree.skills ORDER BY relevance_to_backend DESC;";

const Highlighted: React.FC<{ s: string }> = ({ s }) => {
  const parts = s.split(/(\bSELECT\b|\bFROM\b|\bORDER BY\b|\bDESC\b)/);
  return (
    <>
      {parts.map((p, i) =>
        /^(SELECT|FROM|ORDER BY|DESC)$/.test(p) ? <span key={i} className="kw">{p}</span> : <React.Fragment key={i}>{p}</React.Fragment>
      )}
    </>
  );
};

export const Database: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20% 0px' });
  const [n, setN] = useState(0);
  const done = n >= SQL.length;

  useEffect(() => {
    if (!inView || done) return;
    const t = window.setTimeout(() => setN((x) => Math.min(SQL.length, x + 2)), 22);
    return () => window.clearTimeout(t);
  }, [inView, n, done]);

  return (
    <section className="layer pad" id="database">
      <LayerHead num="L05" name="SkillRepository" ann="extends JpaRepository<Skill, Long>" />
      <Split className="h2" text="Down at the / *data* layer." />
      <div ref={ref} className="query">
        <span style={{ color: 'var(--mute)' }}>jaisree=# </span>
        <Highlighted s={SQL.slice(0, n)} />
        {!done && <span className="caret" />}
      </div>
      {done && (
        <>
          <table className="rs">
            <thead>
              <tr>
                <th>DOMAIN</th>
                <th>STACK — hover for where it was used</th>
              </tr>
            </thead>
            <tbody>
              {GROUPS.map((g, i) => (
                <motion.tr key={g.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.09, duration: 0.6, ease: EASE }}>
                  <td className="dom">
                    <small>{String(i + 1).padStart(2, '0')}</small>
                    {g.label}
                  </td>
                  <td className="stack">
                    {g.skills.map((s) => (
                      <span key={s.name} title={s.note}>
                        {s.name}
                      </span>
                    ))}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          <motion.div className="rs-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            ({GROUPS.length} rows, {GROUPS.reduce((a, g) => a + g.skills.length, 0)} skills) — query returned in 0.004 s
          </motion.div>
        </>
      )}
    </section>
  );
};
