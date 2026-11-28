import { Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Education</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
              Academic background and structured training
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-12 pl-6 sm:pl-8 before:absolute before:top-2 before:bottom-2 before:left-2.5 sm:before:left-3 before:w-px before:bg-slate-200 dark:before:bg-slate-800 space-y-8">
          {EDUCATION.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 80} className="relative">
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[28px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-blue-500/60 bg-slate-50 dark:bg-[#050811] text-blue-600 dark:text-blue-400"
              >
                <GraduationCap className="h-3 w-3" />
              </span>

              <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-6 sm:p-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {item.qualification}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                      {item.institution}
                    </p>
                  </div>
                  <div className="text-xs sm:text-right text-slate-500 dark:text-slate-400">
                    <p className="font-mono-num font-medium text-slate-700 dark:text-slate-300">
                      {item.years}
                    </p>
                    <p className="mt-0.5">{item.location}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                  {item.highlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#070B17] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Work Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
              Practical delivery across client projects and team roles
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-12 pl-6 sm:pl-8 before:absolute before:top-2 before:bottom-2 before:left-2.5 sm:before:left-3 before:w-px before:bg-slate-200 dark:before:bg-slate-800 space-y-8">
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 80} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[28px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-violet-500/60 bg-slate-100 dark:bg-[#070B17] text-violet-600 dark:text-violet-400"
              >
                <Briefcase className="h-3 w-3" />
              </span>

              <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-6 sm:p-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                      {item.company}
                      <span aria-hidden="true" className="mx-2 text-slate-400">
                        ·
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">{item.type}</span>
                    </p>
                  </div>
                  <div className="text-xs sm:text-right text-slate-500 dark:text-slate-400">
                    <p className="font-mono-num font-medium text-slate-700 dark:text-slate-300">
                      {item.dates}
                    </p>
                    <p className="mt-0.5">{item.location}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500"
                      />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
