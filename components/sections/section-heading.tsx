import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <p className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-violet-deep">
        <span aria-hidden="true" className="h-px w-5 bg-violet-deep/50" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink text-balance sm:text-[2.5rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-soft text-pretty sm:text-[1.05rem]">
          {description}
        </p>
      )}
    </div>
  );
}
