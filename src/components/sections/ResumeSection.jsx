"use client";

import { useState } from "react";
import { Download, FileText, Info } from "lucide-react";
import { siteConfig } from "@/config/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ResumeSection() {
  const [showPlaceholderHelp, setShowPlaceholderHelp] = useState(false);

  return (
    <section
      id="resume"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-zinc-800/70 bg-surface-lightSubtle/50 dark:bg-surface-darkCard/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Curriculum Vitae"
          title="Resume & credentials."
          description="Ready for internship, placement, and freelance review."
        />

        <Reveal>
          <div className="rounded-3xl glass-panel p-6 sm:p-10 shadow-subtle dark:shadow-subtle-dark flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 shrink-0 rounded-2xl bg-accent-soft dark:bg-accent-darkSoft text-accent dark:text-accent-dark flex items-center justify-center">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                    {siteConfig.fullName} — Resume (PDF)
                  </h3>
                  {!siteConfig.resume.isUploaded ? (
                    <span className="rounded-full border border-dashed border-zinc-300 dark:border-zinc-700 px-2.5 py-0.5 font-mono text-[11px] text-ink-lightMuted dark:text-ink-darkMuted">
                      Placeholder
                    </span>
                  ) : null}
                </div>

                <p className="mt-1.5 text-sm text-ink-lightMuted dark:text-ink-darkMuted max-w-xl">
                  Includes education at {siteConfig.education.institution}, technical stack, project summaries, hackathons, and contact links.
                </p>
                <p className="mt-2 font-mono text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                  {siteConfig.resume.lastUpdatedLabel}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
              {siteConfig.resume.isUploaded ? (
                <a
                  href={siteConfig.resume.filePath}
                  download={siteConfig.resume.fileName}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-light dark:bg-ink-dark px-6 py-3 text-sm font-medium text-white dark:text-ink-light hover:opacity-90 transition-opacity"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowPlaceholderHelp((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-6 py-3 text-sm font-medium text-ink-light dark:text-ink-dark hover:border-accent dark:hover:border-accent-dark transition-colors"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Resume PDF (Placeholder)</span>
                </button>
              )}
            </div>
          </div>

          {!siteConfig.resume.isUploaded && showPlaceholderHelp ? (
            <div className="mt-4 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/70 p-5 flex items-start gap-3 text-sm text-ink-lightMuted dark:text-ink-darkMuted">
              <Info
                className="h-4 w-4 mt-0.5 shrink-0 text-accent dark:text-accent-dark"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-ink-light dark:text-ink-dark">
                  How to activate your resume download:
                </p>
                <p className="mt-1">
                  Save your PDF as{" "}
                  <code className="font-mono text-accent dark:text-accent-dark">
                    public/resume/guru-sajjan-resume.pdf
                  </code>{" "}
                  and change <code className="font-mono">resume.isUploaded</code> to{" "}
                  <code className="font-mono">true</code> inside{" "}
                  <code className="font-mono">src/config/site.js</code>. Meanwhile, feel free to request a copy via the Contact form below.
                </p>
              </div>
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
