import Link from 'next/link';
import { ArrowUpRight, Github, ExternalLink, Check } from 'lucide-react';
import { PROJECTS } from '@/lib/site-data';
import { SectionHeading } from '@/components/sections/section-heading';
import { ProjectPreview } from '@/components/sections/project-preview';
import { cn } from '@/lib/utils';

export function Work() {
  return (
    <section id="work" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects & concepts"
          description="A selection of deployed builds and website concepts. Each card outlines the structure, capabilities, and technical stack behind the work."
        />

        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.name} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const hasDemo = Boolean(project.demoUrl);
  const hasRepo = Boolean(project.repoUrl);
  const isFeatured = index === 0;

  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-3xl border border-border/80 bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift',
        isFeatured &&
          'lg:col-span-2 lg:grid lg:grid-cols-[1.12fr_1fr] lg:items-stretch'
      )}
    >
      {/* Preview */}
      <div
        className={cn(
          'relative aspect-[16/10] overflow-hidden border-b border-border/60',
          isFeatured &&
            'lg:aspect-auto lg:h-full lg:min-h-[340px] lg:border-b-0 lg:border-r'
        )}
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <ProjectPreview kind={project.preview} className="h-full w-full" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/5 via-transparent to-transparent" />
      </div>

      {/* Body */}
      <div
        className={cn(
          'flex flex-1 flex-col p-6 sm:p-7',
          isFeatured && 'lg:justify-between lg:p-9'
        )}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-medium">
            <span className="font-semibold uppercase tracking-[0.12em] text-violet-deep">
              {project.category}
            </span>
            <span className="text-ink-soft/75">
              {project.concept ? 'Portfolio Concept' : 'Featured Application'}
            </span>
          </div>

          <h3
            className={cn(
              'mt-3 font-display font-semibold tracking-tight text-ink text-balance',
              isFeatured ? 'text-2xl sm:text-[1.75rem]' : 'text-2xl'
            )}
          >
            {project.name}
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft text-pretty">
            {project.description}
          </p>

          <ul className="mt-5 grid gap-x-4 gap-y-2 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-[0.84rem] leading-snug text-ink-soft"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border/60 pt-4 font-mono text-xs text-ink-soft/85">
            {project.tech.map((t, i) => (
              <span key={t} className="inline-flex items-center gap-2">
                {i > 0 && (
                  <span aria-hidden="true" className="text-ink-soft/35">
                    /
                  </span>
                )}
                <span>{t}</span>
              </span>
            ))}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 pt-1">
          {hasDemo ? (
            <Link
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live Demo: ${project.name}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full bg-violet px-5 py-3 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:bg-violet-deep hover:shadow-lift outline-none focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <span
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-dashed border-violet/40 bg-violet/5 px-5 py-3 text-sm font-medium text-ink-soft/70"
              title="Demo URL will be added when available"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Demo link pending
            </span>
          )}

          {hasRepo ? (
            <Link
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Source Code: ${project.name}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-ink/15 bg-white/60 px-5 py-3 text-sm font-semibold text-ink transition-all duration-300 hover:border-violet/40 hover:text-violet outline-none focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Source Code
            </Link>
          ) : (
            <span
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-dashed border-ink/15 px-5 py-3 text-sm font-medium text-ink-soft/70"
              title="Repository URL will be added when available"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Repo link pending
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
