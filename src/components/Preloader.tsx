import { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Branded GJ preloader overlay that fades out once initial hydration completes.
 * Immediately bypassed when prefers-reduced-motion is enabled.
 */
export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setRemoved(true);
      return;
    }

    const fadeTimer = window.setTimeout(() => setFading(true), 420);
    const removeTimer = window.setTimeout(() => setRemoved(true), 780);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [reducedMotion]);

  if (removed) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-slate-50 dark:bg-[#050811] transition-opacity duration-300 ease-out pointer-events-none ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] shadow-lg">
          <span className="font-display text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
            {PERSONAL_INFO.initials}
          </span>
        </div>
        <div className="h-0.5 w-24 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className={`h-full w-full origin-left bg-gradient-to-r from-blue-500 to-violet-500 transition-transform duration-300 ease-out ${
              fading ? 'scale-x-100' : 'scale-x-50'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
