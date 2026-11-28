import { useEffect, useState } from 'react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SocialLinks } from './SocialIcons';

const MARQUEE_ITEMS = [
  'Frontend Architecture',
  'Responsive Web Design',
  'React.js & JavaScript',
  'Accessible Interfaces',
  'UI Design Systems',
  'Performance Optimization',
];

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(PERSONAL_INFO.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing animation for developer roles (disabled smoothly when reduced motion is preferred)
  useEffect(() => {
    if (reducedMotion) {
      setTypedText(PERSONAL_INFO.roles[0]);
      return;
    }

    const currentRole = PERSONAL_INFO.roles[roleIndex];
    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && typedText === currentRole) {
      delay = 1800;
    } else if (isDeleting && typedText === '') {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
      } else if (isDeleting) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, reducedMotion]);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 pt-10 pb-0 sm:pt-16"
    >
      {/* Subtle geometric background accents (non-intrusive, compositor-safe) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-[460px] max-w-5xl rounded-full bg-gradient-to-tr from-blue-600/12 via-violet-600/10 to-transparent blur-3xl dark:from-blue-600/18 dark:via-violet-600/14"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography Hierarchy & CTAs */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              {PERSONAL_INFO.greeting}
            </p>

            {/* Single H1 on the entire page for clean SEO & accessibility */}
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08] text-balance">
              <span className="bg-gradient-to-r from-slate-900 via-blue-700 to-violet-700 dark:from-white dark:via-blue-300 dark:to-violet-400 bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            {/* Animated Role Line */}
            <div className="mt-4 flex min-h-[2.25rem] items-center text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl">
              <span>{typedText}</span>
              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-6 w-0.5 bg-blue-500 animate-caret"
                />
              )}
            </div>

            {/* Concise Intro */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {PERSONAL_INFO.intro}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:from-blue-500 hover:to-violet-500 hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PERSONAL_INFO.cvUrl}
                download="George-Junior-CV.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1020] px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:border-blue-500/60 hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Download CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Connect
              </span>
              <span aria-hidden="true" className="h-px w-6 bg-slate-300 dark:bg-slate-700" />
              <SocialLinks size="md" />
            </div>
          </div>

          {/* Right Column: Framed Portrait with Subtle Glowing Rim */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              {/* Soft outer gradient halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[26px] bg-gradient-to-tr from-blue-600/40 via-violet-600/30 to-blue-400/20 blur-md opacity-80"
              />
              {/* Floating geometric accent ring */}
              <div
                aria-hidden="true"
                className="animate-float-slow pointer-events-none absolute -top-5 -right-5 h-20 w-20 rounded-2xl border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm hidden sm:block"
              />
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-900 shadow-2xl aspect-square">
                <img
                  src={PERSONAL_INFO.portraitImage}
                  alt="Portrait of George Junior, Frontend Developer"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#080D1B]/70 py-3"
      >
        <div className="flex w-max animate-marquee gap-8 text-xs font-medium text-slate-500 dark:text-slate-400">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-blue-500/60">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
