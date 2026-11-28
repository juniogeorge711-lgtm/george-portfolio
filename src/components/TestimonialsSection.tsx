import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal } from './Reveal';

export function TestimonialsSection() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = TESTIMONIALS.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  useEffect(() => {
    if (reducedMotion || paused || count <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6000);
    return () => window.clearInterval(id);
  }, [reducedMotion, paused, count]);

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Testimonials
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
                What clients and collaborators say
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] text-slate-700 dark:text-slate-200 hover:border-blue-500/60 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] text-slate-700 dark:text-slate-200 hover:border-blue-500/60 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-7 sm:p-10"
          >
            <Quote className="h-8 w-8 text-blue-500/60" strokeWidth={1.6} aria-hidden="true" />

            <blockquote className="mt-5 min-h-[110px] font-display text-xl font-medium leading-relaxed text-slate-900 dark:text-slate-100 sm:text-2xl">
              “{current.quote}”
            </blockquote>

            <div className="mt-8 flex flex-col gap-4 border-t border-slate-100 dark:border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                {current.image ? (
                  <img
                    src={current.image}
                    alt={`${current.name}, ${current.role}`}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 font-display text-sm font-bold text-white"
                  >
                    {current.initials}
                  </div>
                )}

                <div>
                  <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {current.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {current.role} · {current.organization}
                  </p>
                </div>
              </div>

              {/* Slide Indicators */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
                {TESTIMONIALS.map((t, index) => {
                  const selected = index === activeIndex;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`Testimonial ${index + 1} from ${t.name}`}
                      onClick={() => setActiveIndex(index)}
                      className={`h-2.5 rounded-full transition-all duration-200 ${
                        selected
                          ? 'w-7 bg-gradient-to-r from-blue-600 to-violet-500'
                          : 'w-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-blue-400'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
