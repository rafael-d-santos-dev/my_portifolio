import { PROCESS } from '@/lib/site-data';
import { SectionHeading } from '@/components/sections/section-heading';

export function Process() {
  return (
    <section
      id="process"
      className="relative bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Process"
          title="How I work"
          description="A simple, transparent path from first conversation to a polished, finished website."
        />

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((item) => (
            <li
              key={item.step}
              className="group flex flex-col border-t-2 border-ink pt-5 transition-colors duration-200 hover:border-violet"
            >
              <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] tabular-nums text-violet-deep">
                Step {item.step}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft text-pretty">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
