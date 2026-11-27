import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { sectionsConfig } from "@/config/sections";
import { testimonialsList } from "@/data/testimonials";

export default function Footer() {
  const year = new Date().getFullYear();

  const quickLinks = sectionsConfig.filter((section) => {
    if (!section.enabled) return false;
    if (section.id === "testimonials" && testimonialsList.length === 0) {
      return false;
    }
    return ["home", "about", "projects", "services", "contact"].includes(
      section.id
    );
  });

  return (
    <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-surface-light dark:bg-surface-dark">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold tracking-[-0.02em] text-ink-light dark:text-ink-dark">
            {siteConfig.brandName}
          </p>
          <p className="mt-1 text-sm text-ink-lightMuted dark:text-ink-darkMuted">
            {siteConfig.role} · {siteConfig.domain}
          </p>
          <p className="mt-2 text-xs text-ink-lightMuted dark:text-ink-darkMuted">
            © {year} {siteConfig.fullName}. Built with Next.js & Tailwind CSS.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
          {quickLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-ink-lightMuted dark:text-ink-darkMuted hover:text-ink-light dark:hover:text-ink-dark transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="inline-flex items-center gap-1.5 text-sm text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </a>

          <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
            ·
          </span>

          <a
            href={siteConfig.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark transition-colors"
          >
            <span>Instagram</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {siteConfig.contact.githubUrl ? (
            <>
              <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                ·
              </span>
              <a
                href={siteConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </>
          ) : null}

          {siteConfig.contact.linkedinUrl ? (
            <>
              <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                ·
              </span>
              <a
                href={siteConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
