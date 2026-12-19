import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/skills';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SkillConstellation } from '../components/skills/SkillConstellation';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

export const SkillsSection: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState<string>(SKILL_GROUPS[0].id);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="skills" className="relative py-20 sm:py-24 lg:py-28 scroll-mt-20">
      <div className="section-container">
        <SectionHeader
          index="05"
          eyebrow="Technical Arsenal"
          title="An interconnected constellation of languages, frameworks, and AI tools."
          description="Grouped honestly by engineering domain — no arbitrary proficiency bars or made-up percentages."
        />

        {/* Interactive Constellation (Tablet & Desktop) */}
        <SkillConstellation
          activeGroupId={activeGroupId}
          onSelectGroup={setActiveGroupId}
        />

        {/* Structured Domain Cards (All breakpoints, stacks cleanly on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => {
            const active = group.id === activeGroupId;
            return (
              <motion.div
                key={group.id}
                onMouseEnter={() => setActiveGroupId(group.id)}
                onClick={() => setActiveGroupId(group.id)}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`glass-panel rounded-2xl p-5 transition-all duration-200 ${
                  active ? 'border-line-strong' : 'border-line'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: group.color,
                        boxShadow: `0 0 10px ${group.glow}`,
                      }}
                    />
                    <h3 className="font-display text-base font-semibold text-ink">
                      {group.label}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-ink-muted">{group.code}</span>
                </div>

                <p className="text-xs leading-relaxed text-ink-secondary mb-4">
                  {group.description}
                </p>

                <ul className="space-y-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="rounded-xl border border-line bg-deep/45 px-3 py-2"
                    >
                      <span className="block font-mono text-xs font-medium text-ink">
                        {skill.name}
                      </span>
                      <span className="block text-[11px] text-ink-muted mt-0.5 leading-snug">
                        {skill.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
