import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Beaker, Check, Code2, Lightbulb } from 'lucide-react';
import { LAB_EXPERIMENTS, LAB_TRACKS } from '../data/lab';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

export const EngineeringLabSection: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState<string>('all');
  const [activeId, setActiveId] = useState<string>(LAB_EXPERIMENTS[0].id);
  const reducedMotion = usePrefersReducedMotion();

  const filtered =
    selectedTrack === 'all'
      ? LAB_EXPERIMENTS
      : LAB_EXPERIMENTS.filter((exp) => exp.track === selectedTrack);

  const activeExperiment =
    filtered.find((e) => e.id === activeId) ?? filtered[0] ?? LAB_EXPERIMENTS[0];

  return (
    <section id="lab" className="relative py-20 sm:py-24 lg:py-28 scroll-mt-20">
      <div className="section-container">
        <SectionHeader
          index="03"
          eyebrow="Engineering Lab"
          title="How I reason through architectures, constraints, and AI systems."
          description="A research notebook of system design explorations, backend boundaries, database invariants, and LLM experiments."
        />

        {/* Track filter bar */}
        <div
          className="flex flex-wrap gap-2 mb-7"
          role="tablist"
          aria-label="Engineering lab tracks"
        >
          {LAB_TRACKS.map((track) => {
            const active = selectedTrack === track.id;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedTrack(track.id);
                  const firstMatch =
                    track.id === 'all'
                      ? LAB_EXPERIMENTS[0]
                      : LAB_EXPERIMENTS.find((e) => e.track === track.id);
                  if (firstMatch) setActiveId(firstMatch.id);
                }}
                className={`rounded-full border px-3.5 py-2 font-mono text-xs transition-colors min-h-[38px] ${
                  active
                    ? 'border-azure-core/60 bg-violet-core/20 text-ink'
                    : 'border-line bg-glass text-ink-secondary hover:border-line-strong hover:text-ink'
                }`}
              >
                {track.label}
              </button>
            );
          })}
        </div>

        {/* Lab bench layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Experiment list */}
          <div className="lg:col-span-5 space-y-3">
            {filtered.map((exp) => {
              const selected = exp.id === activeExperiment.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setActiveId(exp.id)}
                  className={`w-full text-left rounded-2xl border p-4 transition-all duration-200 ${
                    selected
                      ? 'glass-panel border-line-strong shadow-glow'
                      : 'border-line bg-glass/50 hover:border-line-strong hover:bg-glass'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className="font-mono text-[10px] uppercase tracking-widest"
                      style={{ color: exp.accent }}
                    >
                      {exp.code} · {exp.trackLabel}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: selected ? exp.accent : 'rgba(148,163,184,0.35)',
                        boxShadow: selected ? `0 0 8px ${exp.accent}` : 'none',
                      }}
                    />
                  </div>
                  <h3 className="font-display text-sm sm:text-[15px] font-semibold text-ink leading-snug">
                    {exp.title}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-deep/60 border border-line px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Lab Dossier */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExperiment.id}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="glass-panel rounded-2xl p-5 sm:p-7 h-full flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-line">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-9 w-9 rounded-xl border border-line flex items-center justify-center"
                        style={{
                          backgroundColor: `${activeExperiment.accent}1f`,
                          color: activeExperiment.accent,
                        }}
                      >
                        <Beaker className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                          {activeExperiment.code} · {activeExperiment.trackLabel}
                        </p>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">
                          {activeExperiment.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Problem Question */}
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-violet-glow mb-1.5">
                      <Lightbulb className="h-3.5 w-3.5" />
                      Hypothesis / Problem
                    </p>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-ink">
                      {activeExperiment.question}
                    </p>
                  </div>

                  {/* Approach */}
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-azure-core mb-1.5">
                      Engineering Approach
                    </p>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {activeExperiment.approach}
                    </p>
                  </div>

                  {/* Conceptual Snippet */}
                  <div className="rounded-xl border border-white/10 bg-[#08061a] text-[#e9e6ff] overflow-hidden">
                    <div className="flex items-center gap-2 px-3.5 py-2 border-b border-white/10 bg-white/[0.03] font-mono text-[11px] text-[#a5a0c8]">
                      <Code2 className="h-3.5 w-3.5 text-azure-core" />
                      {activeExperiment.snippetTitle}
                    </div>
                    <pre className="p-4 text-xs sm:text-[13px] font-mono leading-relaxed overflow-x-auto text-[#d7e8ff]">
                      <code>{activeExperiment.snippet}</code>
                    </pre>
                  </div>

                  {/* Takeaways */}
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-signal mb-2">
                      Key Takeaways
                    </p>
                    <ul className="space-y-2">
                      {activeExperiment.takeaways.map((note) => (
                        <li key={note} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                          <Check className="h-4 w-4 text-emerald-signal shrink-0 mt-0.5" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
