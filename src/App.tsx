import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion';
import { BootSequence } from './components/BootSequence';
import { Hero } from './sections/Hero';
import { Health } from './sections/Health';
import { Services } from './sections/Services';
import { RaceDemo } from './sections/RaceDemo';
import { Dependencies } from './sections/Dependencies';
import { EventLog } from './sections/EventLog';
import { Hire } from './sections/Hire';

const LINKS = [
  { id: 'health', m: 'GET', label: '/health' },
  { id: 'services', m: 'GET', label: '/services' },
  { id: 'lock-demo', m: 'PUT', label: '/lock-demo' },
  { id: 'deps', m: 'GET', label: '/deps' },
  { id: 'events', m: 'SUB', label: '/events' },
];

const seenBoot = () => {
  try {
    return sessionStorage.getItem('booted') === '1';
  } catch {
    return false;
  }
};

const useActive = (ids: string[]) => {
  const [active, setActive] = useState('');
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
};

const ids = [...LINKS.map((l) => l.id), 'offers'];

const App: React.FC = () => {
  const [booting, setBooting] = useState(() => !seenBoot());
  const active = useActive(ids);
  const { scrollYProgress } = useScroll();

  const doneBoot = () => {
    try {
      sessionStorage.setItem('booted', '1');
    } catch {
      /* storage unavailable */
    }
    setBooting(false);
  };

  useEffect(() => {
    document.body.style.overflow = booting ? 'hidden' : '';
  }, [booting]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="backdrop" />
      <AnimatePresence>{booting && <BootSequence onDone={doneBoot} />}</AnimatePresence>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />

      <nav className="nav">
        <div className="wrap nav-in">
          <a href="#top" className="brand">
            <span className="dot" />
            <b>jaisree-service</b>
            <span style={{ color: 'var(--dim)' }}>:8080</span>
          </a>
          <div className="nav-links">
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'on' : ''}>
                <span className="m">{l.m}</span>
                {l.label}
              </a>
            ))}
          </div>
          <a href="#offers" className="btn btn-primary btn-sm">
            POST /offers
          </a>
        </div>
      </nav>

      <main>
        <Hero ready={!booting} />
        <Health />
        <Services />
        <RaceDemo />
        <Dependencies />
        <EventLog />
        <Hire />
      </main>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} Jaisree B G · Erode, India</span>
          <span>built like her services: stateless, observable, idempotent.</span>
        </div>
      </footer>
    </MotionConfig>
  );
};

export default App;
