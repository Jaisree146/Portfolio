import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import type { ThemeMode } from '../../hooks/useTheme';
import { NAV_ITEMS, scrollToSection } from './navItems';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  theme,
  onToggleTheme,
  onOpenTerminal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-2.5 bg-void/75 backdrop-blur-xl border-b border-line'
            : 'py-4 bg-transparent'
        }`}
      >
        <div className="section-container flex items-center justify-between gap-3">
          {/* Brand mark */}
          <button
            type="button"
            onClick={() => handleNav('universe')}
            className="group flex items-center gap-2.5 text-left min-w-0"
            aria-label="Back to top of The Developer Universe"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-glass font-display font-bold text-sm text-ink shadow-glow transition-colors group-hover:border-azure-core/60">
              <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-core/30 to-azure-core/20 opacity-80" />
              <span className="relative">{PROFILE.monogram}</span>
            </span>
            <div className="min-w-0 leading-tight">
              <span className="block font-display text-sm font-semibold tracking-tight text-ink truncate">
                {PROFILE.name}
              </span>
              <span className="hidden sm:block font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted truncate">
                Dev Universe
              </span>
            </div>
          </button>

          {/* Desktop center nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-line bg-glass/90 px-1.5 py-1 backdrop-blur-xl"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                    active ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-core/30 to-azure-core/25 border border-line-strong"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex h-9 items-center gap-2 rounded-xl border border-line bg-glass px-3 text-xs font-mono text-ink-secondary transition-colors hover:border-azure-core/50 hover:text-ink"
              aria-label="Open command terminal (Ctrl+K)"
              title="Command Terminal (Ctrl+K)"
            >
              <Terminal className="h-3.5 w-3.5 text-azure-core" />
              <span className="hidden xl:inline">cmd</span>
              <kbd className="hidden xl:inline rounded bg-deep/80 px-1.5 py-0.5 text-[10px] text-ink-muted border border-line">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-glass text-ink-secondary transition-colors hover:border-azure-core/50 hover:text-ink"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-signal" />
              ) : (
                <Moon className="h-4 w-4 text-violet-core" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-line bg-glass text-ink transition-colors hover:border-azure-core/50"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[55] lg:hidden"
          >
            <button
              type="button"
              aria-label="Close navigation backdrop"
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-void/80 backdrop-blur-md"
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="absolute top-0 right-0 bottom-0 w-full max-w-[320px] glass-panel border-l border-line p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-line">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-azure-core">
                      Navigation Matrix
                    </p>
                    <p className="font-display text-lg font-semibold text-ink mt-0.5">
                      {PROFILE.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="h-10 w-10 rounded-xl border border-line bg-glass flex items-center justify-center text-ink"
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <ul className="mt-6 space-y-2">
                  {NAV_ITEMS.map((item) => {
                    const active = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleNav(item.id)}
                          className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border text-left transition-colors ${
                            active
                              ? 'border-line-strong bg-violet-core/15 text-ink'
                              : 'border-transparent bg-transparent text-ink-secondary hover:border-line hover:bg-glass hover:text-ink'
                          }`}
                        >
                          <span className="font-display text-base font-medium">
                            {item.label}
                          </span>
                          <span className="font-mono text-xs text-azure-core">
                            {item.code}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-6 border-t border-line space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenTerminal();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-line bg-glass font-mono text-xs text-ink"
                >
                  <Terminal className="h-4 w-4 text-azure-core" />
                  Open Command Terminal
                </button>
                <p className="text-[11px] font-mono text-ink-muted text-center">
                  {PROFILE.education} · {PROFILE.graduation}
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
