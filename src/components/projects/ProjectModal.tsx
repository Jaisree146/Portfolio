import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Wrench,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const LAYER_STYLES: Record<string, string> = {
  client: 'border-azure-core/50 bg-azure-core/10 text-azure-glow',
  api: 'border-violet-glow/50 bg-violet-core/15 text-violet-glow',
  ai: 'border-azure-electric/50 bg-azure-electric/10 text-azure-electric',
  data: 'border-emerald-signal/50 bg-emerald-signal/10 text-emerald-signal',
  infra: 'border-amber-signal/50 bg-amber-signal/10 text-amber-signal',
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6 bg-void/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.article
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] sm:max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-line-strong bg-deep shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-line bg-deep/95 backdrop-blur-xl px-5 py-4 sm:px-8 sm:py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-azure-core">
                    {project.code} · {project.category}
                  </span>
                  {project.status && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-mono ${
                        project.links.demo
                          ? 'border-emerald-signal/40 bg-emerald-signal/10 text-emerald-signal'
                          : 'border-violet-glow/40 bg-violet-core/15 text-violet-glow'
                      }`}
                    >
                      {project.status}
                    </span>
                  )}
                  {project.recognition && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-signal/40 bg-amber-signal/10 px-2.5 py-0.5 text-[10px] font-mono text-amber-signal">
                      <Award className="h-3 w-3" />
                      {project.recognition}
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-ink-secondary mt-0.5">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 h-10 w-10 rounded-xl border border-line bg-glass flex items-center justify-center text-ink hover:border-azure-core/60"
                aria-label="Close project details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="px-5 py-6 sm:px-8 sm:py-7 space-y-8">
              {/* Overview + Problem Statement */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-line bg-glass p-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-widest text-azure-core mb-2.5">
                    Project Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {project.overview}
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-glass p-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-widest text-violet-glow mb-2.5 flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Problem Statement
                  </h4>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {project.problemStatement}
                  </p>
                </div>
              </div>

              {/* Interactive Layered Architecture Diagram */}
              <div className="rounded-2xl border border-line bg-[#08061a]/90 text-[#f4f3ff] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h4 className="inline-flex items-center gap-2 font-display text-base font-semibold">
                    <Layers className="h-4 w-4 text-azure-core" />
                    System Architecture
                  </h4>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#9b96be]">
                    Component Flow Map
                  </span>
                </div>

                {/* Nodes row */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {project.architecture.nodes.map((node, idx) => (
                    <div
                      key={node.id}
                      className={`rounded-xl border px-3 py-3 text-center ${
                        LAYER_STYLES[node.layer] ?? LAYER_STYLES.api
                      }`}
                    >
                      <span className="block font-mono text-[9px] opacity-75 mb-1">
                        0{idx + 1} · {node.layer.toUpperCase()}
                      </span>
                      <span className="block font-display text-xs font-semibold text-white">
                        {node.label}
                      </span>
                      <span className="block text-[10px] text-[#c7c3e6] mt-0.5 leading-snug">
                        {node.sublabel}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Flow edges */}
                <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.architecture.flows.map((flow) => (
                    <div
                      key={`${flow.from}-${flow.to}`}
                      className="flex items-center gap-2 font-mono text-[11px] text-[#d3cff0] bg-white/[0.03] rounded-lg px-3 py-2 border border-white/5"
                    >
                      <span className="uppercase text-azure-glow">{flow.from}</span>
                      <ArrowRight className="h-3 w-3 text-violet-glow shrink-0" />
                      <span className="uppercase text-emerald-signal">{flow.to}</span>
                      <span className="text-[#847fa8] truncate">· {flow.label}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-3 text-xs text-[#9b96be]">{project.architecture.caption}</p>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="inline-flex items-center gap-2 font-display text-base font-semibold text-ink mb-3">
                  <Cpu className="h-4 w-4 text-violet-glow" />
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-line bg-glass px-3 py-1.5 font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features & Engineering Decisions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display text-base font-semibold text-ink mb-3">
                    Key Features
                  </h4>
                  <ul className="space-y-2.5">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <CheckCircle2 className="h-4 w-4 text-emerald-signal shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-ink mb-3">
                    Engineering Decisions
                  </h4>
                  <ul className="space-y-2.5">
                    {project.engineeringDecisions.map((dec, idx) => (
                      <li key={dec} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <span className="font-mono text-xs text-azure-core mt-0.5 shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{dec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Challenges & Solutions */}
              <div>
                <h4 className="inline-flex items-center gap-2 font-display text-base font-semibold text-ink mb-3">
                  <Wrench className="h-4 w-4 text-azure-core" />
                  Challenges & Solutions
                </h4>
                <div className="space-y-3">
                  {project.challenges.map((item) => (
                    <div
                      key={item.challenge}
                      className="rounded-2xl border border-line bg-glass p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-rose-signal">
                          Challenge
                        </span>
                        <p className="text-sm text-ink mt-1 leading-relaxed">
                          {item.challenge}
                        </p>
                      </div>
                      <div className="md:border-l md:border-line md:pl-4">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-signal">
                          Solution
                        </span>
                        <p className="text-sm text-ink-secondary mt-1 leading-relaxed">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-violet-core/15 px-4 py-2.5 text-sm font-medium text-ink hover:bg-violet-core/25 transition-colors min-h-[44px]"
                  >
                    <Github className="h-4 w-4" />
                    {project.links.githubLabel ?? 'GitHub Repository'}
                    {project.links.githubIsPlaceholder && (
                      <span className="font-mono text-[10px] text-amber-signal">(profile)</span>
                    )}
                  </a>

                  {project.links.demo ? (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-core to-azure-core px-4 py-2.5 text-sm font-medium text-white shadow-glow transition-transform hover:-translate-y-0.5 min-h-[44px]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {project.links.demoLabel ?? 'Live Demo'}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-line px-4 py-2.5 font-mono text-xs text-ink-muted min-h-[44px]">
                      Demo link: coming soon
                    </span>
                  )}
                </div>

                <p className="font-mono text-[10px] text-ink-muted">
                  Update URLs in <code className="text-azure-core">src/data/projects.ts</code>
                </p>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
