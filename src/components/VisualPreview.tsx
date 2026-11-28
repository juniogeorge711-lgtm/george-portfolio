import { useState } from 'react';
import { Award, BookOpen, CloudSun, Code2, GraduationCap, Layers, TrendingUp, UtensilsCrossed } from 'lucide-react';
import type { BlogPost, CertificationItem, ProjectItem } from '../data/portfolioData';

interface ProjectMediaProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Renders either the project's screenshot image (with automatic fallback)
 * or a bespoke vector UI illustration for projects without a raster image.
 */
export function ProjectMedia({ project, className = 'aspect-[4/3]' }: ProjectMediaProps) {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    return (
      <div className={`relative w-full overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={project.image}
          alt={`${project.title} preview screenshot`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return <ProjectSvgPreview type={project.fallbackVisual} title={project.title} className={className} />;
}

function ProjectSvgPreview({
  type,
  title,
  className,
}: {
  type: ProjectItem['fallbackVisual'];
  title: string;
  className: string;
}) {
  if (type === 'weather') {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1736] via-[#0E1E4A] to-[#1A133C] p-5 text-white ${className}`}
        role="img"
        aria-label={`${title} interface preview`}
      >
        <div className="flex items-center justify-between text-xs text-blue-200/80">
          <span>London, UK</span>
          <span className="font-mono-num">14:30 GMT</span>
        </div>
        <div className="flex items-center justify-between py-2">
          <div>
            <p className="font-display text-4xl font-bold tracking-tight font-mono-num">18°C</p>
            <p className="mt-1 text-xs text-blue-100/80">Partly Cloudy · Feels like 17°</p>
          </div>
          <CloudSun className="h-14 w-14 text-blue-300" strokeWidth={1.5} />
        </div>
        <div className="grid grid-cols-4 gap-2 border-t border-white/10 pt-3 text-center text-[11px]">
          {[
            { day: 'Thu', temp: '19°' },
            { day: 'Fri', temp: '21°' },
            { day: 'Sat', temp: '16°' },
            { day: 'Sun', temp: '20°' },
          ].map((item) => (
            <div key={item.day} className="rounded-lg bg-white/5 py-1.5">
              <div className="text-blue-200/70">{item.day}</div>
              <div className="font-mono-num font-semibold">{item.temp}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'student') {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#090F1F] via-[#0E172E] to-[#161332] p-5 text-white ${className}`}
        role="img"
        aria-label={`${title} interface preview`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-blue-400" />
            <span className="text-xs font-semibold tracking-tight">Student Cohort Directory</span>
          </div>
          <span className="font-mono-num text-[11px] text-blue-300">248 Enrolled</span>
        </div>
        <div className="my-auto space-y-2 py-2 text-[11px]">
          {[
            { id: 'STU-104', name: 'A. Mensah', dept: 'Computer Science', gpa: '3.92' },
            { id: 'STU-108', name: 'K. Patel', dept: 'Software Eng.', gpa: '3.85' },
            { id: 'STU-112', name: 'L. Gomez', dept: 'Data Systems', gpa: '3.78' },
          ].map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2"
            >
              <span className="font-mono-num text-blue-300">{row.id}</span>
              <span className="font-medium text-slate-100">{row.name}</span>
              <span className="hidden sm:inline text-slate-400">{row.dept}</span>
              <span className="font-mono-num font-semibold text-violet-300">{row.gpa}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>Attendance Average: 94.6%</span>
          <span>PHP · MySQL</span>
        </div>
      </div>
    );
  }

  const iconMap = {
    restaurant: UtensilsCrossed,
    ucl: Layers,
    trading: TrendingUp,
    ecommerce: Code2,
  };
  const FallbackIcon = iconMap[type] || Code2;

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-[#0E162B] to-[#171230] p-6 text-center text-white ${className}`}
      role="img"
      aria-label={`${title} graphic preview`}
    >
      <FallbackIcon className="h-10 w-10 text-blue-400" strokeWidth={1.6} />
      <p className="font-display text-base font-semibold tracking-tight">{title}</p>
    </div>
  );
}

/**
 * Renders either the uploaded certificate scan or a clean engraved certificate visual.
 */
export function CertificateVisual({
  cert,
  large = false,
}: {
  cert: CertificationItem;
  large?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  if (cert.image && !imgError) {
    return (
      <img
        src={cert.image}
        alt={`${cert.title} certificate issued by ${cert.issuer}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full object-cover ${large ? 'max-h-[70vh] rounded-xl' : 'aspect-[16/10]'}`}
      />
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-100 via-white to-blue-50 dark:from-[#0A1124] dark:via-[#0D152B] dark:to-[#13112D] border-b border-slate-200 dark:border-slate-800 ${
        large ? 'min-h-[340px] rounded-xl p-8 sm:p-10 border' : 'aspect-[16/10] p-5'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono-num text-[11px] tracking-wider text-slate-500 dark:text-slate-400">
          {cert.credentialId}
        </span>
        <Award
          className={`${large ? 'h-8 w-8' : 'h-5 w-5'} text-blue-600 dark:text-blue-400 shrink-0`}
          strokeWidth={1.7}
        />
      </div>

      <div className="my-auto py-3">
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">{cert.category}</p>
        <p
          className={`mt-1 font-display font-bold tracking-tight text-slate-900 dark:text-white ${
            large ? 'text-2xl sm:text-3xl' : 'text-sm sm:text-base line-clamp-2'
          }`}
        >
          {cert.title}
        </p>
        {large && (
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {cert.summary}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-slate-200/80 dark:border-slate-700/60 pt-3 text-xs text-slate-600 dark:text-slate-400">
        <span className="truncate">{cert.issuer}</span>
        <span className="font-mono-num shrink-0">{cert.date}</span>
      </div>
    </div>
  );
}

/**
 * Renders either a custom blog thumbnail image or a domain-matched editorial SVG graphic.
 */
export function BlogThumbnail({ post }: { post: BlogPost }) {
  const [imgError, setImgError] = useState(false);

  if (post.image && !imgError) {
    return (
      <img
        src={post.image}
        alt={post.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  const gradients: Record<BlogPost['visualTheme'], string> = {
    frontend: 'from-[#091532] via-[#0F2352] to-[#1D1548]',
    journey: 'from-[#0A1328] via-[#131C3A] to-[#261447]',
    casestudy: 'from-[#080F22] via-[#0D1E3E] to-[#142B4D]',
  };

  return (
    <div
      className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-gradient-to-br p-5 text-white ${gradients[post.visualTheme]}`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between text-xs text-blue-200/80">
        <span>{post.topic}</span>
        <BookOpen className="h-4 w-4 text-blue-300" />
      </div>
      {/* Clean abstract UI wireframe lines */}
      <div className="my-auto space-y-2.5">
        <div className="h-2.5 w-3/4 rounded-full bg-gradient-to-r from-blue-400/70 to-violet-400/60" />
        <div className="h-2 w-1/2 rounded-full bg-white/20" />
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="h-8 rounded-lg border border-white/10 bg-white/5" />
          <div className="h-8 rounded-lg border border-white/10 bg-white/5" />
          <div className="h-8 rounded-lg border border-blue-400/30 bg-blue-500/15" />
        </div>
      </div>
      <div className="font-mono-num text-[11px] text-slate-300/80">{post.readTime}</div>
    </div>
  );
}
