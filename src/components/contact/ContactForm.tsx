import React, { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!values.message.trim() || values.message.trim().length < 15) {
      next.message = 'Please share a brief message (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(form.subject || 'Hello from Developer Universe');
    const body = encodeURIComponent(
      `Hi Jaisree,\n\n${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  if (submitted) {
    return (
      <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col items-start justify-center min-h-[380px]">
        <span className="h-12 w-12 rounded-2xl bg-emerald-signal/15 border border-emerald-signal/40 flex items-center justify-center text-emerald-signal mb-4">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h3 className="font-display text-2xl font-semibold text-ink">
          Transmission validated.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary max-w-md">
          Thanks, {form.name}. Since this portfolio runs as a frontend-only app (no backend mailer attached yet), click below to open your message directly in your email client.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleMailtoFallback}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-core to-azure-core px-5 py-3 text-sm font-semibold text-white min-h-[44px]"
          >
            <Mail className="h-4 w-4" />
            Open in Email App
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm({ name: '', email: '', subject: '', message: '' });
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-glass px-4 py-3 text-sm font-medium text-ink hover:border-line-strong min-h-[44px]"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-panel rounded-2xl p-5 sm:p-7 space-y-4"
    >
      <div className="flex items-center justify-between pb-3 border-b border-line">
        <span className="font-mono text-xs uppercase tracking-widest text-azure-core">
          Signal Composer
        </span>
        <span className="font-mono text-[10px] text-ink-muted">
          Client-validated · mailto handoff
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block font-mono text-[11px] text-ink-secondary mb-1.5">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-line bg-deep/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-azure-core focus:outline-none min-h-[44px]"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-rose-signal" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block font-mono text-[11px] text-ink-secondary mb-1.5">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="you@domain.com"
            className="w-full rounded-xl border border-line bg-deep/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-azure-core focus:outline-none min-h-[44px]"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-signal" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block font-mono text-[11px] text-ink-secondary mb-1.5">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={form.subject}
          onChange={(e) => updateField('subject', e.target.value)}
          placeholder="Internship opportunity / project collaboration"
          className="w-full rounded-xl border border-line bg-deep/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-azure-core focus:outline-none min-h-[44px]"
          aria-invalid={Boolean(errors.subject)}
        />
        {errors.subject && (
          <p className="mt-1 text-xs text-rose-signal" role="alert">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block font-mono text-[11px] text-ink-secondary mb-1.5">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Share a brief note about the role, project, or engineering topic..."
          className="w-full rounded-xl border border-line bg-deep/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-azure-core focus:outline-none resize-y"
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-rose-signal" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-core to-azure-core px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5 active:translate-y-0 min-h-[46px]"
      >
        <Send className="h-4 w-4" />
        Transmit Message
      </button>
    </form>
  );
};
