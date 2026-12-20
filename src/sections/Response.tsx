import React from 'react';
import { motion } from 'framer-motion';
import { Split, Fade } from '../components/motion';
import { PROFILE } from '../data/profile';

const subject = encodeURIComponent('Opportunity for Jaisree — Backend / SDE role');
const body = encodeURIComponent(
  'Hi Jaisree,\n\nI came across your portfolio and would love to talk about a role on our team.\n\nCompany:\nRole:\nType (internship / full-time):\n\nBest,\n'
);
const MAILTO = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;

export const Response: React.FC = () => (
  <section className="response pad" id="response">
    <Fade>
      <div className="status-line">
        <span className="pulse" /> HTTP/1.1 200 OK · request served in 1 scroll
      </div>
    </Fade>
    <Split className="mega" text="Let's build / something / *reliable.*" stagger={0.08} />
    <Fade delay={0.3}>
      <p className="lead" style={{ marginTop: 40 }}>{PROFILE.contact.availabilityNote}</p>
      <motion.a className="offer-btn" href={MAILTO} whileTap={{ scale: 0.97 }}>
        Send an offer <span aria-hidden>→</span>
      </motion.a>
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
          ['LEETCODE', 'Jaisree_krish', PROFILE.contact.leetcode.href],
          ['LOCATION', 'Erode, Tamil Nadu', '#response'],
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
