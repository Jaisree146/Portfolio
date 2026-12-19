import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Briefcase,
  Expand,
  GraduationCap,
  ShieldCheck,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { JOURNEY_ENTRIES, type JourneyEntry } from '../data/journey';
import { PROFILE } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import oracleCertImg from '../assets/oracle-java-certificate.jpg';

const CATEGORY_ICON: Record<JourneyEntry['category'], React.FC<{ className?: string }>> = {
  internship: Briefcase,
  hackathon: Trophy,
  achievement: Award,
  education: GraduationCap,
  leadership: Users,
  certification: ShieldCheck,
};

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Milestones' },
  { id: 'internship', label: 'Experience' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'certification', label: 'Certifications' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'achievement', label: 'Awards' },
  { id: 'education', label: 'Education' },
] as const;

export const JourneySection: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string>(JOURNEY_ENTRIES[0].id);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const visibleEntries =
    filter === 'all'
      ? JOURNEY_ENTRIES
      : JOURNEY_ENTRIES.filter((entry) => entry.category === filter);

  const oracleCert = PROFILE.certifications[0];

  useEffect(() => {
    if (!certModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertModalOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [certModalOpen]);

  return (
    <section id="journey" className="relative py-20 sm:py-24 lg:py-28 scroll-mt-20">
      <div className="section-container">
        <SectionHeader
          index="04"
          eyebrow="My Journey & Credentials"
          title="Milestones across engineering, leadership, certifications, and academics."
          description="Tracing key chapters from Kongu Engineering College (CGPA 9.5) and Presidio Software Engineer internship to SIH Internal Hackathon 2026 and Oracle Java certification."
        />

        {/* Featured Certificate Showcase Card */}
        {oracleCert && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-2xl p-5 sm:p-6 mb-12 border-line-strong"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => setCertModalOpen(true)}
                  className="group relative block w-full overflow-hidden rounded-xl border border-line bg-white shadow-panel focus:outline-none"
                  aria-label="Inspect Oracle Certified Foundations Associate certificate full size"
                >
                  <img
                    src={oracleCertImg}
                    alt={`${oracleCert.title} — ${oracleCert.subtitle} awarded to ${oracleCert.holder}`}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#09061a]/85 px-3 py-1.5 font-mono text-[10px] text-white backdrop-blur-md border border-white/15">
                    <Expand className="h-3 w-3 text-azure-core" />
                    Inspect Certificate
                  </span>
                </button>
              </div>

              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-signal/40 bg-rose-signal/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-rose-signal">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Verified Certification
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  {oracleCert.title}
                </h3>
                <p className="text-base text-violet-glow font-medium">
                  {oracleCert.subtitle}
                </p>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Recognized by {oracleCert.issuer} for demonstrating strong foundations in the Java programming language, object-oriented principles, and core platform concepts.
                </p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-line bg-deep/50 px-3.5 py-2.5">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      Issued On
                    </span>
                    <span className="block font-mono text-xs text-ink mt-0.5">
                      {oracleCert.date}
                    </span>
                  </div>
                  <div className="rounded-xl border border-line bg-deep/50 px-3.5 py-2.5 sm:col-span-2">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      Credential ID
                    </span>
                    <span className="block font-mono text-xs text-azure-core mt-0.5 break-all">
                      {oracleCert.credentialId}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setCertModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-violet-core/15 px-4 py-2.5 text-xs font-semibold text-ink hover:bg-violet-core/25 transition-colors min-h-[42px]"
                  >
                    <Expand className="h-3.5 w-3.5 text-azure-core" />
                    View Full-Size Certificate
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`rounded-full border px-3.5 py-2 font-mono text-xs transition-colors min-h-[38px] ${
                  active
                    ? 'border-azure-core/60 bg-violet-core/20 text-ink'
                    : 'border-line bg-glass text-ink-secondary hover:border-line-strong hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-7 sm:pl-10">
          <div
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-azure-core via-violet-core to-emerald-signal/50"
            aria-hidden="true"
          />

          <div className="space-y-5">
            {visibleEntries.map((entry, idx) => {
              const Icon = CATEGORY_ICON[entry.category];
              const isExpanded = expandedId === entry.id;
              return (
                <motion.div
                  key={entry.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className="relative"
                >
                  <span
                    className="absolute -left-[27px] sm:-left-[35px] top-5 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full border bg-deep"
                    style={{
                      borderColor: entry.accent,
                      boxShadow: `0 0 16px ${entry.accent}55`,
                      color: entry.accent,
                    }}
                    aria-hidden="true"
                  >
                    <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </span>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? '' : entry.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span
                          className="font-mono text-[11px] uppercase tracking-wider"
                          style={{ color: entry.accent }}
                        >
                          {entry.period}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-ink mt-1">
                          {entry.title}
                        </h3>
                        <p className="text-sm font-medium text-ink-secondary">
                          {entry.organization}
                        </p>
                      </div>
                      <span className="self-start sm:self-center shrink-0 rounded-full border border-line bg-deep/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        {isExpanded ? 'Collapse −' : 'Details +'}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {entry.summary}
                    </p>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-line space-y-3">
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {entry.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 rounded-xl border border-line bg-deep/40 px-3 py-2 text-xs text-ink-secondary"
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: entry.accent }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        {entry.id === 'oracle-java-cert' && (
                          <span
                            role="button"
                            tabIndex={0}
                            onClick={(e) => {
                              e.stopPropagation();
                              setCertModalOpen(true);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.stopPropagation();
                                setCertModalOpen(true);
                              }
                            }}
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-azure-core hover:underline"
                          >
                            <Expand className="h-3.5 w-3.5" />
                            Inspect Oracle Java certificate image
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-size Certificate Lightbox Modal */}
      <AnimatePresence>
        {certModalOpen && oracleCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCertModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Oracle Java Certificate Full Preview"
            className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-6 bg-void/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl border border-line-strong bg-deep p-4 sm:p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <p className="font-display text-sm sm:text-base font-semibold text-ink truncate">
                    {oracleCert.title} — {oracleCert.subtitle}
                  </p>
                  <p className="font-mono text-[11px] text-ink-muted">
                    {oracleCert.date} · ID: {oracleCert.credentialId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCertModalOpen(false)}
                  className="shrink-0 h-9 w-9 rounded-xl border border-line bg-glass flex items-center justify-center text-ink hover:border-azure-core/60"
                  aria-label="Close certificate preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="overflow-hidden rounded-xl border border-line bg-white">
                <img
                  src={oracleCertImg}
                  alt={`${oracleCert.title} certificate for ${oracleCert.holder}`}
                  className="w-full h-auto max-h-[75vh] object-contain mx-auto"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
