import { SITE } from '@/lib/site-data';
import { SectionHeading } from '@/components/sections/section-heading';

const VALUES = [
  {
    number: '01',
    title: 'Clean, modern design',
    text: 'Layouts that put your content first and feel current without being flashy.',
  },
  {
    number: '02',
    title: 'Responsive by default',
    text: 'Every site is built to work well on phones, tablets, and desktops.',
  },
  {
    number: '03',
    title: 'Accessible & readable',
    text: 'Good contrast, semantic structure, and keyboard-friendly navigation.',
  },
  {
    number: '04',
    title: 'Solid, maintainable code',
    text: 'Modern tools and clean code so the site is easy to update later.',
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative border-b border-border bg-secondary/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHeading
              eyebrow="About"
              title="Thoughtful design. Practical solutions."
            />
            <div className="mt-7 max-w-md space-y-4 text-[0.98rem] leading-relaxed text-ink-soft text-pretty">
              <p>
                I&apos;m {SITE.name}, an aspiring freelance web designer and
                developer focused on building modern, responsive, and
                user-friendly websites.
              </p>
              <p>
                I&apos;m developing my portfolio through practical projects and
                enjoy creating clean, engaging digital experiences that help
                small businesses strengthen their online presence. My approach
                is straightforward: clear structure, honest communication, and a
                focus on what your visitors actually need.
              </p>
              <p>
                I&apos;m open to freelance opportunities and collaborations
                worldwide, and I treat every project as a chance to build
                something that genuinely works for the people who use it.
              </p>
            </div>
          </div>

          <ol className="divide-y divide-border border-y border-border">
            {VALUES.map((value) => (
              <li
                key={value.title}
                className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr] sm:items-baseline sm:gap-6"
              >
                <span className="font-mono text-xs font-medium tabular-nums text-violet-deep">
                  {value.number}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft text-pretty">
                    {value.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
