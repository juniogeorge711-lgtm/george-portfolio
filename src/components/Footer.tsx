import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SocialLinks } from './SocialIcons';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050811] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              {PERSONAL_INFO.name}
            </a>
            <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              Designing and building responsive, accessible websites and modern web applications.
            </p>
          </div>

          <nav aria-label="Footer quick links" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <SocialLinks size="sm" />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 dark:border-slate-800/80 pt-6 sm:flex-row sm:items-center text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 George Junior. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
