import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Handshake } from './components/Handshake';
import { DepthRail, LayerBadge, useActiveLayer } from './components/DepthMeter';
import { ApiExplorer } from './components/ApiExplorer';
import { Hero, Marquee } from './sections/Hero';
import { Filter } from './sections/Filter';
import { Controller } from './sections/Controller';
import { Transaction } from './sections/Transaction';
import { Stream } from './sections/Stream';
import { Database } from './sections/Database';
import { Response } from './sections/Response';

const seen = () => {
  try {
    return sessionStorage.getItem('handshake') === '1';
  } catch {
    return false;
  }
};

const App: React.FC = () => {
  const [intro, setIntro] = useState(() => !seen());
  const [apiOpen, setApiOpen] = useState(false);
  const active = useActiveLayer();

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem('handshake', '1');
    } catch {
      /* storage unavailable */
    }
    setIntro(false);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = intro ? 'hidden' : '';
  }, [intro]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setApiOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{intro && <Handshake onDone={finish} />}</AnimatePresence>
      <div className="grain" aria-hidden />

      <header className="nav">
        <a href="#client" className="logo">
          jaisree.
        </a>
        <LayerBadge active={active} />
        <div className="nav-r">
          <span className="status">
            <span className="pulse" /> all services operational
          </span>
          <button
            type="button"
            className="nav-api"
            onClick={() => setApiOpen(true)}
            aria-label="Open interactive API explorer (Ctrl+K)"
            title="Open API Explorer (Ctrl+K)"
          >
            curl ⌘K
          </button>
          <a href="#response" className="nav-cta">
            Hire me
          </a>
        </div>
      </header>

      <DepthRail active={active} />

      <main>
        <Hero ready={!intro} />
        <Marquee />
        <Filter />
        <Controller />
        <Transaction />
        <Stream />
        <Database />
        <Response />
      </main>

      <footer className="foot">
        <span>© {new Date().getFullYear()} Jaisree B G</span>
        <span>Connection: keep-alive · Press ⌘K for API explorer</span>
        <span>Built with React · served like a Spring Boot app</span>
      </footer>

      <ApiExplorer open={apiOpen} onClose={() => setApiOpen(false)} />
    </MotionConfig>
  );
};

export default App;
