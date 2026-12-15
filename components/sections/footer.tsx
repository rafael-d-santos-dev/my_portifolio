import Link from 'next/link';
import { Github, ArrowUp, Mail } from 'lucide-react';
import { SITE, NAV_LINKS } from '@/lib/site-data';
import { BrandLogo } from '@/components/brand/brand-logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink text-lavender">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              href="#top"
              className="group inline-flex min-h-[44px] items-center rounded-md text-base font-semibold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-lavender/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <BrandLogo variant="full" surface="dark" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-lavender/75">
              Freelance web design &amp; development for small businesses.
              Available for remote projects worldwide.
            </p>
          </div>

          <div>
            <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#A79EFF]">
              Navigation
            </p>
            <ul className="mt-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center rounded-md text-sm text-lavender/80 transition-colors hover:text-lavender"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#A79EFF]">
              Connect
            </p>
            <ul className="mt-4 space-y-1">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md text-sm text-lavender/80 transition-colors hover:text-lavender"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email
                </a>
              </li>
              <li>
                <Link
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md text-sm text-lavender/80 transition-colors hover:text-lavender"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-lavender/70">
            &copy; {year} {SITE.name}. All rights reserved.
          </p>
          <Link
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-lavender/85 transition-colors hover:border-white/35 hover:text-lavender"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
