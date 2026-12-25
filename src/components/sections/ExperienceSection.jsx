import { experienceEntries } from "@/data/experience";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-14 sm:py-20 lg:py-24 border-t border-zinc-200/70 dark:border-zinc-800/70"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Background & Activities"
          title="Experience, learning & leadership."
          description="Education, hackathons, workshops, leadership, and ongoing certifications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {experienceEntries.map((entry, index) => (
            <Reveal
              key={entry.id}
              delay={index * 0.05}
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <div className="h-full rounded-3xl glass-panel p-6 shadow-subtle dark:shadow-subtle-dark">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent dark:text-accent-dark">
                    {entry.type}
                  </span>
                  <span className="rounded-full border border-zinc-200 dark:border-zinc-700 px-3 py-0.5 font-mono text-[11px] text-ink-lightMuted dark:text-ink-darkMuted">
                    {entry.status}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                  {entry.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-ink-lightMuted dark:text-ink-darkMuted">
                  {entry.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-lightMuted dark:text-ink-darkMuted">
                  {entry.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
