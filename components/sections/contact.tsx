'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Github,
  Mail,
  ArrowUpRight,
  Globe,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';
import { SITE } from '@/lib/site-data';
import { SectionHeading } from '@/components/sections/section-heading';
import { cn } from '@/lib/utils';

const SCOPES = [
  'Business Website',
  'Landing Page',
  'Site Redesign',
  'Custom Web App',
] as const;

type ScopeOption = (typeof SCOPES)[number];

export function Contact() {
  const [selectedScope, setSelectedScope] =
    React.useState<ScopeOption>('Business Website');
  const [copied, setCopied] = React.useState(false);

  const mailtoHref = React.useMemo(() => {
    const subject = encodeURIComponent(
      `Project Inquiry — ${selectedScope}`
    );
    const body = encodeURIComponent(
      `Hi Rafael,\n\nI'm interested in discussing a ${selectedScope} project.\n\nAbout my business / goal:\n`
    );
    return `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  }, [selectedScope]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE.email);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Clipboard API may be blocked in restricted contexts; mailto link remains available
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-ink py-20 text-lavender sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Have a project in mind?"
              description="Tell me what you're building, and let's explore how I can help."
              className="[&_h2]:text-lavender [&_p]:text-lavender/80 [&>p:first-child]:text-[#A79EFF] [&>p:first-child_span:first-child]:bg-[#A79EFF]/60"
            />

            <p className="mt-5 max-w-md text-sm leading-relaxed text-lavender/80 text-pretty">
              Whether you need a brand-new website or a redesign of an existing
              one, I&apos;m happy to talk through the details with no
              obligation.
            </p>

            {/* Honest Scope Pre-selector for Email */}
            <div className="mt-8">
              <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#A79EFF]">
                Select project focus
              </p>
              <div
                role="group"
                aria-label="Project focus"
                className="mt-3 flex flex-wrap gap-2"
              >
                {SCOPES.map((scope) => {
                  const active = selectedScope === scope;
                  return (
                    <button
                      key={scope}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedScope(scope)}
                      className={cn(
                        'inline-flex min-h-[40px] items-center whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-lavender/80',
                        active
                          ? 'border-lavender bg-lavender text-ink'
                          : 'border-white/15 bg-white/[0.03] text-lavender/85 hover:border-white/35 hover:text-lavender'
                      )}
                    >
                      {scope}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={mailtoHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-lavender px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-violet hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-lavender/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                Email Rafael
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-lavender transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.08] outline-none focus-visible:ring-2 focus-visible:ring-lavender/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#A79EFF]" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-lavender/75" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>
          </div>

          <div className="divide-y divide-white/10 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-2">
            <div className="py-5">
              <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#A79EFF]">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 break-all rounded-md py-1 text-base font-medium text-lavender underline-offset-4 transition-colors hover:text-[#A79EFF] hover:underline"
              >
                {SITE.email}
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="py-5">
              <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#A79EFF]">
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </p>
              <Link
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 break-all rounded-md py-1 text-base font-medium text-lavender underline-offset-4 transition-colors hover:text-[#A79EFF] hover:underline"
              >
                github.com/rafael-d-santos-dev
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="py-5">
              <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#A79EFF]">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                Availability
              </p>
              <p className="mt-2.5 text-base font-medium text-lavender">
                {SITE.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
