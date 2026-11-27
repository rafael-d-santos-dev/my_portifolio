import { cn } from '@/lib/utils';
import { SITE } from '@/lib/site-data';

export type BrandSurface = 'light' | 'dark' | 'lavender' | 'violet';
export type BrandTone = 'brand' | 'monochrome';

interface BrandMarkProps {
  className?: string;
  surface?: BrandSurface;
  tone?: BrandTone;
  size?: 'sm' | 'md' | 'lg';
}

interface BrandLogoProps extends BrandMarkProps {
  variant?: 'full' | 'compact';
  name?: string;
  wordmarkClassName?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandMarkProps['size']>, string> = {
  sm: 'h-6 w-[30px]',
  md: 'h-7 w-[35px]',
  lg: 'h-9 w-[45px]',
};

const SURFACE_COLORS: Record<
  BrandSurface,
  { primary: string; accent: string; wordmark: string }
> = {
  light: {
    primary: 'text-ink',
    accent: 'text-violet',
    wordmark: 'text-ink',
  },
  lavender: {
    primary: 'text-ink',
    accent: 'text-violet-deep',
    wordmark: 'text-ink',
  },
  dark: {
    primary: 'text-lavender',
    accent: 'text-[#A79EFF]',
    wordmark: 'text-lavender',
  },
  violet: {
    primary: 'text-white',
    accent: 'text-orange',
    wordmark: 'text-white',
  },
};

/**
 * Compact RD monogram mark built with custom vector paths.
 * Designed for high legibility on light, dark, lavender, and violet surfaces.
 */
export function BrandMark({
  className,
  surface = 'light',
  tone = 'brand',
  size = 'md',
}: BrandMarkProps) {
  const palette = SURFACE_COLORS[surface];
  const primaryColor =
    tone === 'monochrome' ? 'text-current' : palette.primary;
  const accentColor = tone === 'monochrome' ? 'text-current' : palette.accent;

  return (
    <svg
      viewBox="0 0 40 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn(
        'shrink-0 transition-transform duration-300',
        SIZE_CLASSES[size],
        className
      )}
    >
      {/* R — Vertical pillar */}
      <path d="M3 4H7V28H3V4Z" className={primaryColor} fill="currentColor" />

      {/* R — Open-waist architectural bowl & angled leg */}
      <path
        d="M7 4H12.2C16.6 4 19.2 6.7 19.2 10.6C19.2 14 16.9 16.5 13.8 16.9L19.6 28H15.1L10.2 17.5H9.2V13.8H12C14.2 13.8 15.4 12.5 15.4 10.8C15.4 9 14.2 7.8 12 7.8H7V4Z"
        className={primaryColor}
        fill="currentColor"
      />

      {/* D — Balanced geometric stem & sweeping squircle arc */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.5 4H26.5C33.4 4 37 8.4 37 16C37 23.6 33.4 28 26.5 28H21.5V4ZM25.5 7.9V24.1H26.6C30.8 24.1 33 21.3 33 16C33 10.7 30.8 7.9 26.6 7.9H25.5Z"
        className={accentColor}
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Primary brand identity lockup.
 * - `full`: RD monogram paired with the Rafael Douglas display wordmark.
 * - `compact`: RD monogram only.
 */
export function BrandLogo({
  variant = 'full',
  surface = 'light',
  tone = 'brand',
  size = 'md',
  name = SITE.name,
  className,
  wordmarkClassName,
}: BrandLogoProps) {
  const palette = SURFACE_COLORS[surface];
  const wordmarkColor =
    tone === 'monochrome' ? 'text-current' : palette.wordmark;

  if (variant === 'compact') {
    return (
      <BrandMark
        surface={surface}
        tone={tone}
        size={size}
        className={className}
      />
    );
  }

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <BrandMark
        surface={surface}
        tone={tone}
        size={size}
        className="group-hover:scale-105"
      />
      <span
        className={cn(
          'font-display text-[1.05rem] font-semibold tracking-tight',
          wordmarkColor,
          wordmarkClassName
        )}
      >
        {name}
      </span>
    </span>
  );
}
