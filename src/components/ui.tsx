import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string; y?: number }> = ({
  children,
  delay = 0,
  className,
  y = 24,
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

type Verb = 'GET' | 'POST' | 'PUT' | 'STREAM';

export const Endpoint: React.FC<{ verb: Verb; path: string; status?: string }> = ({ verb, path, status = '200 OK' }) => (
  <Reveal>
    <div className="ep">
      <span className={`verb ${verb}`}>{verb}</span>
      <span className="path">{path}</span>
      <span className="st">→ {status}</span>
    </div>
  </Reveal>
);

/** Counts up to `to` once the element scrolls into view. */
export const CountUp: React.FC<{ to: number; decimals?: number; duration?: number }> = ({
  to,
  decimals = 0,
  duration = 1400,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{v.toFixed(decimals)}</span>;
};
