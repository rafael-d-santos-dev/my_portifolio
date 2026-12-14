import Link from 'next/link';
import {
  AlertCircle,
  ArrowUpRight,
  Bot,
  ExternalLink,
  Info,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { AI_CASE_STUDIES, AI_CASE_STUDIES_DISCLOSURE } from '@/lib/site-data';
import { SectionHeading } from '@/components/sections/section-heading';

export function AiCaseStudies() {
  return (
    <section
      id="ai-case-studies"
      className="relative isolate overflow-hidden border-y border-white/10 bg-ink py-20 text-lavender sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-gradient-radial from-violet/20 via-violet/5 to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="AI Integration Concepts"
          title="AI Integration Case Studies"
          description="Explore how conversational assistants can be integrated into business websites to guide visitors, simplify decisions and improve customer interactions."
          className="[&_h2]:text-lavender [&_p]:text-lavender/80 [&_span]:text-[#B8B1FF] [&_span_span]:bg-[#B8B1FF]/50"
        />

        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {AI_CASE_STUDIES.map((study) => (
            <article
              key={study.name}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A79EFF]/40 hover:bg-white/[0.06] sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-medium">
                <span className="font-semibold uppercase tracking-[0.12em] text-[#B8B1FF]">
                  {study.category}
                </span>
                <span className="text-lavender/70">{study.badge}</span>
              </div>

              <div className="mt-5 flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-violet text-white shadow-soft transition-transform duration-300 group-hover:scale-105"
                >
                  <Bot className="h-5 w-5" />
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-lavender">
                  {study.name}
                </h3>
              </div>

              <dl className="mt-6 space-y-4 border-t border-white/10 pt-5">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B8B1FF]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Business Problem
                  </dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed tracking-[0.01em] text-lavender/85 text-pretty">
                    {study.businessProblem}
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B8B1FF]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Proposed AI Solution
                  </dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed tracking-[0.01em] text-lavender/85 text-pretty">
                    {study.proposedSolution}
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B8B1FF]">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    Potential Business Benefit
                  </dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed tracking-[0.01em] text-lavender/85 text-pretty">
                    {study.potentialBenefit}
                  </dd>
                </div>
              </dl>

              <div className="mt-auto pt-7">
                <Link
                  href={study.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${study.ctaLabel}: ${study.name}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full bg-lavender px-5 py-3 text-sm font-semibold text-ink shadow-soft transition-all duration-300 hover:bg-orange hover:text-ink outline-none focus-visible:ring-2 focus-visible:ring-lavender/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {study.ctaLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 flex items-start gap-3 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4 text-sm leading-relaxed text-lavender/80">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#B8B1FF]"
            aria-hidden="true"
          />
          <span>{AI_CASE_STUDIES_DISCLOSURE}</span>
        </p>
      </div>
    </section>
  );
}
