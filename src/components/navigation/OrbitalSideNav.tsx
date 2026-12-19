import React from 'react';
import { NAV_ITEMS, scrollToSection } from './navItems';

interface OrbitalSideNavProps {
  activeSection: string;
}

export const OrbitalSideNav: React.FC<OrbitalSideNavProps> = ({ activeSection }) => {
  return (
    <aside
      aria-label="Section waypoints"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {NAV_ITEMS.map((item) => {
        const active = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label={`Jump to ${item.label}`}
            aria-current={active ? 'location' : undefined}
          >
            <span
              className={`font-mono text-[10px] tracking-widest uppercase transition-all duration-200 ${
                active
                  ? 'opacity-100 text-azure-core translate-x-0'
                  : 'opacity-0 translate-x-1 text-ink-muted group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {item.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'h-3 w-3 bg-azure-core shadow-[0_0_12px_rgba(56,189,248,0.85)] ring-4 ring-violet-core/25'
                  : 'h-2 w-2 bg-ink-muted/45 group-hover:bg-violet-glow group-hover:scale-125'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
};
