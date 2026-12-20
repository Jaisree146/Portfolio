import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { LayerHead, Split, EASE } from '../components/motion';
import { SKILL_GROUPS, type SkillGroup } from '../data/skills';

const ORDER = ['backend', 'languages', 'databases', 'cloud', 'ai', 'frontend'];
const GROUPS = ORDER.map((id) => SKILL_GROUPS.find((g) => g.id === id)).filter(Boolean) as SkillGroup[];

const FILTERS = [
  { id: 'all', label: 'ALL', sql: 'SELECT domain, stack FROM jaisree.skills ORDER BY relevance_to_backend DESC;' },
  { id: 'backend', label: 'Backend', sql: "SELECT domain, stack FROM jaisree.skills WHERE domain = 'Backend';" },
  { id: 'ai', label: 'AI & Agents', sql: "SELECT domain, stack FROM jaisree.skills WHERE domain = 'AI & Agentic Systems';" },
  { id: 'cloud', label: 'Cloud & Tools', sql: "SELECT domain, stack FROM jaisree.skills WHERE domain = 'Cloud & Developer Tools';" },
  { id: 'databases', label: 'Databases', sql: "SELECT domain, stack FROM jaisree.skills WHERE domain = 'Databases';" },
  { id: 'languages', label: 'Languages', sql: "SELECT domain, stack FROM jaisree.skills WHERE domain = 'Languages';" },
  { id: 'frontend', label: 'Frontend', sql: "SELECT domain, stack FROM jaisree.skills WHERE domain = 'Frontend';" },
];

const Highlighted: React.FC<{ s: string }> = ({ s }) => {
  const parts = s.split(/(\bSELECT\b|\bFROM\b|\bWHERE\b|\bORDER BY\b|\bDESC\b|'[^']*')/);
  return (
    <>
      {parts.map((p, i) =>
        /^(SELECT|FROM|WHERE|ORDER BY|DESC)$/.test(p) ? (
          <span key={i} className="kw">{p}</span>
        ) : /^'[^']*'$/.test(p) ? (
          <span key={i} className="fn">{p}</span>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </>
  );
};

export const Database: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20% 0px' });
  const [filterId, setFilterId] = useState('all');
  const [n, setN] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<{ name: string; note: string; domain: string } | null>(null);

  const currentFilter = FILTERS.find((f) => f.id === filterId) ?? FILTERS[0];
  const sql = currentFilter.sql;
  const done = n >= sql.length;

  const visibleGroups = filterId === 'all' ? GROUPS : GROUPS.filter((g) => g.id === filterId);

  useEffect(() => {
    if (!inView || done) return;
    const t = window.setTimeout(() => setN((x) => Math.min(sql.length, x + 3)), 16);
    return () => window.clearTimeout(t);
  }, [inView, n, done, sql.length]);

  const applyFilter = (id: string) => {
    if (id === filterId) return;
    setFilterId(id);
    setN(0);
    setSelectedSkill(null);
  };

  return (
    <section className="layer pad" id="database">
      <LayerHead num="L05" name="SkillRepository" ann="extends JpaRepository<Skill, Long>" />
      <Split className="h2" text="Down at the / *data* layer." />

      <div className="sql-pills" role="tablist" aria-label="Filter skills query">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filterId === f.id}
            className={`sql-pill ${filterId === f.id ? 'on' : ''}`}
            onClick={() => applyFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div ref={ref} className="query">
        <span style={{ color: 'var(--mute)' }}>jaisree=# </span>
        <Highlighted s={sql.slice(0, n)} />
        {!done && <span className="caret" />}
      </div>

      {done && (
        <>
          <table className="rs">
            <thead>
              <tr>
                <th>DOMAIN</th>
                <th>STACK — hover or click any skill to inspect usage</th>
              </tr>
            </thead>
            <tbody>
              {visibleGroups.map((g, i) => (
                <motion.tr
                  key={g.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.45, ease: EASE }}
                >
                  <td className="dom">
                    <small>{String(i + 1).padStart(2, '0')}</small>
                    {g.label}
                  </td>
                  <td className="stack">
                    {g.skills.map((s) => {
                      const active = selectedSkill?.name === s.name && selectedSkill?.domain === g.label;
                      return (
                        <button
                          key={s.name}
                          type="button"
                          className={`sk-btn ${active ? 'on' : ''}`}
                          onMouseEnter={() => setSelectedSkill({ name: s.name, note: s.note, domain: g.label })}
                          onClick={() => setSelectedSkill({ name: s.name, note: s.note, domain: g.label })}
                        >
                          {s.name}
                        </button>
                      );
                    })}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          <div className="sk-inspect" aria-live="polite">
            {selectedSkill ? (
              <>
                <span className="sk-tag">{selectedSkill.domain}</span>
                <b>{selectedSkill.name}</b>
                <span className="sk-sep">—</span>
                <span>{selectedSkill.note}</span>
              </>
            ) : (
              <span className="sk-hint">Select or hover a skill above to inspect where it is used.</span>
            )}
          </div>

          <motion.div className="rs-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
            ({visibleGroups.length} {visibleGroups.length === 1 ? 'row' : 'rows'},{' '}
            {visibleGroups.reduce((a, g) => a + g.skills.length, 0)} skills) — query returned in{' '}
            {filterId === 'all' ? '0.004' : '0.002'} s
          </motion.div>
        </>
      )}
    </section>
  );
};
