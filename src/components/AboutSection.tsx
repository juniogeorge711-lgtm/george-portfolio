import { useEffect, useRef, useState } from 'react';
import { ABOUT_DATA } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal } from './Reveal';

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(reducedMotion ? target : 0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setCount(target);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 900;
          const startTime = performance.now();

          const step = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, reducedMotion]);

  return (
    <span ref={ref} className="font-mono-num">
      {count}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">About Me</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
              {ABOUT_DATA.headline}
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Personal Story */}
          <Reveal delayMs={60} className="lg:col-span-7 space-y-5">
            {ABOUT_DATA.story.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-slate-600 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Quick Facts Structural Card */}
          <Reveal delayMs={140} className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Quick Facts
              </h3>
              <dl className="mt-5 divide-y divide-slate-200/80 dark:divide-slate-800">
                {ABOUT_DATA.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0 text-sm"
                  >
                    <dt className="text-slate-500 dark:text-slate-400">{fact.label}</dt>
                    <dd className="font-medium text-right text-slate-900 dark:text-slate-100">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {/* Full-Width Animated Stat Counters Row */}
        <Reveal delayMs={180} className="mt-12">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {ABOUT_DATA.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-5 sm:p-6"
              >
                <div className="font-display text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 bg-clip-text text-transparent sm:text-4xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
