import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export const LAYERS = [
  { id: 'client', label: 'CLIENT' },
  { id: 'filter', label: 'SECURITY FILTER' },
  { id: 'controller', label: '@RESTCONTROLLER' },
  { id: 'transaction', label: '@TRANSACTIONAL' },
  { id: 'kafka', label: 'KAFKA' },
  { id: 'database', label: 'POSTGRESQL' },
  { id: 'response', label: '200 OK' },
];

/** Fixed rail on the right: a glowing packet travels down as you scroll deeper. */
export const DepthMeter: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const top = useTransform(p, (v) => `calc(${v * 100}% - 4px)`);
  const [active, setActive] = useState('client');

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    LAYERS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <aside className="depth" aria-label="Request depth">
      <nav className="labels">
        {LAYERS.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'on' : ''}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="rail">
        <motion.div className="fill" style={{ scaleY: p }} />
        <motion.div className="packet" style={{ top }} />
      </div>
    </aside>
  );
};
