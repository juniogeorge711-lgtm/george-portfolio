import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  type CertificationCategory,
  type CertificationItem,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { CertificateVisual } from './VisualPreview';

const CERT_FILTERS: CertificationCategory[] = [
  'All',
  'Professional',
  'Online Courses',
  'Technical Training',
  'Awards',
];

export function CertificationsSection() {
  const [activeCategory, setActiveCategory] = useState<CertificationCategory>('All');
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === activeCategory);

  useEffect(() => {
    if (!lightboxCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxCert(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxCert]);

  return (
    <section id="certifications" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Certifications &amp; Achievements
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
                Credentials, specialized training, and honors
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter certifications by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-1"
            >
              {CERT_FILTERS.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={active}
                    className={`min-h-[40px] rounded-lg px-3.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, idx) => (
            <Reveal key={cert.id} delayMs={idx * 55}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] hover:border-blue-500/50 transition-colors duration-200">
                <button
                  type="button"
                  onClick={() => setLightboxCert(cert)}
                  aria-label={`View certificate: ${cert.title}`}
                  className="relative block w-full text-left focus-visible:outline-none"
                >
                  <CertificateVisual cert={cert} />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900/75 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-blue-600 dark:text-blue-400">
                      {cert.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num">{cert.date}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {cert.issuer}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {cert.summary}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {lightboxCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setLightboxCert(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-4 sm:p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  {lightboxCert.category} · {lightboxCert.date}
                </p>
                <h3
                  id="cert-lightbox-title"
                  className="font-display text-lg font-bold text-slate-900 dark:text-white"
                >
                  {lightboxCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxCert(null)}
                aria-label="Close certificate lightbox"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-500 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <CertificateVisual cert={lightboxCert} large />
          </div>
        </div>
      )}
    </section>
  );
}
