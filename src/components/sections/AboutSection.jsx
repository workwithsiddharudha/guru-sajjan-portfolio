import Image from "next/image";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-zinc-800/70">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About"
          title={siteConfig.about.headline}
          description="Undergraduate Computer Science student focused on clean engineering, thoughtful design, and continuous learning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Portrait Placeholder + Education & Profiles */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl glass-panel p-5 shadow-subtle dark:shadow-subtle-dark">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800/70 flex items-center justify-center">
                {siteConfig.profileImage.hasPhoto ? (
                  <Image
                    src={siteConfig.profileImage.photoPath}
                    alt={siteConfig.profileImage.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 420px"
                  />
                ) : (
                  <div className="text-center px-6">
                    <div className="mx-auto h-20 w-20 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 flex items-center justify-center">
                      <span className="text-2xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                        GS
                      </span>
                    </div>
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-lightMuted dark:text-ink-darkMuted">
                      Profile Photo Placeholder
                    </p>
                    <p className="mt-1 text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                      Add your portrait in{" "}
                      <code className="font-mono text-accent dark:text-accent-dark">
                        public/images/
                      </code>
                    </p>
                  </div>
                )}
              </div>

              {/* Education Card */}
              <div className="mt-5 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-xl bg-accent-soft dark:bg-accent-darkSoft p-2 text-accent dark:text-accent-dark">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-light dark:text-ink-dark">
                      {siteConfig.education.degree}
                    </p>
                    <p className="text-sm text-ink-lightMuted dark:text-ink-darkMuted">
                      {siteConfig.education.institution}
                    </p>
                    <p className="mt-1 font-mono text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                      Expected Graduation: {siteConfig.education.expectedGraduation}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{siteConfig.availability.location}</span>
                </div>
              </div>
            </div>

            {/* Social Profile Links / Editable Placeholders */}
            <div className="rounded-2xl glass-panel p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-lightMuted dark:text-ink-darkMuted mb-3">
                Profiles & Links
              </p>
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-ink-lightMuted dark:text-ink-darkMuted">
                    Instagram
                  </span>
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark"
                  >
                    <span>@{siteConfig.contact.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-ink-lightMuted dark:text-ink-darkMuted">
                    GitHub
                  </span>
                  {siteConfig.contact.githubUrl ? (
                    <a
                      href={siteConfig.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark"
                    >
                      <span>View Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-ink-lightMuted dark:text-ink-darkMuted border border-dashed border-zinc-300 dark:border-zinc-700 rounded-full px-2.5 py-0.5">
                      Placeholder · Add URL
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-ink-lightMuted dark:text-ink-darkMuted">
                    LinkedIn
                  </span>
                  {siteConfig.contact.linkedinUrl ? (
                    <a
                      href={siteConfig.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark"
                    >
                      <span>View Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-ink-lightMuted dark:text-ink-darkMuted border border-dashed border-zinc-300 dark:border-zinc-700 rounded-full px-2.5 py-0.5">
                      Placeholder · Add URL
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Narrative & Highlights Grid */}
          <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-base sm:text-[1.0625rem] leading-relaxed text-ink-lightMuted dark:text-ink-darkMuted">
              {siteConfig.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {siteConfig.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl glass-panel p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-lightMuted dark:text-ink-darkMuted">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-ink-light dark:text-ink-dark">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-accent/25 dark:border-accent-dark/25 bg-accent-soft dark:bg-accent-darkSoft p-5">
              <p className="text-sm font-medium text-ink-light dark:text-ink-dark">
                Availability & Career Direction
              </p>
              <p className="mt-1 text-sm text-ink-lightMuted dark:text-ink-darkMuted leading-relaxed">
                {siteConfig.availability.detail}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
