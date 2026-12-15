import Link from 'next/link';
import { ArrowUpRight, ExternalLink, Info } from 'lucide-react';
import { AI_CASE_STUDIES, AI_CASE_STUDIES_DISCLOSURE } from '@/lib/site-data';
import { SectionHeading } from '@/components/sections/section-heading';

export function AiCaseStudies() {
  return (
    <section
      id="ai-case-studies"
      className="relative border-y border-white/10 bg-ink py-20 text-lavender sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="AI Integration Concepts"
          title="AI Integration Case Studies"
          description="Explore how conversational assistants can be integrated into business websites to guide visitors, simplify decisions and improve customer interactions."
          className="[&_h2]:text-lavender [&_p]:text-lavender/80 [&>p:first-child]:text-[#A79EFF] [&>p:first-child_span:first-child]:bg-[#A79EFF]/60"
        />

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {AI_CASE_STUDIES.map((study, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0');
            return (
              <article
                key={study.name}
                className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.03] p-6 transition-colors duration-200 hover:border-white/30 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[0.72rem] tracking-wide">
                    <span className="font-medium text-[#A79EFF]">
                      <span className="tabular-nums">{indexLabel}</span> ·{' '}
                      {study.category}
                    </span>
                    <span className="text-lavender/70">{study.badge}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-lavender">
                    {study.name}
                  </h3>

                  <dl className="mt-6 divide-y divide-white/10 border-t border-white/10">
                    <div className="py-4">
                      <dt className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#A79EFF]">
                        Business Problem
                      </dt>
                      <dd className="mt-1.5 text-[0.95rem] leading-relaxed tracking-[0.01em] text-lavender/85 text-pretty">
                        {study.businessProblem}
                      </dd>
                    </div>

                    <div className="py-4">
                      <dt className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#A79EFF]">
                        Proposed AI Solution
                      </dt>
                      <dd className="mt-1.5 text-[0.95rem] leading-relaxed tracking-[0.01em] text-lavender/85 text-pretty">
                        {study.proposedSolution}
                      </dd>
                    </div>

                    <div className="pt-4">
                      <dt className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#A79EFF]">
                        Potential Business Benefit
                      </dt>
                      <dd className="mt-1.5 text-[0.95rem] leading-relaxed tracking-[0.01em] text-lavender/85 text-pretty">
                        {study.potentialBenefit}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <Link
                    href={study.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${study.ctaLabel}: ${study.name}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-lavender px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-violet hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-lavender/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    {study.ctaLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 flex items-start gap-3 rounded-xl border border-white/12 bg-white/[0.02] px-5 py-4 text-sm leading-relaxed text-lavender/75">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#A79EFF]"
            aria-hidden="true"
          />
          <span>{AI_CASE_STUDIES_DISCLOSURE}</span>
        </p>
      </div>
    </section>
  );
}
