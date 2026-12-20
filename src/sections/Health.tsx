import React from 'react';
import { motion } from 'framer-motion';
import { Endpoint, Reveal, CountUp } from '../components/ui';
import { PROFILE } from '../data/profile';
import certImg from '../assets/oracle-java-certificate.jpg';

const METRICS: Array<{ lbl: string; to: number; dec?: number; suffix?: string; desc: string }> = [
  { lbl: 'academics.cgpa', to: 9.5, dec: 1, suffix: '/10', desc: 'Integrated M.Sc. Software Systems, Kongu Engineering College (2023–2028)' },
  { lbl: 'hackathon.sih.rank', to: 1, suffix: 'st', desc: 'First place — Smart India Hackathon Internal 2026' },
  { lbl: 'systems.built', to: 5, suffix: '+', desc: 'Spring Boot, Flask & agentic-AI platforms shipped or in active build' },
  { lbl: 'microservices.running', to: 3, desc: 'Auth, Booking & Chat — talking over REST and Kafka' },
  { lbl: 'internship.presidio', to: 2, suffix: 'mo', desc: 'Software Engineer Intern — backend, cloud & LLM integrations' },
  { lbl: 'school.class12', to: 98, suffix: '%', desc: 'CJM Higher Secondary School, Erode (2023)' },
];

const J: React.FC<{ k: string; v: React.ReactNode; last?: boolean; indent?: number }> = ({ k, v, last, indent = 1 }) => (
  <div style={{ paddingLeft: indent * 16 }}>
    <span className="k">"{k}"</span>
    <span className="p">: </span>
    {v}
    {!last && <span className="p">,</span>}
  </div>
);
const S = (s: string) => <span className="s">"{s}"</span>;

export const Health: React.FC = () => (
  <section id="health">
    <div className="wrap">
      <Endpoint verb="GET" path="/actuator/health" />
      <Reveal>
        <h2 className="h2">
          Status: <em>UP</em>. All systems healthy.
        </h2>
        <p className="lede">
          {PROFILE.terminalBio.whoAmI} She cares about the parts users never see — transactions, invariants and clean
          service boundaries.
        </p>
      </Reveal>

      <div className="health-grid">
        <Reveal className="panel json">
          <div className="p">{'{'}</div>
          <J k="status" v={S('UP')} />
          <J k="name" v={S(PROFILE.fullName)} />
          <J k="role" v={S('Backend Engineer')} />
          <J k="components" v={<span className="p">{'{'}</span>} last />
          <J indent={2} k="java" v={S('21 · OCFA certified')} />
          <J indent={2} k="springBoot" v={S('UP')} />
          <J indent={2} k="kafka" v={S('UP')} />
          <J indent={2} k="postgresql" v={S('UP')} />
          <J indent={2} k="aws" v={S('EC2 · RDS · S3 · ECS')} />
          <J indent={2} k="curiosity" v={<span className="n">Infinity</span>} last />
          <div style={{ paddingLeft: 16 }} className="p">{'},'}</div>
          <J k="graduating" v={<span className="n">{PROFILE.graduation}</span>} />
          <J k="availableFor" v={S('Internships · Full-time')} last />
          <div className="p">{'}'}</div>
        </Reveal>

        <div>
          <div className="metrics">
            {METRICS.map((m, i) => (
              <Reveal key={m.lbl} delay={i * 0.06} className="panel metric">
                <div className="lbl">{m.lbl}</div>
                <div className="val">
                  <CountUp to={m.to} decimals={m.dec ?? 0} />
                  {m.suffix && <small>{m.suffix}</small>}
                </div>
                <div className="desc">{m.desc}</div>
                <motion.div
                  className="bar"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: 0.2 + i * 0.08 }}
                />
              </Reveal>
            ))}
          </div>
          {PROFILE.certifications.map((c) => (
            <Reveal key={c.id} className="panel cert">
              <img src={certImg} alt={`${c.title} certificate for ${c.holder}`} loading="lazy" />
              <div>
                <span className="chip hot">verified credential</span>
                <h4>{c.title} — Java</h4>
                <p>
                  {c.issuer} · {c.date}
                  <br />
                  <span className="mono" style={{ fontSize: 12 }}>credentialId: {c.credentialId}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);
