import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { LayerHead, Split } from '../components/motion';
import { JOURNEY_ENTRIES } from '../data/journey';

const EVENTS = [...JOURNEY_ENTRIES].reverse();

const Evt: React.FC<{ i: number; e?: (typeof EVENTS)[number] }> = ({ i, e }) =>
  e ? (
    <article className="evt">
      <div className="off">
        <span>offset <b>{String(i).padStart(3, '0')}</b></span>
        <span>key={e.category}</span>
      </div>
      <div className="big">{String(i + 1).padStart(2, '0')}</div>
      <h4>{e.title}</h4>
      <div className="org">{e.organization} — {e.period}</div>
      <p>{e.summary}</p>
    </article>
  ) : (
    <article className="evt next">
      <div className="off">
        <span>offset <b>{String(i).padStart(3, '0')}</b></span>
        <span>key=next</span>
      </div>
      <div className="big" style={{ WebkitTextStroke: '1px var(--hot)' }}>??</div>
      <h4>
        Joins <em>your</em> engineering team
      </h4>
      <div className="org">Your company — awaiting producer</div>
      <p>
        This record hasn't been written yet.{' '}
        <a href="#response" style={{ color: 'var(--hot)', borderBottom: '1px solid' }}>
          Produce it →
        </a>
      </p>
    </article>
  );

const useWide = () => {
  const q = '(min-width: 821px)';
  const [w, setW] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const f = () => setW(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return w;
};

const Head: React.FC = () => (
  <div className="stream-head">
    <Split className="h2" text="My career, as / an *event* *stream.*" />
    <p className="lead" style={{ maxWidth: '30ch' }}>
      Append-only, ordered by offset, and still being written.
    </p>
  </div>
);

const Horizontal: React.FC = () => {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: pin, offset: ['start start', 'end end'] });
  const sp = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  const x = useTransform(sp, (v) => -v * dist);
  const dot = useTransform(sp, (v) => `${v * 100}%`);

  useEffect(() => {
    const f = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 80));
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);

  return (
    <div className="stream-pin" ref={pin}>
      <div className="stream-sticky">
        <Head />
        <motion.div className="stream-track" ref={track} style={{ x }}>
          {EVENTS.map((e, i) => (
            <Evt key={e.id} i={i} e={e} />
          ))}
          <Evt i={EVENTS.length} />
          <div style={{ flex: 'none', width: 'var(--gutter)' }} />
        </motion.div>
        <div className="stream-wire">
          <motion.i style={{ left: dot }} />
        </div>
      </div>
    </div>
  );
};

export const Stream: React.FC = () => {
  const wide = useWide();
  return (
    <section id="kafka" style={{ paddingTop: 'clamp(110px, 16vh, 180px)' }}>
      <div className="pad">
        <LayerHead num="L04" name="KafkaConsumer" ann="topic: jaisree.career.events · partition 0" />
      </div>
      {wide ? (
        <Horizontal />
      ) : (
        <>
          <Head />
          <div className="stream-list pad">
            {EVENTS.map((e, i) => (
              <motion.div key={e.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                <Evt i={i} e={e} />
              </motion.div>
            ))}
            <Evt i={EVENTS.length} />
          </div>
        </>
      )}
    </section>
  );
};
