import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { scrollToSection } from '../navigation/navItems';

interface FooterProps {
  onOpenTerminal: () => void;
  overclocked: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal, overclocked }) => {
  return (
    <footer className="border-t border-line bg-deep/40 backdrop-blur-md">
      <div className="section-container py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-ink">
            {PROFILE.fullName} — <span className="text-ink-secondary font-normal">The Developer Universe</span>
          </p>
          <p className="font-mono text-[11px] text-ink-muted mt-0.5">
            {PROFILE.education} · {PROFILE.institution} · {PROFILE.location}
            {overclocked && <span className="ml-2 text-azure-electric">· overclocked</span>}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-glass px-3 py-2 font-mono text-xs text-ink-secondary hover:border-line-strong hover:text-ink min-h-[38px]"
          >
            <Terminal className="h-3.5 w-3.5 text-azure-core" />
            Shell (⌘K)
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('universe')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-glass px-3 py-2 font-mono text-xs text-ink-secondary hover:border-line-strong hover:text-ink min-h-[38px]"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="h-3.5 w-3.5 text-violet-glow" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
};
