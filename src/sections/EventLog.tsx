import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Endpoint, Reveal } from '../components/ui';
import { JOURNEY_ENTRIES } from '../data/journey';

const events = [...JOURNEY_ENTRIES].reverse(); // oldest offset first, like a real topic

export const EventLog: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  return (
    <section id="events">
      <div className="wrap">
        <Endpoint verb="STREAM" path="kafka://jaisree.career.events" status="consuming" />
        <Reveal>
          <h2 className="h2">
            Career, as an <em>event stream</em>.
          </h2>
          <p className="lede">
            Append-only, ordered, and still being written. Each record below is a milestone, consumed in offset order.
          </p>
        </Reveal>
        <div className="topic" ref={ref}>
          <motion.div className="prog" style={{ scaleY: scrollYProgress, bottom: 6 }} />
          {events.map((e, i) => (
            <Reveal key={e.id} delay={0.04}>
              <article className="panel evt" style={{ ['--c' as string]: e.accent }}>
                <div className="meta">
                  <div>offset <b>{String(i).padStart(4, '0')}</b></div>
                  <div>key: {e.category}</div>
                  <div>{e.period}</div>
                </div>
                <div>
                  <h4>{e.title}</h4>
                  <div className="org">{e.organization}</div>
                  <p>{e.summary}</p>
                </div>
              </article>
            </Reveal>
          ))}
          <Reveal>
            <article className="panel evt" style={{ ['--c' as string]: 'var(--spring-hi)', borderStyle: 'dashed' }}>
              <div className="meta">
                <div>offset <b>{String(events.length).padStart(4, '0')}</b></div>
                <div>key: next</div>
                <div>pending…</div>
              </div>
              <div>
                <h4>Joins your engineering team</h4>
                <div className="org">Your company · waiting for producer</div>
                <p>
                  This record hasn't been written yet. <a href="#offers" style={{ color: 'var(--spring-hi)' }}>Produce it →</a>
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
