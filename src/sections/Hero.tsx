import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Split, EASE } from '../components/motion';

/** Falling "request packets" on vertical lanes; lanes near the cursor heat up. */
const PacketRain: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    let mx = -9999;
    type P = { lane: number; y: number; v: number; len: number };
    let lanes: number[] = [];
    let ps: P[] = [];

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = w < 700 ? 34 : 46;
      lanes = Array.from({ length: Math.ceil(w / gap) + 1 }, (_, i) => i * gap + (w % gap) / 2);
      ps = Array.from({ length: Math.round(lanes.length * 1.4) }, () => ({
        lane: Math.floor(Math.random() * lanes.length),
        y: Math.random() * h,
        v: 0.6 + Math.random() * 2.2,
        len: 14 + Math.random() * 46,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (const x of lanes) {
        ctx.strokeStyle = 'rgba(239,233,221,0.045)';
        ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); ctx.stroke();
      }
      for (const p of ps) {
        const x = lanes[p.lane];
        const near = Math.max(0, 1 - Math.abs(x - mx) / 180);
        if (!reduce) p.y += p.v * (1 + near * 2.5);
        if (p.y - p.len > h) { p.y = -Math.random() * 200; p.lane = Math.floor(Math.random() * lanes.length); }
        const g = ctx.createLinearGradient(0, p.y - p.len, 0, p.y);
        const col = near > 0.05 ? `255,91,46` : `239,233,221`;
        const a = near > 0.05 ? 0.35 + near * 0.6 : 0.22;
        g.addColorStop(0, `rgba(${col},0)`);
        g.addColorStop(1, `rgba(${col},${a})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = near > 0.05 ? 1.6 : 1;
        ctx.beginPath(); ctx.moveTo(x + 0.5, p.y - p.len); ctx.lineTo(x + 0.5, p.y); ctx.stroke();
        ctx.fillStyle = `rgba(${col},${a + 0.2})`;
        ctx.fillRect(x - 1, p.y - 1, 3, 3);
      }
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(); });
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    });
    io.observe(c);
    const mm = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; };
    window.addEventListener('pointermove', mm);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', mm); };
  }, []);
  return <canvas ref={ref} aria-hidden />;
};

const PATH = '/api/v1/engineers/jaisree';

export const Hero: React.FC<{ ready: boolean }> = ({ ready }) => {
  const [typed, setTyped] = useState('');
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const op = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    if (!ready) return;
    let i = 0;
    const t = window.setInterval(() => {
      i++;
      setTyped(PATH.slice(0, i));
      if (i >= PATH.length) window.clearInterval(t);
    }, 38);
    return () => window.clearInterval(t);
  }, [ready]);

  return (
    <section className="hero pad" id="client" ref={ref}>
      <PacketRain />
      <motion.div className="hero-top" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}>
        <div className="req-line">
          <span className="verb">GET</span>
          <span>
            {typed}
            <span className="caret" />
          </span>
        </div>
        <div className="eyebrow">Jaisree B G — Backend Engineer · Erode, IN</div>
      </motion.div>

      <motion.div style={{ y, opacity: op }}>
        <Split as="h1" className="h1" text="I build the / part of software / you *never* *see.*" animate={ready} delay={0.35} stagger={0.07} />
        <motion.div
          className="hero-foot"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 1, ease: EASE }}
        >
          <p>
            Java &amp; <b>Spring Boot</b> engineer who designs <b>microservices</b> that stay correct under load — and
            I&apos;m always <b>ready to learn anything</b> based on the requirement. You are now an HTTP request —{' '}
            <b>scroll</b> to travel through my backend, layer by layer.
          </p>
          <div className="stack-line">
            Java 21 · Spring Boot · Spring Security
            <br />
            Kafka · PostgreSQL · Docker · AWS
          </div>
          <a href="#filter" className="scroll-cue">
            <span className="tube"><i /></span>
            <span>enter ↓</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export const Marquee: React.FC = () => {
  const items = ['Spring Boot', 'microservices', 'Apache Kafka', 'row-level locking', 'JWT + RBAC', 'idempotency', 'PostgreSQL', 'event-driven', 'Docker · AWS', 'system design'];
  return (
    <div className="marquee" aria-hidden>
      <div className="track">
        {[...items, ...items].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
};
