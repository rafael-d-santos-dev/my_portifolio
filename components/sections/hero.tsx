'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, SITE } from '@/lib/site-data';
import { ProjectPreview } from '@/components/sections/project-preview';
import { cn } from '@/lib/utils';

const SHOWCASE_PROJECTS = PROJECTS.filter((p) =>
  ['SupportDesk Lite', 'ORVYN ONE', 'AgendaFlow'].includes(p.name)
);

export function Hero() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeProject = SHOWCASE_PROJECTS[activeIndex] ?? PROJECTS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-50 mask-fade-b"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {/* Editorial Intro */}
        <div className="animate-reveal-up">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">
            <span className="font-medium text-violet-deep">{SITE.role}</span>
            <span aria-hidden="true" className="text-ink-soft/40">
              ·
            </span>
            <span>{SITE.location}</span>
          </div>

          <h1 className="mt-5 font-display text-[2.25rem] font-semibold leading-[1.06] tracking-tight text-ink text-balance sm:text-5xl lg:text-[3.6rem]">
            Websites built to help small businesses{' '}
            <em className="font-normal italic text-violet-deep">stand out</em>{' '}
            with clarity.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft text-pretty sm:text-lg">
            Modern, responsive websites and user-friendly digital experiences
            designed to help small businesses strengthen their online presence.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="#work"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-lavender shadow-soft transition-all duration-200 hover:bg-violet outline-none focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Explore Selected Work
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink/40 hover:text-violet-deep outline-none focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Start a Conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Interactive Live Craft Showcase */}
        <div className="rounded-xl border border-border bg-card shadow-soft overflow-hidden">
          {/* Project Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Featured work previews"
            className="grid grid-cols-3 border-b border-border bg-secondary/50"
          >
            {SHOWCASE_PROJECTS.map((project, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={project.name}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'flex min-h-[44px] items-center justify-center gap-1.5 border-b-2 px-2 py-2.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet/70',
                    selected
                      ? 'border-violet bg-card font-semibold text-ink'
                      : 'border-transparent text-ink-soft hover:text-ink'
                  )}
                >
                  <span className="font-mono text-[0.68rem] tabular-nums text-violet-deep">
                    0{idx + 1}
                  </span>
                  <span className="truncate">{project.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Live UI Preview Frame */}
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-secondary/40">
            <ProjectPreview
              kind={activeProject.preview}
              className="h-full w-full"
            />
          </div>

          {/* Caption & Direct Demo Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold text-ink">
                {activeProject.name}
              </p>
              <p className="mt-0.5 truncate text-xs text-ink-soft">
                {activeProject.category} ·{' '}
                {activeProject.concept ? 'Portfolio Concept' : 'Live Application'}
              </p>
            </div>
            <Link
              href={activeProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo for ${activeProject.name}`}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink/40 hover:text-violet-deep outline-none focus-visible:ring-2 focus-visible:ring-violet/70"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
