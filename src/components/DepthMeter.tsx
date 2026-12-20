import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';

export const LAYERS = [
  { id: 'client', label: 'Client', code: 'L00' },
  { id: 'filter', label: 'Security filter', code: 'L01' },
  { id: 'controller', label: '@RestController', code: 'L02' },
  { id: 'transaction', label: '@Transactional', code: 'L03' },
  { id: 'kafka', label: 'Kafka', code: 'L04' },
  { id: 'database', label: 'PostgreSQL', code: 'L05' },
  { id: 'response', label: '200 OK', code: 'L06' },
];

export const useActiveLayer = () => {
  const [active, setActive] = useState('client');
  useEffect(() => {
    // The active layer is the last section whose top has passed the middle of the viewport.
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let cur = LAYERS[0].id;
      for (const l of LAYERS) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= mid) cur = l.id;
      }
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return active;
};

/** Current layer, shown in the nav bar. */
export const LayerBadge: React.FC<{ active: string }> = ({ active }) => {
  const l = LAYERS.find((x) => x.id === active) ?? LAYERS[0];
  return (
    <div className="layer-badge" aria-live="polite">
      <span className="code">{l.code}</span>
      <span className="clip">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={l.id}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {l.label}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
};

/** Slim rail at the far right: one dot per layer, a glowing packet tracks scroll. */
export const DepthRail: React.FC<{ active: string }> = ({ active }) => {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const top = useTransform(p, (v) => `calc(${v * 100}% - 4px)`);
  return (
    <aside className="rail" aria-label="Request depth">
      <motion.div className="rail-fill" style={{ scaleY: p }} />
      {LAYERS.map((l, i) => (
        <a
          key={l.id}
          href={`#${l.id}`}
          className={`rail-dot ${active === l.id ? 'on' : ''}`}
          style={{ top: `${(i / (LAYERS.length - 1)) * 100}%` }}
          aria-label={l.label}
        >
          <span className="tip">{l.label}</span>
        </a>
      ))}
      <motion.div className="rail-packet" style={{ top }} />
    </aside>
  );
};
