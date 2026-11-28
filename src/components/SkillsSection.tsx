import { useEffect, useRef, useState } from 'react';
import {
  Atom,
  Clock,
  Code2,
  Compass,
  Database,
  GitBranch,
  MessageSquare,
  Palette,
  Puzzle,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Users,
  Zap,
} from 'lucide-react';
import {
  PROFESSIONAL_SKILLS,
  TECHNICAL_SKILLS,
  type SkillItem,
} from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal } from './Reveal';

const SKILL_ICON_MAP: Record<string, typeof Code2> = {
  code: Code2,
  palette: Palette,
  zap: Zap,
  atom: Atom,
  smartphone: Smartphone,
  git: GitBranch,
  terminal: Terminal,
  server: Server,
  database: Database,
  message: MessageSquare,
  users: Users,
  puzzle: Puzzle,
  clock: Clock,
  sparkles: Sparkles,
  compass: Compass,
};

function SkillCard({
  skill,
  animateInView,
  index,
}: {
  skill: SkillItem;
  animateInView: boolean;
  index: number;
}) {
  const Icon = SKILL_ICON_MAP[skill.icon] ?? Code2;

  return (
    <div
      style={{ transitionDelay: `${Math.min(index * 45, 280)}ms` }}
      className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-5 hover:border-blue-500/50 transition-colors duration-200"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
            <Icon className="h-5 w-5" strokeWidth={1.8} />
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              {skill.name}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{skill.detail}</p>
          </div>
        </div>
        <span className="font-mono-num text-sm font-semibold text-blue-600 dark:text-blue-400 shrink-0">
          {skill.level}%
        </span>
      </div>

      {/* Animated Progress Bar using scaleX (compositor-friendly) */}
      <div
        role="progressbar"
        aria-valuenow={skill.level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency ${skill.level} percent`}
        className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800/90"
      >
        <div
          style={{
            transform: animateInView ? `scaleX(${skill.level / 100})` : 'scaleX(0)',
            transitionDelay: `${Math.min(index * 55, 320)}ms`,
          }}
          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-blue-600 to-violet-500 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<'technical' | 'professional'>('technical');
  const [inView, setInView] = useState(reducedMotion);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setInView(true);
      return;
    }

    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const displayedSkills = activeTab === 'technical' ? TECHNICAL_SKILLS : PROFESSIONAL_SKILLS;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#070B17] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Skills</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
                Technical foundation and collaborative strengths
              </h2>
            </div>

            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Skill categories"
              className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'technical'}
                onClick={() => setActiveTab('technical')}
                className={`min-h-[40px] rounded-lg px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'technical'
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Technical Skills
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'professional'}
                onClick={() => setActiveTab('professional')}
                className={`min-h-[40px] rounded-lg px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'professional'
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Professional Skills
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {displayedSkills.map((skill, idx) => (
            <SkillCard key={skill.id} skill={skill} animateInView={inView} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
