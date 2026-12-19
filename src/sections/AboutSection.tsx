import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Compass, GraduationCap, MapPin, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

type TabKey = 'whoami' | 'builds' | 'interests' | 'philosophy';

const TABS: Array<{ key: TabKey; command: string; label: string }> = [
  { key: 'whoami', command: 'whoami', label: 'Identity' },
  { key: 'builds', command: 'cat builds.md', label: 'What I Build' },
  { key: 'interests', command: 'ls interests/', label: 'Interests' },
  { key: 'philosophy', command: 'cat philosophy.yml', label: 'Philosophy' },
];

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('whoami');
  const reducedMotion = usePrefersReducedMotion();

  const currentTab = TABS.find((t) => t.key === activeTab) ?? TABS[0];

  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28 scroll-mt-20">
      <div className="section-container">
        <SectionHeader
          index="01"
          eyebrow="About Me — My Identity"
          title="Systems-minded engineer exploring the edge of backend and AI."
          description="An unconventional terminal view into who I am, what I build, and the engineering principles behind my work."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Terminal */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-8 rounded-2xl border border-line-strong bg-[#09061a]/95 text-[#f4f3ff] shadow-panel overflow-hidden"
          >
            {/* Window chrome */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-signal/80 shrink-0" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-signal/80 shrink-0" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-signal/80 shrink-0" />
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#b9b5d6] truncate">
                  <Terminal className="h-3.5 w-3.5 text-azure-core shrink-0" />
                  jaisree@universe:~/identity
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-signal">
                ● online
              </span>
            </div>

            {/* Command tabs */}
            <div
              role="tablist"
              aria-label="Identity terminal commands"
              className="flex overflow-x-auto gap-1.5 px-4 py-2.5 border-b border-white/10 bg-white/[0.015]"
            >
              {TABS.map((tab) => {
                const selected = tab.key === activeTab;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.key)}
                    className={`shrink-0 px-3 py-1.5 rounded-lg font-mono text-xs transition-colors border min-h-[36px] ${
                      selected
                        ? 'border-azure-core/60 bg-violet-core/25 text-white'
                        : 'border-white/10 bg-white/[0.02] text-[#b9b5d6] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    $ {tab.command}
                  </button>
                );
              })}
            </div>

            {/* Terminal body */}
            <div className="p-5 sm:p-7 min-h-[270px] flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs sm:text-sm text-azure-glow flex items-center gap-2 mb-4">
                  <span className="text-violet-glow">jaisree@dev</span>
                  <span className="text-[#847fa8]">:</span>
                  <span>~/{currentTab.command}</span>
                  <span
                    className="inline-block h-4 w-2 bg-azure-core terminal-caret"
                    aria-hidden="true"
                  />
                </p>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    {activeTab === 'whoami' && (
                      <>
                        <p className="text-[15px] sm:text-base leading-relaxed text-[#e9e6ff]">
                          {PROFILE.terminalBio.whoAmI}
                        </p>
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 font-mono text-xs sm:text-[13px] space-y-1.5 text-[#c7c3e6]">
                          <div>
                            <span className="text-violet-glow">name</span>
                            <span className="text-[#847fa8]"> = </span>
                            <span className="text-emerald-signal">"{PROFILE.fullName}"</span>
                          </div>
                          <div>
                            <span className="text-violet-glow">role</span>
                            <span className="text-[#847fa8]"> = </span>
                            <span className="text-emerald-signal">"{PROFILE.role}"</span>
                          </div>
                          <div>
                            <span className="text-violet-glow">degree</span>
                            <span className="text-[#847fa8]"> = </span>
                            <span className="text-emerald-signal">"{PROFILE.education}"</span>
                          </div>
                          <div>
                            <span className="text-violet-glow">cgpa</span>
                            <span className="text-[#847fa8]"> = </span>
                            <span className="text-azure-glow">{PROFILE.cgpa}</span>
                          </div>
                        </div>
                      </>
                    )}

                    {activeTab === 'builds' && (
                      <ul className="space-y-3">
                        {PROFILE.terminalBio.whatIBuild.map((line, i) => (
                          <li
                            key={line}
                            className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#e9e6ff]"
                          >
                            <span className="font-mono text-xs text-azure-core mt-1 shrink-0">
                              0{i + 1}
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {activeTab === 'interests' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {PROFILE.terminalBio.interests.map((interest) => (
                          <div
                            key={interest}
                            className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono text-xs text-[#e9e6ff]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-azure-core shrink-0" />
                            <span>{interest}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === 'philosophy' && (
                      <ul className="space-y-3">
                        {PROFILE.terminalBio.philosophy.map((principle) => (
                          <li
                            key={principle}
                            className="rounded-xl border-l-2 border-violet-glow bg-white/[0.03] px-4 py-3 text-sm sm:text-[15px] leading-relaxed text-[#e9e6ff]"
                          >
                            {principle}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#9b96be]">
                <span>Current focus: {PROFILE.terminalBio.currentFocus}</span>
              </div>
            </div>
          </motion.div>

          {/* Identity telemetry cards */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="glass-panel glass-panel-hover rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-9 w-9 rounded-xl bg-violet-core/15 border border-line flex items-center justify-center text-violet-glow">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Education
                </span>
              </div>
              <p className="font-display text-base font-semibold text-ink">
                {PROFILE.education}
              </p>
              <p className="text-sm text-ink-secondary mt-0.5">{PROFILE.institution}</p>
              <p className="font-mono text-xs text-azure-core mt-2">
                2023 – {PROFILE.graduation} · CGPA {PROFILE.cgpa}
              </p>
              <p className="text-[11px] text-ink-muted mt-1.5">
                {PROFILE.higherSecondary}
              </p>
            </div>

            <div className="glass-panel glass-panel-hover rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-9 w-9 rounded-xl bg-azure-core/15 border border-line flex items-center justify-center text-azure-core">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Base Coordinates
                </span>
              </div>
              <p className="font-display text-base font-semibold text-ink">
                {PROFILE.location}
              </p>
              <p className="text-sm text-ink-secondary mt-0.5">
                IST (UTC +05:30) · Open to remote & hybrid collaborations
              </p>
            </div>

            <div className="glass-panel glass-panel-hover rounded-2xl p-5 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-9 w-9 rounded-xl bg-emerald-signal/15 border border-line flex items-center justify-center text-emerald-signal">
                  <Compass className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Core Lens
                </span>
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Bridging reliable backend architecture (<Code2 className="inline h-3.5 w-3.5 text-violet-glow" /> Java, Spring Boot, SQL) with practical AI engineering (LLMs, RAG, LangGraph).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
