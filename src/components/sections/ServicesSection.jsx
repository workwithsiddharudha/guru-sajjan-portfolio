"use client";

import {
  ArrowRight,
  Building2,
  Check,
  Code2,
  LayoutTemplate,
  PenTool,
  ShoppingBag,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { servicesList } from "@/data/services";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap = {
  Building2,
  UserCheck,
  LayoutTemplate,
  ShoppingBag,
  PenTool,
  Sparkles,
  Code2,
};

export default function ServicesSection() {
  const handleEnquire = (serviceTitle) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:select-service", { detail: serviceTitle })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-zinc-800/70 bg-surface-lightSubtle/50 dark:bg-surface-darkCard/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Freelance & Services"
          title="Web solutions designed for clarity and speed."
          description="Available for part-time freelance projects alongside college, covering both frontend interfaces and backend architecture."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {servicesList.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Code2;
            return (
              <Reveal key={service.id} delay={index * 0.04}>
                <div className="h-full flex flex-col justify-between rounded-3xl glass-panel p-6 shadow-subtle dark:shadow-subtle-dark hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
                  <div>
                    <div className="h-10 w-10 rounded-2xl bg-accent-soft dark:bg-accent-darkSoft text-accent dark:text-accent-dark flex items-center justify-center">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-lightMuted dark:text-ink-darkMuted">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-ink-lightMuted dark:text-ink-darkMuted"
                        >
                          <Check
                            className="h-3.5 w-3.5 mt-0.5 shrink-0 text-accent dark:text-accent-dark"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleEnquire(service.title)}
                    className="mt-6 pt-4 border-t border-zinc-200/70 dark:border-zinc-800/70 inline-flex items-center justify-between text-xs font-medium text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark transition-colors"
                  >
                    <span>Request this service</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            );
          })}

          {/* Freelance & Internship Enquiry Callout Card */}
          <Reveal delay={0.28} className="md:col-span-2 lg:col-span-2">
            <div className="h-full rounded-3xl border border-accent/25 dark:border-accent-dark/25 bg-gradient-to-br from-accent/10 via-transparent to-transparent dark:from-accent-dark/15 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent dark:text-accent-dark">
                  Freelance & Opportunities
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                  Looking to launch a website or collaborate on a product?
                </h3>
                <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-ink-lightMuted dark:text-ink-darkMuted">
                  Whether you need a business landing page, custom web application, internship contributor, or remote engineering teammate, I approach every project with transparent communication and clean code.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleEnquire("Freelance Project Enquiry")}
                  className="inline-flex items-center gap-2 rounded-full bg-accent dark:bg-accent-dark px-5 py-2.5 text-sm font-medium text-white dark:text-zinc-950 hover:opacity-90 transition-opacity"
                >
                  <span>Start an Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                  Flexible part-time schedule alongside B.E. CSE coursework
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
