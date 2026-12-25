import { skillCategories, skillsList } from "@/data/skills";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-zinc-800/70 bg-surface-lightSubtle/50 dark:bg-surface-darkCard/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Skills" title="Tools I work with." />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.05}>
              <div className="h-full rounded-2xl glass-panel p-5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent dark:text-accent-dark">
                  {category.label}
                </h3>
                <ul className="mt-4 space-y-2 text-sm font-medium text-ink-light dark:text-ink-dark">
                  {skillsList
                    .filter((skill) => skill.category === category.id)
                    .map((skill) => (
                      <li key={skill.name}>{skill.name}</li>
                    ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
