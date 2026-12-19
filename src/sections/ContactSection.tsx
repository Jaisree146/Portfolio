import React, { useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ContactForm } from '../components/contact/ContactForm';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (PROFILE.contact.resume.isPlaceholder) {
      e.preventDefault();
      setResumeNotice(true);
      window.setTimeout(() => setResumeNotice(false), 4500);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-28 scroll-mt-20">
      <div className="section-container">
        <SectionHeader
          index="06"
          eyebrow="Contact — Establish Connection"
          title="Open a channel across the universe."
          description={PROFILE.contact.availabilityNote}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email & Phone card */}
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-azure-core">
                  <Mail className="h-3.5 w-3.5" />
                  Direct Email
                </span>
              </div>
              <p className="font-mono text-sm text-ink break-all">
                {PROFILE.contact.email}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
                <Phone className="h-3.5 w-3.5 text-emerald-signal" />
                {PROFILE.phone}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-violet-core/15 px-3 py-2 text-xs font-medium text-ink hover:bg-violet-core/25 min-h-[38px]"
                >
                  Compose Mail
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-glass px-3 py-2 text-xs font-mono text-ink-secondary hover:text-ink min-h-[38px]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-signal" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social & Coding Profile links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <a
                href={PROFILE.contact.github.href}
                target="_blank"
                rel="noreferrer"
                className="glass-panel glass-panel-hover rounded-2xl p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-10 w-10 shrink-0 rounded-xl border border-line bg-deep/60 flex items-center justify-center text-ink">
                    <Github className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-semibold text-ink">
                      {PROFILE.contact.github.label}
                    </span>
                    <span className="block font-mono text-[11px] text-ink-muted truncate">
                      {PROFILE.contact.github.handle}
                    </span>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-ink-muted" />
              </a>

              <a
                href={PROFILE.contact.leetcode.href}
                target="_blank"
                rel="noreferrer"
                className="glass-panel glass-panel-hover rounded-2xl p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-10 w-10 shrink-0 rounded-xl border border-line bg-deep/60 flex items-center justify-center text-amber-signal">
                    <Code2 className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-semibold text-ink">
                      {PROFILE.contact.leetcode.label}
                    </span>
                    <span className="block font-mono text-[11px] text-ink-muted truncate">
                      {PROFILE.contact.leetcode.handle}
                    </span>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-ink-muted" />
              </a>

              <a
                href={PROFILE.contact.linkedin.href}
                target="_blank"
                rel="noreferrer"
                className="glass-panel glass-panel-hover rounded-2xl p-4 flex items-center justify-between gap-3 sm:col-span-2 lg:col-span-1"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-10 w-10 shrink-0 rounded-xl border border-line bg-deep/60 flex items-center justify-center text-azure-core">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-semibold text-ink">
                      {PROFILE.contact.linkedin.label}
                    </span>
                    <span className="block font-mono text-[11px] text-ink-muted truncate">
                      {PROFILE.contact.linkedin.handle}
                    </span>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-ink-muted" />
              </a>
            </div>

            {/* Resume download */}
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <span className="block font-display text-sm font-semibold text-ink">
                    Resume / CV
                  </span>
                  <span className="block font-mono text-[11px] text-ink-muted mt-0.5">
                    {PROFILE.contact.resume.filename}
                  </span>
                </div>
                <a
                  href={PROFILE.contact.resume.href}
                  download={
                    PROFILE.contact.resume.isPlaceholder
                      ? undefined
                      : PROFILE.contact.resume.filename
                  }
                  onClick={handleResumeClick}
                  className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-azure-core/15 px-4 py-2.5 text-xs font-semibold text-ink hover:bg-azure-core/25 transition-colors min-h-[42px]"
                >
                  <Download className="h-4 w-4 text-azure-core" />
                  {PROFILE.contact.resume.label}
                </a>
              </div>
              {resumeNotice && (
                <p
                  role="status"
                  className="mt-3 rounded-lg border border-amber-signal/35 bg-amber-signal/10 px-3 py-2 font-mono text-[11px] text-amber-signal"
                >
                  Place your PDF at <code>public/resume.pdf</code> and set{' '}
                  <code>isPlaceholder: false</code> in <code>src/data/profile.ts</code>.
                </p>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};
