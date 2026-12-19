import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ProjectVisual } from '../components/projects/ProjectVisual';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="projects" className="relative py-20 sm:py-24 lg:py-28 scroll-mt-20">
      <div className="section-container">
        <SectionHeader
          index="02"
          eyebrow="Projects — My Creations"
          title="Engineered systems built around real problem domains."
          description="Select any project to open its full architectural dossier: problem statement, system diagram, engineering decisions, challenges, and demo/GitHub links."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={`group glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between h-full hover:-translate-y-1 ${
                idx < 3
                  ? 'lg:col-span-2'
                  : idx === 3
                  ? 'lg:col-span-3'
                  : 'md:col-span-2 lg:col-span-3'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left flex-1 flex flex-col focus:outline-none"
              >
                <ProjectVisual project={project} />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 w-full">
                  <span className="font-mono text-[11px] tracking-wide text-ink-muted">
                    {project.category}
                  </span>
                  {project.status && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                        project.links.demo
                          ? 'border-emerald-signal/40 bg-emerald-signal/10 text-emerald-signal'
                          : 'border-violet-glow/35 bg-violet-core/15 text-violet-glow'
                      }`}
                    >
                      {project.status}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold text-ink group-hover:text-azure-glow transition-colors flex items-center justify-between gap-2 w-full">
                  <span>{project.title}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-azure-core" />
                </h3>

                <p className="mt-1 text-xs font-medium text-violet-glow">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {project.summary}
                </p>
              </button>

              <div className="mt-5 pt-4 border-t border-line">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-deep/50 px-2 py-1 font-mono text-[10px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="rounded-md border border-line bg-deep/50 px-2 py-1 font-mono text-[10px] text-azure-core">
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="font-mono text-[11px] text-azure-core hover:text-azure-glow inline-flex items-center gap-1"
                  >
                    Open dossier
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-signal/40 bg-emerald-signal/10 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-signal hover:bg-emerald-signal/20 transition-colors"
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      Demo Video
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
