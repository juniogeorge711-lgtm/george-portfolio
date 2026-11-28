import { ArrowRight, Code2, Gauge, Layout, Palette, Smartphone } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

const SERVICE_ICONS: Record<ServiceItem['icon'], typeof Code2> = {
  code: Code2,
  layout: Layout,
  palette: Palette,
  smartphone: Smartphone,
  gauge: Gauge,
};

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#070B17] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Services</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
              How I help teams and founders ship better web products
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <Reveal key={service.id} delayMs={idx * 60}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-6 sm:p-7 hover:border-blue-500/50 transition-colors duration-200">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </div>
                      <span className="font-mono-num text-xs font-medium text-slate-400 dark:text-slate-500">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 dark:border-slate-800/80 pt-4 text-xs text-slate-500 dark:text-slate-400">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 shrink-0 rounded-full bg-blue-500"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <a
                      href="#contact"
                      onClick={() => onSelectService?.(`Quote Request: ${service.title}`)}
                      className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                    >
                      <span>Get a Quote</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
