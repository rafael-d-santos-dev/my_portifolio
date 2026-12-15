'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Github,
  ExternalLink,
  Check,
  ChevronDown,
} from 'lucide-react';
import { PROJECTS } from '@/lib/site-data';
import { SectionHeading } from '@/components/sections/section-heading';
import { ProjectPreview } from '@/components/sections/project-preview';
import { cn } from '@/lib/utils';

type FilterId = 'all' | 'apps' | 'business' | 'creative';

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'apps', label: 'Web Apps' },
  { id: 'business', label: 'Business' },
  { id: 'creative', label: 'Creative / 3D' },
];

function matchesFilter(project: (typeof PROJECTS)[number], filter: FilterId) {
  if (filter === 'all') return true;
  if (filter === 'apps') {
    return (
      project.name === 'SupportDesk Lite' || project.name === 'AgendaFlow'
    );
  }
  if (filter === 'business') {
    return (
      project.name === 'NorthStar Cleaning' ||
      project.name === 'NovaFit Fitness Studio'
    );
  }
  return project.name === 'ORVYN ONE';
}

export function Work() {
  const [filter, setFilter] = React.useState<FilterId>('all');

  const filteredProjects = React.useMemo(
    () => PROJECTS.filter((project) => matchesFilter(project, filter)),
    [filter]
  );

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects & concepts"
            description="Deployed applications and interactive website concepts. Filter by discipline or expand any project to inspect its full capabilities."
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-border bg-card p-1"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              const count = PROJECTS.filter((p) =>
                matchesFilter(p, item.id)
              ).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    'inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-violet/70',
                    active
                      ? 'bg-ink text-lavender'
                      : 'text-ink-soft hover:bg-secondary hover:text-ink'
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    className={cn(
                      'font-mono text-[0.68rem] tabular-nums',
                      active ? 'text-lavender/75' : 'text-ink-soft/65'
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isHorizontal =
              (filter === 'all' && idx === 0) || filteredProjects.length === 1;
            const globalIndex = PROJECTS.findIndex(
              (p) => p.name === project.name
            );
            return (
              <ProjectCard
                key={project.name}
                project={project}
                number={globalIndex + 1}
                horizontal={isHorizontal}
                defaultExpanded={filter === 'all' && idx === 0}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  number,
  horizontal,
  defaultExpanded = false,
}: {
  project: (typeof PROJECTS)[number];
  number: number;
  horizontal: boolean;
  defaultExpanded?: boolean;
}) {
  const [expanded, setExpanded] = React.useState(defaultExpanded);
  const hasDemo = Boolean(project.demoUrl);
  const hasRepo = Boolean(project.repoUrl);
  const indexLabel = String(number).padStart(2, '0');

  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-soft transition-colors duration-200 hover:border-ink/25',
        horizontal && 'lg:col-span-2 lg:grid lg:grid-cols-[1.12fr_1fr] lg:items-stretch'
      )}
    >
      {/* Preview */}
      <div
        className={cn(
          'relative aspect-[16/10] overflow-hidden border-b border-border bg-secondary/40',
          horizontal &&
            'lg:aspect-auto lg:h-full lg:min-h-[340px] lg:border-b-0 lg:border-r'
        )}
      >
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <ProjectPreview kind={project.preview} className="h-full w-full" />
        </div>
      </div>

      {/* Body */}
      <div
        className={cn(
          'flex flex-1 flex-col justify-between p-6 sm:p-7',
          horizontal && 'lg:p-8'
        )}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[0.72rem] tracking-wide text-ink-soft">
            <span className="font-medium text-violet-deep">
              <span className="tabular-nums">{indexLabel}</span> ·{' '}
              {project.category}
            </span>
            <span>
              {project.concept ? 'Portfolio Concept' : 'Production Build'}
            </span>
          </div>

          <h3
            className={cn(
              'mt-3 font-display font-semibold tracking-tight text-ink text-balance',
              horizontal ? 'text-2xl sm:text-[1.75rem]' : 'text-2xl'
            )}
          >
            {project.name}
          </h3>

          <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft text-pretty">
            {project.description}
          </p>

          {/* Mono Tech Stack Strip */}
          <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border pt-4 font-mono text-xs text-ink-soft">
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

          {/* Expandable Scope & Features */}
          <div className="mt-4 border-t border-border/70 pt-3">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex min-h-[40px] w-full items-center justify-between gap-2 rounded-md py-1.5 text-left text-xs font-semibold text-ink transition-colors hover:text-violet-deep outline-none focus-visible:ring-2 focus-visible:ring-violet/70"
            >
              <span>
                Scope &amp; features{' '}
                <span className="font-mono font-normal tabular-nums text-ink-soft">
                  ({project.features.length})
                </span>
              </span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 shrink-0 text-ink-soft transition-transform duration-200',
                  expanded && 'rotate-180 text-violet-deep'
                )}
                aria-hidden="true"
              />
            </button>

            {expanded && (
              <ul className="mt-2.5 grid gap-x-4 gap-y-2 pb-1 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-[0.84rem] leading-snug text-ink-soft"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-deep"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
          {hasDemo ? (
            <Link
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live Demo: ${project.name}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-lavender transition-colors duration-200 hover:bg-violet outline-none focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <span
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-dashed border-border px-4 py-2.5 text-sm font-medium text-ink-soft/75"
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
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-border bg-transparent px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink/40 hover:text-violet-deep outline-none focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Source Code
            </Link>
          ) : (
            <span
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-dashed border-border px-4 py-2.5 text-sm font-medium text-ink-soft/75"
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
