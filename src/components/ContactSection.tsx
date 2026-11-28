import { type FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SocialLinks } from './SocialIcons';

interface ContactSectionProps {
  preselectedSubject?: string;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection({ preselectedSubject }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [showMap, setShowMap] = useState(false);

  // Sync subject when user clicks "Get a Quote" in Services
  useEffect(() => {
    if (preselectedSubject) {
      setForm((prev) => ({ ...prev, subject: preselectedSubject }));
    }
  }, [preselectedSubject]);

  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=${encodeURIComponent(
    PERSONAL_INFO.whatsappPrefill
  )}`;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject for your inquiry.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please include a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setStatusMessage('Please fix the highlighted fields before sending.');
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    const endpoint = PERSONAL_INFO.formspreeEndpoint;
    const isConfigured = endpoint && !endpoint.includes('[FORMSPREE_ENDPOINT]');

    try {
      if (isConfigured) {
        // Live Formspree submission (configure endpoint in src/data/portfolioData.ts)
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error('Submission request returned an error.');
        }

        setStatus('success');
        setStatusMessage(
          'Thanks for reaching out! Your message has been sent and I will reply shortly.'
        );
      } else {
        // Graceful preview response before Formspree endpoint is added
        await new Promise((resolve) => setTimeout(resolve, 450));
        setStatus('success');
        setStatusMessage(
          'Message validated! Add your Formspree URL in src/data/portfolioData.ts (formspreeEndpoint) to receive live emails.'
        );
      }

      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch {
      setStatus('error');
      setStatusMessage(
        'Could not send your message right now. Please try WhatsApp or email directly.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#070B17] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Contact Me</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
              Let’s build something fast, thoughtful, and dependable
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Have a website project, frontend role, or collaboration in mind? Send a message below
              or reach out directly.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Details, WhatsApp & Optional Map */}
          <Reveal delayMs={60} className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-6 sm:p-7 space-y-6">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Direct Contact
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Available for freelance commissions and frontend engineering opportunities.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3.5 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">Email</span>
                    <span className="font-medium">{PERSONAL_INFO.email}</span>
                  </span>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="flex items-center gap-3.5 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">Phone</span>
                    <span className="font-medium font-mono-num">{PERSONAL_INFO.phone}</span>
                  </span>
                </a>

                <div className="flex items-center gap-3.5 text-slate-700 dark:text-slate-200">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      Location
                    </span>
                    <span className="font-medium">{PERSONAL_INFO.location}</span>
                  </span>
                </div>
              </div>

              {/* Direct WhatsApp CTA */}
              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-5">
                <p className="mb-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Social Profiles
                </p>
                <SocialLinks size="sm" />
              </div>
            </div>

            {/* Optional Embedded Map Toggle */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  Location Map
                </span>
                <button
                  type="button"
                  onClick={() => setShowMap((prev) => !prev)}
                  className="min-h-[36px] rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/60 transition-colors"
                >
                  {showMap ? 'Hide Map' : 'Show Map'}
                </button>
              </div>
              {showMap && (
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                  <iframe
                    title="Location map preview"
                    loading="lazy"
                    className="h-48 w-full border-0"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-0.16%2C51.49%2C-0.08%2C51.53&layer=mapnik"
                  />
                </div>
              )}
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal delayMs={120} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 h-11 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#060A16] px-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="alex@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 h-11 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#060A16] px-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                  placeholder="Website Design & Frontend Build"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-2 h-11 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#060A16] px-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Tell me about your timeline, goals, and what you'd like to build..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-2 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#060A16] p-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Validation / Submission Status Banner */}
              {status !== 'idle' && status !== 'submitting' && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                    status === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{statusMessage}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Typical response time: within 24 hours
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
