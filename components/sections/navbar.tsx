'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_LINKS } from '@/lib/site-data';
import { BrandLogo } from '@/components/brand/brand-logo';

const HEADER_LINKS = NAV_LINKS.filter((link) => link.href !== '#contact');

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-200',
        scrolled
          ? 'border-b border-border bg-background/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8"
        aria-label="Primary"
      >
        <Link
          href="#top"
          className="group flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-md py-1 outline-none focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <BrandLogo variant="full" surface="lavender" />
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {HEADER_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="relative whitespace-nowrap shrink-0 py-2 text-sm font-medium text-ink-soft transition-colors duration-200 hover:text-ink after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-200 hover:after:scale-x-100 outline-none focus-visible:text-ink focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:rounded"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 md:block">
          <Link
            href="#contact"
            className="group inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-lavender transition-colors duration-200 hover:bg-violet outline-none focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Let&apos;s Work Together
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-lg text-ink transition-colors hover:bg-secondary md:hidden outline-none focus-visible:ring-2 focus-visible:ring-violet/70"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        {...(!open ? { inert: '' } : {})}
        className={cn(
          'overflow-hidden border-t border-border bg-background/98 backdrop-blur-md transition-[max-height,opacity] duration-200 md:hidden',
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {HEADER_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-ink transition-colors hover:bg-secondary hover:text-violet-deep outline-none focus-visible:ring-2 focus-visible:ring-violet/70"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mt-2 pt-2 border-t border-border">
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg bg-ink px-5 py-3 text-base font-semibold text-lavender transition-colors hover:bg-violet"
            >
              Let&apos;s Work Together
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
