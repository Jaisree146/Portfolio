import React from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 md:mb-14 ${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-line bg-glass text-xs font-mono tracking-wider uppercase text-azure-core mb-4 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="text-violet-glow">{index}</span>
        <span className="h-1 w-1 rounded-full bg-azure-core/70" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.12] text-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-[1.05rem] leading-relaxed text-ink-secondary">
          {description}
        </p>
      )}
    </motion.div>
  );
};
