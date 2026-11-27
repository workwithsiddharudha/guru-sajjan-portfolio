"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesList } from "@/data/services";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const ENQUIRY_OPTIONS = [
  ...servicesList.map((s) => s.title),
  "Freelance Project Enquiry",
  "Internship / Placement Opportunity",
  "General Hello / Collaboration",
];

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(ENQUIRY_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "idle", text: "", fallbackMailto: "" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Listen for "Request this service" clicks from the Services section
  useEffect(() => {
    const onSelectService = (event) => {
      if (typeof event.detail === "string" && event.detail.trim()) {
        setService(event.detail);
      }
    };
    window.addEventListener("portfolio:select-service", onSelectService);
    return () =>
      window.removeEventListener("portfolio:select-service", onSelectService);
  }, []);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[gurusajjan.in] ${service} — from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${service}\n\n${message}`
    );
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "idle", text: "", fallbackMailto: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          service,
          message,
          companyWebsite: honeypot,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: "error",
          text: data.error || "Please check your details and try again.",
          fallbackMailto: buildMailtoHref(),
        });
      } else if (data.mode === "mailto-fallback") {
        setStatus({
          type: "fallback",
          text:
            data.message ||
            "Your message is validated and ready! Click below to send directly via your email app (or configure a form key later).",
          fallbackMailto: buildMailtoHref(),
        });
      } else {
        setStatus({
          type: "success",
          text:
            data.message ||
            "Thank you! Your message has been sent successfully.",
          fallbackMailto: "",
        });
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending. You can use the direct email button below.",
        fallbackMailto: buildMailtoHref(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappEnabled =
    siteConfig.whatsapp.enabled && Boolean(siteConfig.whatsapp.phoneE164?.trim());
  const whatsappUrl = whatsappEnabled
    ? `https://wa.me/${siteConfig.whatsapp.phoneE164.replace(/\D/g, "")}?text=${encodeURIComponent(
        siteConfig.whatsapp.defaultMessage
      )}`
    : "";

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-zinc-800/70"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let’s build something clear and dependable."
          description="Reach out for freelance web development, internships, placements, remote collaborations, or a quick introduction."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Direct Contact Channels */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl glass-panel p-6 shadow-subtle dark:shadow-subtle-dark">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-lightMuted dark:text-ink-darkMuted">
                Direct Email
              </p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent dark:text-accent-dark" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 rounded-full border border-zinc-200 dark:border-zinc-700 p-2 text-ink-lightMuted dark:text-ink-darkMuted hover:text-ink-light dark:hover:text-ink-dark transition-colors"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
              {copiedEmail ? (
                <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">
                  Email copied to clipboard.
                </p>
              ) : null}
            </div>

            <div className="rounded-3xl glass-panel p-6 shadow-subtle dark:shadow-subtle-dark space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-lightMuted dark:text-ink-darkMuted">
                Social & Messaging
              </p>

              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 px-4 py-3 hover:border-accent dark:hover:border-accent-dark transition-colors"
              >
                <div>
                  <p className="text-sm font-medium text-ink-light dark:text-ink-dark">
                    Instagram
                  </p>
                  <p className="text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                    @{siteConfig.contact.instagramHandle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-lightMuted dark:text-ink-darkMuted" aria-hidden="true" />
              </a>

              {whatsappEnabled ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 px-4 py-3 hover:border-emerald-500 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-ink-light dark:text-ink-dark">
                        WhatsApp Business Chat
                      </p>
                      <p className="text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                        Quick project discussion
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-lightMuted dark:text-ink-darkMuted" aria-hidden="true" />
                </a>
              ) : (
                <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 px-4 py-3 text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                  WhatsApp chat is currently disabled for privacy. Configure{" "}
                  <code className="font-mono">whatsapp.enabled</code> in{" "}
                  <code className="font-mono">src/config/site.js</code> if you decide to add a business number later.
                </div>
              )}
            </div>
          </Reveal>

          {/* Accessible Contact & Freelance Enquiry Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl glass-panel p-6 sm:p-8 shadow-subtle dark:shadow-subtle-dark space-y-5"
              noValidate
            >
              {/* Invisible Honeypot field to block basic spam bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="companyWebsite">Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-ink-lightMuted dark:text-ink-darkMuted mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 px-4 py-2.5 text-sm text-ink-light dark:text-ink-dark placeholder:text-zinc-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-ink-lightMuted dark:text-ink-darkMuted mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 px-4 py-2.5 text-sm text-ink-light dark:text-ink-dark placeholder:text-zinc-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-medium uppercase tracking-wider text-ink-lightMuted dark:text-ink-darkMuted mb-2"
                >
                  Topic / Service
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 px-4 py-2.5 text-sm text-ink-light dark:text-ink-dark"
                >
                  {ENQUIRY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-ink-lightMuted dark:text-ink-darkMuted mb-2"
                >
                  Project Details or Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals, timeline, or opportunity details..."
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 px-4 py-3 text-sm text-ink-light dark:text-ink-dark placeholder:text-zinc-400"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-ink-light dark:bg-ink-dark px-6 py-3 text-sm font-medium text-white dark:text-ink-light hover:opacity-90 disabled:opacity-60 transition-opacity"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>

                <span className="text-xs text-ink-lightMuted dark:text-ink-darkMuted">
                  Replies sent from {siteConfig.contact.email}
                </span>
              </div>

              {/* Status Feedback */}
              {status.type !== "idle" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-2xl p-4 text-sm ${
                    status.type === "success"
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20"
                      : status.type === "fallback"
                        ? "bg-accent-soft dark:bg-accent-darkSoft text-ink-light dark:text-ink-dark border border-accent/25"
                        : "bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/20"
                  }`}
                >
                  <p>{status.text}</p>
                  {status.fallbackMailto ? (
                    <a
                      href={status.fallbackMailto}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent dark:bg-accent-dark px-4 py-1.5 text-xs font-medium text-white dark:text-zinc-950"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Pre-filled Email</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
