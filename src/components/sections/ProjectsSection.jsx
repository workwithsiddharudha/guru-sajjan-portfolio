"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, FolderGit2, Github, Info } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projectCategories, projectsList } from "@/data/projects";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [repos, setRepos] = useState([]);
  const [githubState, setGithubState] = useState("idle");

  const hasPlaceholders = projectsList.some((p) => p.isPlaceholder);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projectsList;
    return projectsList.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  // Fetch GitHub repositories ONLY once `githubUsername` is configured
  useEffect(() => {
    const username = siteConfig.contact.githubUsername?.trim();
    if (!username) return;

    let cancelled = false;
    setGithubState("loading");

    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=3`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Unable to load GitHub repositories");
        return res.json();
      })
      .then((data) => {
        if (!cancelled && Array.isArray(data)) {
          setRepos(data);
          setGithubState("ready");
        }
      })
      .catch(() => {
        if (!cancelled) setGithubState("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-zinc-800/70"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects & prototypes."
          description="Completed and ongoing personal, academic, hackathon, and team projects. Sample cards below are clearly marked placeholders until live case studies are added."
        />

        {/* Honest Placeholder Notice */}
        {hasPlaceholders ? (
          <Reveal className="mb-8 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50/80 dark:bg-zinc-900/40 px-4 py-3 flex items-start gap-3 text-xs sm:text-sm text-ink-lightMuted dark:text-ink-darkMuted">
            <Info className="h-4 w-4 mt-0.5 shrink-0 text-accent dark:text-accent-dark" aria-hidden="true" />
            <p>
              <strong className="font-medium text-ink-light dark:text-ink-dark">
                Placeholder Showcase:
              </strong>{" "}
              The cards labeled <span className="font-mono">[Sample]</span> are editable templates in{" "}
              <code className="font-mono text-accent dark:text-accent-dark">
                src/data/projects.js
              </code>{" "}
              ready to be replaced with Guru&apos;s real repositories and live deployments.
            </p>
          </Reveal>
        ) : null}

        {/* Filter Pills */}
        <Reveal className="flex flex-wrap gap-2 mb-10">
          {projectCategories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-ink-light text-white dark:bg-ink-dark dark:text-ink-light"
                    : "border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-ink-lightMuted dark:text-ink-darkMuted hover:text-ink-light dark:hover:text-ink-dark"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </Reveal>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <article className="group h-full flex flex-col rounded-3xl glass-panel overflow-hidden shadow-subtle dark:shadow-subtle-dark hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
                {/* Visual Preview / Screenshot Placeholder */}
                <div className="relative aspect-[16/9] w-full bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200/70 dark:border-zinc-800/70 overflow-hidden">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 560px"
                    />
                  ) : (
                    <div className="h-full w-full p-5 flex flex-col justify-between bg-hairline-grid">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        </div>
                        <span className="rounded-full border border-zinc-300/80 dark:border-zinc-700/80 bg-white/80 dark:bg-zinc-950/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-lightMuted dark:text-ink-darkMuted">
                          Screenshot Placeholder
                        </span>
                      </div>

                      <div className="my-auto text-center">
                        <FolderGit2
                          className="mx-auto h-7 w-7 text-accent/70 dark:text-accent-dark/70"
                          aria-hidden="true"
                        />
                        <p className="mt-2 font-mono text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                          Add image in public/images/projects/
                        </p>
                      </div>

                      <div className="h-1.5 w-1/3 rounded-full bg-zinc-300/70 dark:bg-zinc-700/70 mx-auto" />
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex-1 p-6 flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full ${
                        project.isPlaceholder
                          ? "bg-accent-soft dark:bg-accent-darkSoft text-accent dark:text-accent-dark"
                          : "bg-zinc-100 dark:bg-zinc-800 text-ink-lightMuted dark:text-ink-darkMuted"
                      }`}
                    >
                      {project.badge}
                    </span>
                    <span className="font-mono text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-lightMuted dark:text-ink-darkMuted">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-zinc-200 dark:border-zinc-800 px-2.5 py-0.5 font-mono text-[11px] text-ink-lightMuted dark:text-ink-darkMuted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-6 pt-4 border-t border-zinc-200/70 dark:border-zinc-800/70 flex items-center gap-4 text-xs font-medium">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Source Code</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-ink-lightMuted dark:text-ink-darkMuted opacity-75">
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub Link Pending</span>
                      </span>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent dark:text-accent-dark hover:underline"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-ink-lightMuted dark:text-ink-darkMuted opacity-75">
                        Live Demo Pending
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* GitHub Activity Integration (Graceful Empty State Until Username Added) */}
        <Reveal delay={0.12} className="mt-12">
          <div className="rounded-3xl glass-panel p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-ink-light dark:text-ink-dark">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-ink-light dark:text-ink-dark">
                    GitHub Activity
                  </h3>
                  <p className="text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                    {siteConfig.contact.githubUsername
                      ? `Latest public repositories for @${siteConfig.contact.githubUsername}`
                      : "Connect your GitHub username to display public repositories automatically"}
                  </p>
                </div>
              </div>

              {siteConfig.contact.githubUrl ? (
                <a
                  href={siteConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 px-4 py-1.5 text-xs font-medium text-ink-light dark:text-ink-dark hover:border-accent dark:hover:border-accent-dark"
                >
                  <span>Open GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            {!siteConfig.contact.githubUsername ? (
              <div className="mt-5 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-5 text-sm text-ink-lightMuted dark:text-ink-darkMuted">
                GitHub integration is standing by. Once you add your{" "}
                <code className="font-mono text-accent dark:text-accent-dark">
                  githubUsername
                </code>{" "}
                in <code className="font-mono">src/config/site.js</code>, this card will automatically show your recent public repositories.
              </div>
            ) : githubState === "loading" ? (
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-24 rounded-2xl bg-zinc-100 dark:bg-zinc-900 animate-pulse"
                  />
                ))}
              </div>
            ) : githubState === "error" || repos.length === 0 ? (
              <p className="mt-5 text-sm text-ink-lightMuted dark:text-ink-darkMuted">
                Unable to load public repositories right now. Visit GitHub directly to inspect code.
              </p>
            ) : (
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 p-4 hover:border-accent dark:hover:border-accent-dark transition-colors"
                  >
                    <p className="text-sm font-semibold text-ink-light dark:text-ink-dark truncate">
                      {repo.name}
                    </p>
                    <p className="mt-1 text-xs text-ink-lightMuted dark:text-ink-darkMuted line-clamp-2">
                      {repo.description || "Public repository"}
                    </p>
                    {repo.language ? (
                      <p className="mt-3 font-mono text-[11px] text-accent dark:text-accent-dark">
                        {repo.language}
                      </p>
                    ) : null}
                  </a>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
