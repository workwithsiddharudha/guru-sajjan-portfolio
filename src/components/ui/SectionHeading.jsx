import Reveal from "@/components/ui/Reveal";

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="max-w-2xl mb-8 md:mb-12">
      <div className="inline-flex items-center gap-2 mb-3">
        <span className="h-1.5 w-1.5 rounded-full bg-accent dark:bg-accent-dark" />
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-lightMuted dark:text-ink-darkMuted">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] leading-[1.12] text-ink-light dark:text-ink-dark">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base sm:text-lg text-ink-lightMuted dark:text-ink-darkMuted leading-relaxed">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
