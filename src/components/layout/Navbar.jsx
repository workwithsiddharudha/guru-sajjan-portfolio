"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { visibleSections } from "@/lib/content";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function Navbar() {
  const { theme, mounted, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");

  const navItems = visibleSections.filter((section) => section.showInNav);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      // The active section is the last one whose top has passed mid-screen.
      const passed = [...document.querySelectorAll("main > section[id]")].filter(
        (el) => el.getBoundingClientRect().top <= window.innerHeight / 2
      );
      setActiveId(passed.length ? passed[passed.length - 1].id : "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200/70 dark:border-zinc-800/70"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between"
      >
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="font-semibold tracking-[-0.03em] text-sm sm:text-base text-ink-light dark:text-ink-dark flex items-center gap-2 whitespace-nowrap"
        >
          <span>{siteConfig.brandName}</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "true" : undefined}
              className="px-3 py-1.5 text-sm text-ink-lightMuted dark:text-ink-darkMuted hover:text-ink-light dark:hover:text-ink-dark rounded-full transition-colors aria-[current]:bg-zinc-200/70 dark:aria-[current]:bg-zinc-800/80 aria-[current]:text-ink-light dark:aria-[current]:text-ink-dark"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Actions: Theme Switcher + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-ink-light dark:text-ink-dark hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-ink-light text-white dark:bg-ink-dark dark:text-ink-light hover:opacity-90 transition-opacity"
          >
            Hire / Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-ink-light dark:text-ink-dark"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl px-5 py-4"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-ink-light dark:text-ink-dark hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 text-center px-4 py-2.5 rounded-full text-sm font-medium bg-ink-light text-white dark:bg-ink-dark dark:text-ink-light"
            >
              Hire / Connect
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
