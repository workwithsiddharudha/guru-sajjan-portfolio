import { Quote } from "lucide-react";
import { testimonialsList } from "@/data/testimonials";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Automatically stays hidden while `testimonialsList` is empty.
 * Renders cleanly once genuine testimonials are added to `src/data/testimonials.js`.
 */
export default function TestimonialsSection() {
  if (!testimonialsList || testimonialsList.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="py-14 sm:py-20 lg:py-24 border-t border-zinc-200/70 dark:border-zinc-800/70"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Endorsements"
          title="Kind words from collaborators."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonialsList.map((item, index) => (
            <Reveal key={item.id || index} delay={index * 0.05}>
              <blockquote className="h-full flex flex-col justify-between rounded-3xl glass-panel p-6 shadow-subtle dark:shadow-subtle-dark">
                <div>
                  <Quote
                    className="h-5 w-5 text-accent dark:text-accent-dark mb-4"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-ink-light dark:text-ink-dark">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-zinc-200/70 dark:border-zinc-800/70">
                  <p className="text-sm font-semibold text-ink-light dark:text-ink-dark">
                    {item.author}
                  </p>
                  <p className="text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                    {item.role}
                  </p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
