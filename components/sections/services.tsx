import { SERVICES } from '@/lib/site-data';
import { SectionHeading } from '@/components/sections/section-heading';

export function Services() {
  return (
    <section
      id="services"
      className="relative border-b border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services"
          title="What I can build for you"
          description="Three focused services I offer through my developing skills and portfolio, aimed at small businesses that need a clear, modern presence online."
        />

        <ol className="mt-12 divide-y divide-border border-y border-border">
          {SERVICES.map((service, i) => (
            <li
              key={service.title}
              className="group grid gap-3 py-8 transition-colors duration-200 hover:bg-card/60 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:px-4"
            >
              <span className="font-mono text-sm font-medium tabular-nums text-violet-deep lg:col-span-2">
                0{i + 1}
              </span>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink lg:col-span-4">
                {service.title}
              </h3>
              <p className="text-[0.98rem] leading-relaxed text-ink-soft text-pretty lg:col-span-6">
                {service.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
