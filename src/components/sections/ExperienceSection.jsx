import { experienceEntries } from "@/data/experience";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-zinc-800/70"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Background & Activities"
          title="Experience, learning & leadership."
          description="An honest overview of my academic journey, hackathons, technical workshops, volunteering, leadership roles, and certifications currently in progress."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-zinc-200 dark:border-zinc-800 space-y-8">
          {experienceEntries.map((entry, index) => (
            <Reveal key={entry.id} delay={index * 0.05} className="relative">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[29px] sm:-left-[37px] top-6 h-2.5 w-2.5 rounded-full bg-accent dark:bg-accent-dark ring-4 ring-surface-light dark:ring-surface-dark"
              />

              <div className="rounded-3xl glass-panel p-6 sm:p-7 shadow-subtle dark:shadow-subtle-dark">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent dark:text-accent-dark">
                    {entry.type}
                  </span>
                  <span className="rounded-full border border-zinc-200 dark:border-zinc-700 px-3 py-0.5 font-mono text-[11px] text-ink-lightMuted dark:text-ink-darkMuted">
                    {entry.status}
                  </span>
                </div>

                <h3 className="mt-3 text-lg sm:text-xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                  {entry.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-ink-lightMuted dark:text-ink-darkMuted">
                  {entry.organization}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-ink-lightMuted dark:text-ink-darkMuted">
                  {entry.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-zinc-100 dark:bg-zinc-800/80 px-2.5 py-0.5 font-mono text-[11px] text-ink-lightMuted dark:text-ink-darkMuted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
