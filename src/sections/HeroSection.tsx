import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Compass, MapPin, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { UNIVERSE_PLANETS, type UniversePlanet } from '../data/planets';
import { useMediaQuery, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useWebGLSupport } from '../hooks/useWebGLSupport';
import { scrollToSection } from '../components/navigation/navItems';
import { UniverseOrbital2D } from '../components/universe/UniverseOrbital2D';
import { UniverseErrorBoundary } from '../components/universe/UniverseErrorBoundary';
import type { ThemeMode } from '../hooks/useTheme';

const UniverseCanvas3D = lazy(() => import('../components/universe/UniverseCanvas3D'));

interface HeroSectionProps {
  theme: ThemeMode;
  overclocked: boolean;
  onCoreEasterEgg: () => void;
  onOpenTerminal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  theme,
  overclocked,
  onCoreEasterEgg,
  onOpenTerminal,
}) => {
  const [hoveredPlanetId, setHoveredPlanetId] = useState<string | null>(null);
  const [coreClicks, setCoreClicks] = useState(0);

  const isTabletOrDesktop = useMediaQuery('(min-width: 768px)');
  const isCompact3D = useMediaQuery('(max-width: 1120px)');
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();

  const use3D = isTabletOrDesktop && webglSupported;
  const activePlanet = UNIVERSE_PLANETS.find((p) => p.id === hoveredPlanetId) ?? null;

  const handleSelectPlanet = (planet: UniversePlanet) => {
    scrollToSection(planet.targetSection);
  };

  const handleCoreClick = () => {
    setCoreClicks((prev) => {
      const next = prev + 1;
      if (next >= 3) {
        onCoreEasterEgg();
        return 0;
      }
      return next;
    });
  };

  const fallbackOrbital = (
    <UniverseOrbital2D
      hoveredId={hoveredPlanetId}
      onHoverPlanet={setHoveredPlanetId}
      onSelectPlanet={handleSelectPlanet}
      onCoreClick={handleCoreClick}
      reducedMotion={reducedMotion}
      overclocked={overclocked}
    />
  );

  return (
    <section
      id="universe"
      className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-x-clip"
    >
      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Narrative Introduction */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-1 relative z-20"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-glass px-3.5 py-1.5 backdrop-blur-md mb-5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-signal opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-signal" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-secondary">
                {PROFILE.welcomeLine}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.85rem] font-bold tracking-tight leading-[1.06] text-gradient">
              {PROFILE.introHeading}
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-ink-secondary max-w-xl">
              {PROFILE.introTagline}
            </p>

            {/* Quick metadata line */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-violet-glow" />
                {PROFILE.role}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-azure-core" />
                {PROFILE.location}
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-core to-azure-core px-5 py-3 text-sm font-semibold text-white shadow-glow transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 min-h-[44px]"
              >
                <Compass className="h-4 w-4 transition-transform group-hover:rotate-45" />
                {PROFILE.primaryCta}
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-glass px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-azure-core/60 hover:bg-surface min-h-[44px]"
              >
                <Terminal className="h-4 w-4 text-azure-core" />
                <span className="font-mono text-xs">Launch Shell</span>
              </button>
            </div>

            {/* Dynamic hovered planet readout */}
            <div className="mt-6 min-h-[76px]">
              {activePlanet ? (
                <motion.div
                  key={activePlanet.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-panel rounded-xl px-4 py-3 border-line-strong"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-ink">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          backgroundColor: activePlanet.glowColor,
                          boxShadow: `0 0 10px ${activePlanet.glowColor}`,
                        }}
                      />
                      {activePlanet.label}
                    </span>
                    <span className="font-mono text-[10px] text-azure-core">
                      {activePlanet.code} → #{activePlanet.targetSection}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
                    {activePlanet.tagline}
                  </p>
                </motion.div>
              ) : (
                <div className="rounded-xl border border-dashed border-line px-4 py-3 bg-glass/40">
                  <p className="font-mono text-[11px] text-ink-muted">
                    Hover or select any orbiting planet to inspect its engineering domain and jump straight to its sector.
                    {coreClicks > 0 && coreClicks < 3 && (
                      <span className="ml-2 text-azure-core">
                        ({3 - coreClicks} more core taps…)
                      </span>
                    )}
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Interactive Universe Scene */}
          <div className="lg:col-span-7 order-2 relative">
            <div className="relative w-full aspect-square sm:aspect-[4/3] lg:aspect-[16/13] min-h-[300px] sm:min-h-[420px] lg:min-h-[500px] max-h-[600px]">
              {/* Subtle radial glow framing the viewport */}
              <div
                className="pointer-events-none absolute inset-[8%] rounded-full bg-violet-core/10 blur-3xl"
                aria-hidden="true"
              />
              {use3D ? (
                <UniverseErrorBoundary fallback={fallbackOrbital}>
                  <Suspense fallback={fallbackOrbital}>
                    <UniverseCanvas3D
                      hoveredId={hoveredPlanetId}
                      onHoverPlanet={setHoveredPlanetId}
                      onSelectPlanet={handleSelectPlanet}
                      onCoreClick={handleCoreClick}
                      reducedMotion={reducedMotion}
                      isLight={theme === 'light'}
                      overclocked={overclocked}
                      compact={isCompact3D}
                    />
                  </Suspense>
                </UniverseErrorBoundary>
              ) : (
                <div className="flex h-full w-full items-center justify-center py-4">
                  {fallbackOrbital}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Accessible Orbital Domain Dock */}
        <div
          className="mt-6 lg:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2"
          aria-label="Orbital navigation shortcuts"
        >
          {UNIVERSE_PLANETS.map((planet) => {
            const active = hoveredPlanetId === planet.id;
            return (
              <button
                key={planet.id}
                type="button"
                onMouseEnter={() => setHoveredPlanetId(planet.id)}
                onMouseLeave={() => setHoveredPlanetId(null)}
                onFocus={() => setHoveredPlanetId(planet.id)}
                onBlur={() => setHoveredPlanetId(null)}
                onClick={() => handleSelectPlanet(planet)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-mono transition-all min-h-[38px] ${
                  active
                    ? 'border-line-strong bg-surface text-ink -translate-y-0.5'
                    : 'border-line bg-glass text-ink-secondary hover:border-line-strong hover:text-ink'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: planet.glowColor,
                    boxShadow: active ? `0 0 10px ${planet.glowColor}` : 'none',
                  }}
                />
                <span>{planet.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
