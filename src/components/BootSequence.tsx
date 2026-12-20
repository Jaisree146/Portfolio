import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const BANNER = String.raw`
       _       _
      | | __ _(_)___ _ __ ___  ___
   _  | |/ _' | / __| '__/ _ \/ _ \
  | |_| | (_| | \__ \ | |  __/  __/
   \___/ \__,_|_|___/_|  \___|\___|
`;

const LINES: Array<[string, string, string]> = [
  ['INFO', 'o.j.JaisreeApplication', 'Starting JaisreeApplication using Java 21 with PID 2028'],
  ['INFO', 'o.j.JaisreeApplication', 'Active profiles: "backend", "microservices", "hire-ready"'],
  ['INFO', 'o.s.b.w.e.tomcat.TomcatWebServer', 'Tomcat initialized with port 8080 (http)'],
  ['INFO', 'o.h.e.t.j.p.i.JtaPlatformInitiator', 'HHH000490: Using JtaPlatform — PostgreSQL connection pool ready'],
  ['INFO', 'o.s.s.web.DefaultSecurityFilterChain', 'Security filter chain: JWT + BCrypt + RBAC enabled'],
  ['INFO', 'o.a.k.clients.consumer.KafkaConsumer', 'Subscribed to topic(s): jaisree.career.events'],
  ['INFO', 'o.j.service.ServiceRegistry', 'Registered services: auth-service, booking-service, chat-service'],
  ['INFO', 'o.s.b.a.e.web.EndpointLinksResolver', 'Exposing 6 endpoint(s) beneath base path \'/api/v1\''],
];

export const BootSequence: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const finished = useRef(false);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    onDone();
  };

  useEffect(() => {
    if (n < LINES.length) {
      const t = window.setTimeout(() => setN((x) => x + 1), n === 0 ? 450 : 140 + Math.random() * 160);
      return () => window.clearTimeout(t);
    }
    const t1 = window.setTimeout(() => setDone(true), 250);
    const t2 = window.setTimeout(finish, 1300);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  useEffect(() => {
    const k = () => finish();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const now = new Date();
  const ts = (i: number) => {
    const d = new Date(now.getTime() + i * 173);
    return d.toISOString().slice(0, 23).replace('T', ' ');
  };

  return (
    <motion.div
      className="boot"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30, transition: { duration: 0.55, ease: [0.7, 0, 0.3, 1] } }}
      onClick={finish}
    >
      <button className="skip" onClick={finish}>skip ↵</button>
      <pre>{BANNER}</pre>
      <div className="ver">:: Spring Boot ::  (v3.3.0)   ·   jaisree-service · B G</div>
      {LINES.slice(0, n).map(([lvl, cls, msg], i) => (
        <motion.div key={i} className="log" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
          <span className="t">{ts(i)}</span>  <span className="info">{lvl}</span> --- <span className="cls">{cls.padEnd(38).slice(0, 38)}</span> : {msg}
        </motion.div>
      ))}
      {done && (
        <motion.div className="log done" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          ✔ Started JaisreeApplication in 2.41 seconds — ready to join your team.
        </motion.div>
      )}
    </motion.div>
  );
};
