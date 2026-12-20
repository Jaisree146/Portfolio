import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { EASE } from './motion';

const LINES: Array<[string, string, string?]> = [
  ['→ SYN', 'client → jaisree.dev:443'],
  ['← SYN-ACK', 'jaisree.dev → client'],
  ['→ ACK', 'connection established', 'est'],
];

/** A short TCP-handshake intro that wipes away to reveal the site. */
export const Handshake: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  useEffect(() => {
    const t = window.setTimeout(onDone, 1900);
    const k = () => onDone();
    window.addEventListener('keydown', k);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', k);
    };
  }, [onDone]);

  return (
    <motion.div
      className="intro"
      onClick={onDone}
      exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
      style={{ clipPath: 'inset(0 0 0% 0)' }}
    >
      <div className="lines">
        {LINES.map(([a, b, cls], i) => (
          <motion.div
            key={a}
            className={`ln ${cls ?? ''}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.4, duration: 0.5, ease: EASE }}
          >
            <b>{a}</b>
            <span>{b}</span>
          </motion.div>
        ))}
        <div className="bar">
          <motion.i initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }} />
        </div>
      </div>
    </motion.div>
  );
};
