import React from 'react';
import { motion } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Word-by-word masked reveal. Wrap words in *asterisks* to render them in the
 * italic serif accent. Use "/" as a standalone token to force a line break.
 */
export const Split: React.FC<{
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'p' | 'div';
  animate?: boolean;
}> = ({ text, className, delay = 0, stagger = 0.045, as = 'h2', animate }) => {
  const Tag = motion[as];
  const tokens = text.split(' ');
  let i = 0;
  const controlled = animate !== undefined;
  return (
    <Tag
      className={className}
      initial="hidden"
      {...(controlled ? { animate: animate ? 'show' : 'hidden' } : { whileInView: 'show', viewport: { once: true, margin: '-12% 0px' } })}
    >
      {tokens.map((tok, k) => {
        if (tok === '/') return <br key={k} />;
        const em = tok.startsWith('*') && tok.replace(/[.,!?]$/, '').endsWith('*');
        const word = em ? tok.replace(/\*/g, '') : tok;
        const d = delay + i++ * stagger;
        return (
          <React.Fragment key={k}>
            <span className="w">
              <motion.span
                variants={{ hidden: { y: '108%' }, show: { y: '0%', transition: { duration: 0.95, ease: EASE, delay: d } } }}
              >
                {em ? <em>{word}</em> : word}
              </motion.span>
            </span>{' '}
          </React.Fragment>
        );
      })}
    </Tag>
  );
};

export const Fade: React.FC<{ children: React.ReactNode; delay?: number; y?: number; className?: string }> = ({
  children,
  delay = 0,
  y = 30,
  className,
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-8% 0px' }}
    transition={{ duration: 0.9, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

/** Section divider: "L02 ─────── @RestController · depth 2/6" */
export const LayerHead: React.FC<{ num: string; name: string; ann: string }> = ({ num, name, ann }) => (
  <motion.div className="lhead" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
    <motion.span className="num" variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}>
      {num}
    </motion.span>
    <motion.span variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { delay: 0.1 } } }}>{name}</motion.span>
    <motion.span
      className="rule"
      variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.3, ease: EASE, delay: 0.15 } } }}
    />
    <motion.span className="ann" variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.8 } } }}>
      {ann}
    </motion.span>
  </motion.div>
);
