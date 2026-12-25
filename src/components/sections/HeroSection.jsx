"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { publishedProjects } from "@/lib/content";

// Load 3D canvas strictly on the client so SSR remains ultra-fast
const HeroCanvas = dynamic(() => import("@/components/hero/HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-24 w-24 rounded-full border border-zinc-300/60 dark:border-zinc-700/60 animate-pulse" />
    </div>
  ),
});

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 bg-hairline-grid"
    >
      {/* Subtle radial glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-accent/10 dark:bg-accent-dark/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <motion.div {...fadeProps(0)} className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/85 dark:bg-zinc-900/85 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent dark:bg-accent-dark opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent dark:bg-accent-dark" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-lightMuted dark:text-ink-darkMuted">
                {siteConfig.availability.badge}
              </span>
            </motion.div>

            <motion.p
              {...fadeProps(0.06)}
              className="mt-7 font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-accent dark:text-accent-dark"
            >
              {siteConfig.brandName} · {siteConfig.role}
            </motion.p>

            <h1
              className="mt-3 text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.035em] leading-[1.06] text-ink-light dark:text-ink-dark"
            >
              {siteConfig.tagline}
            </h1>

            <motion.p
              {...fadeProps(0.18)}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink-lightMuted dark:text-ink-darkMuted"
            >
              {siteConfig.education.summary}
            </motion.p>

            {/* Primary Call to Actions */}
            <motion.div
              {...fadeProps(0.24)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              {publishedProjects.length > 0 ? (
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-light dark:bg-ink-dark px-6 py-3 text-sm font-medium text-white dark:text-ink-light hover:opacity-90 transition-opacity"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              <a
                href="#contact"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${
                  publishedProjects.length > 0
                    ? "border border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/80 text-ink-light dark:text-ink-dark hover:border-accent dark:hover:border-accent-dark"
                    : "bg-ink-light dark:bg-ink-dark text-white dark:text-ink-light hover:opacity-90"
                }`}
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-ink-lightMuted dark:text-ink-darkMuted hover:text-accent dark:hover:text-accent-dark transition-colors"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Explore Services</span>
              </a>
            </motion.div>

            {/* Quick Fact Strip */}
            <motion.div
              {...fadeProps(0.3)}
              className="mt-12 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80 grid grid-cols-2 sm:grid-cols-3 gap-6"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-lightMuted dark:text-ink-darkMuted">
                  Degree
                </p>
                <p className="mt-1 text-sm font-medium text-ink-light dark:text-ink-dark">
                  B.E. Computer Science
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-lightMuted dark:text-ink-darkMuted">
                  Institution
                </p>
                <p className="mt-1 text-sm font-medium text-ink-light dark:text-ink-dark">
                  Basaveshwar Eng. College
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-lightMuted dark:text-ink-darkMuted">
                  Graduation
                </p>
                <p className="mt-1 text-sm font-medium text-ink-light dark:text-ink-dark">
                  Expected {siteConfig.education.expectedGraduation}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive 3D Visual Card */}
          <motion.div
            {...fadeProps(0.2)}
            className="lg:col-span-5"
          >
            <div className="relative h-[320px] sm:h-[380px] lg:h-[430px] rounded-3xl glass-panel shadow-subtle dark:shadow-subtle-dark overflow-hidden">
              {/* Top subtle frame bar */}
              <div className="absolute top-4 inset-x-5 z-10 flex items-center justify-between pointer-events-none">
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-lightMuted dark:text-ink-darkMuted">
                  Interactive Canvas
                </span>
                <span className="font-mono text-[11px] text-accent dark:text-accent-dark">
                  {siteConfig.domain}
                </span>
              </div>

              <HeroCanvas />

              {/* Bottom caption */}
              <div className="absolute bottom-4 inset-x-5 z-10 flex items-center justify-between text-[11px] font-mono text-ink-lightMuted dark:text-ink-darkMuted pointer-events-none">
                <span>Move pointer to orbit</span>
                <span>Full-Stack · UI/UX</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
