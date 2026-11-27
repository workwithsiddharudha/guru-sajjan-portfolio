"use client";

import { useMemo, useState } from "react";
import { Layers, Search } from "lucide-react";
import { skillCategories, skillsList } from "@/data/skills";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState(skillsList[0]);

  const filteredSkills = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return skillsList.filter((skill) => {
      const matchesCategory =
        activeCategory === "all" || skill.category === activeCategory;
      const matchesQuery =
        !normalized ||
        skill.name.toLowerCase().includes(normalized) ||
        skill.summary.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-zinc-800/70 bg-surface-lightSubtle/50 dark:bg-surface-darkCard/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technical Capabilities"
          title="Skills & engineering toolkit."
          description="Self-reported intermediate proficiency across core programming languages, full-stack web frameworks, databases, developer tools, and UI/UX craft."
        />

        {/* Controls: Category Filter Tabs + Search */}
        <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            {skillCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-ink-light text-white dark:bg-ink-dark dark:text-ink-light"
                      : "border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-ink-lightMuted dark:text-ink-darkMuted hover:text-ink-light dark:hover:text-ink-dark"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-lightMuted dark:text-ink-darkMuted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills..."
              aria-label="Search technical skills"
              className="w-full rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 pl-9 pr-4 py-1.5 text-sm text-ink-light dark:text-ink-dark placeholder:text-ink-lightMuted dark:placeholder:text-ink-darkMuted"
            />
          </div>
        </Reveal>

        {/* Interactive Skill Grid + Detail Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Reveal className="lg:col-span-8">
            {filteredSkills.length === 0 ? (
              <div className="rounded-2xl glass-panel p-8 text-center text-sm text-ink-lightMuted dark:text-ink-darkMuted">
                No matching skills found for &ldquo;{query}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {filteredSkills.map((skill) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      className={`text-left rounded-2xl p-4 border transition-all ${
                        isSelected
                          ? "border-accent dark:border-accent-dark bg-white dark:bg-zinc-900 shadow-subtle dark:shadow-subtle-dark"
                          : "border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700"
                      }`}
                    >
                      <p className="text-sm font-semibold text-ink-light dark:text-ink-dark">
                        {skill.name}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-ink-lightMuted dark:text-ink-darkMuted">
                        Intermediate
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </Reveal>

          {/* Spotlight Detail Panel */}
          <Reveal delay={0.08} className="lg:col-span-4">
            <div className="rounded-3xl glass-panel p-6 shadow-subtle dark:shadow-subtle-dark sticky top-24">
              <div className="flex items-center gap-2 text-accent dark:text-accent-dark">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.15em]">
                  Skill Details
                </span>
              </div>

              {selectedSkill ? (
                <>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                    {selectedSkill.name}
                  </h3>
                  <span className="mt-2 inline-block rounded-full border border-zinc-200 dark:border-zinc-700 px-3 py-0.5 font-mono text-[11px] text-ink-lightMuted dark:text-ink-darkMuted">
                    {selectedSkill.level}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-ink-lightMuted dark:text-ink-darkMuted">
                    {selectedSkill.summary}
                  </p>
                </>
              ) : null}

              <p className="mt-6 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                Click any skill tile to view how it fits into my workflow. No artificial percentages are used.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
