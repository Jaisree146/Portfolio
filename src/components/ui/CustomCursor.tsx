import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useHasFinePointer, useIsDesktop, usePrefersReducedMotion } from '../../hooks/useMediaQuery';

export const CustomCursor: React.FC = () => {
  const isDesktop = useIsDesktop();
  const hasFinePointer = useHasFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = isDesktop && hasFinePointer && !reducedMotion;

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 520, damping: 38, mass: 0.4 });
  const cursorY = useSpring(-100, { stiffness: 520, damping: 38, mass: 0.4 });
  const ringX = useSpring(-100, { stiffness: 210, damping: 28, mass: 0.7 });
  const ringY = useSpring(-100, { stiffness: 210, damping: 28, mass: 0.7 });

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const move = (e: MouseEvent) => {
      setVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]')
      );
      setHovering(interactive);
    };

    const down = () => setClicking(true);
    const up = () => setClicking(false);
    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.addEventListener('mouseleave', leave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.removeEventListener('mouseleave', leave);
    };
  }, [enabled, cursorX, cursorY, ringX, ringY]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hovering ? 46 : 28,
          height: hovering ? 46 : 28,
          opacity: clicking ? 0.5 : hovering ? 0.9 : 0.5,
          scale: clicking ? 0.85 : 1,
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-azure-core/60 bg-violet-core/10"
      />
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: clicking ? 0.7 : hovering ? 1.4 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure-glow shadow-[0_0_10px_rgba(56,189,248,0.85)]"
      />
    </div>
  );
};
