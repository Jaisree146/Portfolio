import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Split, Fade } from '../components/motion';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';

const subject = encodeURIComponent('Opportunity for Jaisree — Backend / SDE role');
const body = encodeURIComponent(
  'Hi Jaisree,\n\nI came across your portfolio and would love to talk about a role on our team.\n\nCompany:\nRole:\nType (internship / full-time):\n\nBest,\n'
);
const MAILTO = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;

const DEMO_COUNT = PROJECTS.filter((p) => p.links.demo && !p.links.demoIsPlaceholder).length;

export const Response: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="response pad" id="response">
      <Fade>
        <div className="status-line">
          <span className="pulse" /> HTTP/1.1 200 OK · request served in 1 scroll
        </div>
        <div className="resp-headers mono">
          <span><b>X-Projects:</b> {PROJECTS.length} ({DEMO_COUNT} demo videos)</span>
          <span><b>X-Awards:</b> 3× Academic Excellence</span>
          <span><b>X-Certified:</b> Oracle Java Foundations</span>
          <span><b>X-Location:</b> Erode, IN</span>
          <span><b>X-Adaptability:</b> ready-to-learn</span>
        </div>
      </Fade>

      <Split className="mega" text="Let's build / something / *reliable.*" stagger={0.08} />

      <Fade delay={0.3}>
        <p className="lead" style={{ marginTop: 40, maxWidth: '50ch' }}>
          {PROFILE.contact.availabilityNote}
        </p>
        <div className="cta-row">
          <motion.a className="offer-btn" href={MAILTO} whileTap={{ scale: 0.97 }}>
            Send an offer <span aria-hidden>→</span>
          </motion.a>
          <button type="button" className="copy-btn" onClick={copyEmail}>
            {copied ? '200 OK · email copied' : 'Copy email'}
          </button>
        </div>
        <br />
        <a className="mail" href={`mailto:${PROFILE.contact.email}`}>
          {PROFILE.contact.email}
        </a>
      </Fade>

      <Fade delay={0.2}>
        <div className="resp-grid">
          {[
            ['PHONE', PROFILE.phone, `tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`],
            ['GITHUB', 'Jaisree146', PROFILE.contact.github.href],
            ['LINKEDIN', 'jaisree', PROFILE.contact.linkedin.href],
            ['LEETCODE', 'Jaisree_krish', PROFILE.contact.leetcode.href],
          ].map(([k, v, href]) => (
            <a key={k} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              <span className="k">{k}</span>
              <span className="v">
                {v} <span aria-hidden>↗</span>
              </span>
            </a>
          ))}
        </div>
      </Fade>
    </section>
  );
};
