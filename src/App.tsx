import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from './data/projects';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { useKonamiCode } from './hooks/useKonami';
import { NAV_ITEMS } from './components/navigation/navItems';
import { Navbar } from './components/navigation/Navbar';
import { OrbitalSideNav } from './components/navigation/OrbitalSideNav';
import { CommandTerminal } from './components/navigation/CommandTerminal';
import { ProjectModal } from './components/projects/ProjectModal';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { UniverseBackdrop } from './components/ui/UniverseBackdrop';
import { Footer } from './components/ui/Footer';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { EngineeringLabSection } from './sections/EngineeringLabSection';
import { JourneySection } from './sections/JourneySection';
import { SkillsSection } from './sections/SkillsSection';
import { ContactSection } from './sections/ContactSection';

export const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [overclocked, setOverclocked] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 4500);
  }, []);

  const toggleOverclock = useCallback(() => {
    setOverclocked((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('overclock-mode', next);
      showToast(
        next
          ? 'Quantum Overclock unlocked — orbital frequency shifted.'
          : 'Orbital frequency restored to nominal range.'
      );
      return next;
    });
  }, [showToast]);

  // Easter egg #1: Konami code
  useKonamiCode(() => {
    toggleOverclock();
  });

  // Global keyboard shortcut: Ctrl/Cmd + K opens command terminal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleOpenProjectById = useCallback((projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full text-ink">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <UniverseBackdrop />
        <ScrollProgress />
        <CustomCursor />

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <OrbitalSideNav activeSection={activeSection} />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <HeroSection
            theme={theme}
            overclocked={overclocked}
            onCoreEasterEgg={toggleOverclock}
            onOpenTerminal={() => setTerminalOpen(true)}
          />
          <AboutSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <EngineeringLabSection />
          <JourneySection />
          <SkillsSection />
          <ContactSection />
        </main>

        <Footer
          onOpenTerminal={() => setTerminalOpen(true)}
          overclocked={overclocked}
        />

        {/* Interactive Project Dossier Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* Interactive Command Terminal */}
        <CommandTerminal
          open={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onOpenProject={handleOpenProjectById}
          onToggleTheme={toggleTheme}
          onToggleOverclock={toggleOverclock}
          overclocked={overclocked}
        />

        {/* Easter Egg / Status Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[85] max-w-[calc(100vw-2rem)] glass-panel border-line-strong rounded-full px-4 py-2.5 flex items-center gap-2.5 shadow-glow-azure"
            >
              <Sparkles className="h-4 w-4 text-azure-electric shrink-0" />
              <span className="font-mono text-xs text-ink">{toast}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="ml-1 text-ink-muted hover:text-ink"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default App;
