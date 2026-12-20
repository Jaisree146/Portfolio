import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Endpoint, Reveal } from '../components/ui';
import { PROFILE } from '../data/profile';

type Phase = 'idle' | 'sending' | 'done';

export const Hire: React.FC = () => {
  const [f, setF] = useState({ company: '', role: 'Backend Engineer Intern', type: 'Internship', from: '', message: '' });
  const [phase, setPhase] = useState<Phase>('idle');
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.value });

  const body = {
    company: f.company || '<your company>',
    role: f.role || '<role>',
    type: f.type,
    contact: f.from || '<your email>',
    message: f.message || 'We would love to talk.',
  };
  const json = JSON.stringify(body, null, 2);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhase('sending');
    window.setTimeout(() => {
      setPhase('done');
      const subject = `Opportunity: ${body.role} at ${body.company}`;
      const text = `Hi Jaisree,\n\n${body.message}\n\nRole: ${body.role} (${body.type})\nCompany: ${body.company}\nReply to: ${body.contact}\n\n— sent from your portfolio`;
      window.location.href = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    }, 1100);
  };

  return (
    <section id="offers">
      <div className="wrap">
        <Endpoint verb="POST" path="/api/v1/offers" status="201 Created" />
        <Reveal>
          <h2 className="h2">
            Ready to <em>hire</em>? Send the request.
          </h2>
          <p className="lede">{PROFILE.contact.availabilityNote} Fill this in and it opens a pre-written email straight to her inbox.</p>
        </Reveal>

        <div className="hire">
          <Reveal>
            <form className="panel form" onSubmit={submit}>
              <div className="row2">
                <div className="field">
                  <label htmlFor="company">company *</label>
                  <input id="company" required value={f.company} onChange={set('company')} placeholder="Acme Corp" />
                </div>
                <div className="field">
                  <label htmlFor="type">type</label>
                  <select id="type" value={f.type} onChange={set('type')}>
                    <option>Internship</option>
                    <option>Full-time</option>
                    <option>Interview call</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="role">role *</label>
                <input id="role" required value={f.role} onChange={set('role')} />
              </div>
              <div className="field">
                <label htmlFor="from">your email *</label>
                <input id="from" type="email" required value={f.from} onChange={set('from')} placeholder="recruiter@company.com" />
              </div>
              <div className="field">
                <label htmlFor="message">message</label>
                <textarea id="message" value={f.message} onChange={set('message')} placeholder="We'd love to talk about our backend team…" />
              </div>
              <button className="btn btn-primary" type="submit" disabled={phase === 'sending'} style={{ justifyContent: 'center' }}>
                {phase === 'sending' ? 'sending request…' : 'Send POST /offers →'}
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.1} className="panel req">
            <div className="tab">
              <span>request preview</span>
              <span style={{ color: 'var(--spring)' }}>application/json</span>
            </div>
            <pre>
              <span style={{ color: 'var(--spring-hi)' }}>POST</span> /api/v1/offers HTTP/1.1{'\n'}
              Host: jaisree.dev{'\n'}
              Content-Type: application/json{'\n'}
              Authorization: Bearer recruiter-with-great-taste{'\n\n'}
              {json}
            </pre>
            <AnimatePresence>
              {phase !== 'idle' && (
                <motion.pre
                  className="resp"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0 }}
                >
                  {phase === 'sending' ? (
                    <span style={{ color: 'var(--kafka)' }}>… awaiting response</span>
                  ) : (
                    <>
                      <span style={{ color: 'var(--spring-hi)' }}>HTTP/1.1 201 Created</span>
                      {'\n'}Location: mailto:{PROFILE.contact.email}
                      {'\n\n'}
                      {`{\n  "status": "RECEIVED",\n  "message": "Thank you! Your mail app should now be open — just press send.",\n  "expectedReplyTime": "PT24H"\n}`}
                    </>
                  )}
                </motion.pre>
              )}
            </AnimatePresence>
          </Reveal>
        </div>

        <div className="contacts">
          {[
            { lbl: 'email', v: PROFILE.contact.email, href: `mailto:${PROFILE.contact.email}` },
            { lbl: 'phone', v: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/[^+\d]/g, '')}` },
            { lbl: 'github', v: PROFILE.contact.github.handle, href: PROFILE.contact.github.href },
            { lbl: 'leetcode', v: PROFILE.contact.leetcode.handle, href: PROFILE.contact.leetcode.href },
          ].map((c, i) => (
            <Reveal key={c.lbl} delay={i * 0.06}>
              <a className="panel contact" href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span className="lbl">{c.lbl}</span>
                <span className="v">{c.v}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
