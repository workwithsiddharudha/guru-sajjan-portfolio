import { Download, FileText } from "lucide-react";
import { siteConfig } from "@/config/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ResumeSection() {
  return (
    <section
      id="resume"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-zinc-800/70 bg-surface-lightSubtle/50 dark:bg-surface-darkCard/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Curriculum Vitae" title="Resume." />

        <Reveal>
          <div className="rounded-3xl glass-panel p-6 sm:p-10 shadow-subtle dark:shadow-subtle-dark flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 shrink-0 rounded-2xl bg-accent-soft dark:bg-accent-darkSoft text-accent dark:text-accent-dark flex items-center justify-center">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                  {siteConfig.fullName} — Resume (PDF)
                </h3>
                {siteConfig.resume.lastUpdatedLabel ? (
                  <p className="mt-2 font-mono text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                    {siteConfig.resume.lastUpdatedLabel}
                  </p>
                ) : null}
              </div>
            </div>

            <a
              href={siteConfig.resume.filePath}
              download={siteConfig.resume.fileName}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-light dark:bg-ink-dark px-6 py-3 text-sm font-medium text-white dark:text-ink-light hover:opacity-90 transition-opacity"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
