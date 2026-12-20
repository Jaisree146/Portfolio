import React from 'react';
import { motion } from 'framer-motion';
import { Endpoint, Reveal } from '../components/ui';
import { SKILL_GROUPS, type SkillGroup } from '../data/skills';

const ORDER = ['backend', 'languages', 'databases', 'cloud', 'ai', 'frontend'];
const groups = ORDER.map((id) => SKILL_GROUPS.find((g) => g.id === id)).filter(Boolean) as SkillGroup[];
const artifact = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const left = groups.slice(0, 3);
const right = groups.slice(3);

const Tree: React.FC<{ list: SkillGroup[]; showCmd?: boolean; showOk?: boolean; base: number }> = ({ list, showCmd, showOk, base }) => {
  let k = base;
  const line = (child: React.ReactNode, cls: string, key: string) => {
    const d = k++ * 0.045;
    return (
      <motion.div
        key={key}
        className={cls}
        initial={{ opacity: 0, x: -8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ delay: d, duration: 0.3 }}
      >
        {child}
      </motion.div>
    );
  };
  return (
    <Reveal className="panel tree">
      {showCmd && (
        <div className="cmd">
          <b>$</b> mvn dependency:tree -Dartifact=jaisree
        </div>
      )}
      {list.map((g) => (
        <React.Fragment key={g.id}>
          {line(
            <>
              [INFO] dev.jaisree:{artifact(g.label)} <span>:{g.code.toLowerCase()}</span>
            </>,
            'grp',
            g.id
          )}
          {g.skills.map((s, i) =>
            line(
              <>
                <span className="br">{i === g.skills.length - 1 ? '└── ' : '├── '}</span>
                {artifact(s.name)}
                <span className="sc">:compile</span>
                <span className="note">// {s.note}</span>
              </>,
              'leaf',
              g.id + s.name
            )
          )}
        </React.Fragment>
      ))}
      {showOk && line(<>[INFO] BUILD SUCCESS — 0 conflicts, all dependencies resolved</>, 'ok', 'ok')}
    </Reveal>
  );
};

export const Dependencies: React.FC = () => (
  <section id="deps">
    <div className="wrap">
      <Endpoint verb="GET" path="/api/v1/dependencies" />
      <Reveal>
        <h2 className="h2">
          Her stack, <em>resolved</em>.
        </h2>
        <p className="lede">
          Backend first, always. Hover any dependency to see where she used it in a real project.
        </p>
      </Reveal>
      <div className="deps">
        <Tree list={left} showCmd base={0} />
        <Tree list={right} showOk base={4} />
      </div>
    </div>
  </section>
);
