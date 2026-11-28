import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal } from './Reveal';
import { ProjectMedia } from './VisualPreview';

const FILTER_OPTIONS: ProjectCategory[] = ['All', 'Frontend', 'Full-Stack', 'Web App', 'Design'];

export function ProjectsSection() {
  const reducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  // Close project modal on Escape and lock body scroll while open
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
                Projects built for clarity, speed, and real-world utility
              </h2>
            </div>

            {/* Interactive Filter Controls */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-1"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    aria-pressed={isActive}
                    className={`min-h-[40px] rounded-lg px-3.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Animated Project Grid */}
        <motion.div
          layout={!reducedMotion}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] hover:border-blue-500/50 transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open full details for ${project.title}`}
                  className="block w-full text-left focus-visible:outline-none"
                >
                  <ProjectMedia project={project} />
                </button>

                <div className="flex flex-1 flex-col p-6">
                  {/* Unboxed Metadata Line (Zero-Pill Rule) */}
                  <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                    <span>{project.category}</span>
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                    <span className="font-mono-num text-slate-500 dark:text-slate-400">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.shortDescription}
                  </p>

                  {/* Key Features (3 concise bullets) */}
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-500"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies Used (Clean Typographic List) */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
                    {project.technologies.join(' · ')}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-slate-100 px-4 text-xs font-semibold text-white dark:text-slate-900 hover:bg-blue-600 dark:hover:bg-blue-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        title="GitHub Repository"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live website`}
                        title="Live Website"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-100 hover:border-blue-500 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <ProjectMedia project={selectedProject} className="aspect-[16/9]" />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.role}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">{selectedProject.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedProject.fullDescription}
              </p>

              <div className="mt-6">
                <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Key Features
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {selectedProject.features.map((feat, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200 dark:border-slate-800 pt-5">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Stack: {selectedProject.technologies.join(' · ')}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 text-sm font-medium text-white hover:from-blue-500 hover:to-violet-500 transition-all whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Website</span>
                  </a>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:border-blue-500/60 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub Repo</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
