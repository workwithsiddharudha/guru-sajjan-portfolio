"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";

/**
 * Custom subtle pointer ring shown ONLY on desktop mouse/trackpad devices
 * (`hover: hover` and `pointer: fine`) and disabled when reduced motion is preferred.
 * Touch devices keep the completely normal system cursor/tap behavior.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (!siteConfig.features.customCursor) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    evaluate();
    finePointer.addEventListener("change", evaluate);
    reducedMotion.addEventListener("change", evaluate);

    return () => {
      finePointer.removeEventListener("change", evaluate);
      reducedMotion.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = null;

    const onMouseMove = (event) => {
      targetPos.current = { x: event.clientX, y: event.clientY };
      if (!visible) setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }

      const target = event.target;
      const interactive =
        target instanceof Element &&
        Boolean(
          target.closest(
            'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]'
          )
        );
      setHoveringInteractive(interactive);
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.18;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled, visible]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[90] transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Trailing smooth ring */}
      <div
        ref={ringRef}
        className={`-ml-4 -mt-4 h-8 w-8 rounded-full border transition-[width,height,margin,border-color,background-color] duration-200 ease-out ${
          hoveringInteractive
            ? "-ml-6 -mt-6 h-12 w-12 border-accent/70 bg-accent/10 dark:border-accent-dark/70 dark:bg-accent-dark/10"
            : "border-zinc-500/45 dark:border-zinc-400/45"
        }`}
      />
      {/* Instant pinpoint center dot */}
      <div
        ref={dotRef}
        className={`-ml-1 -mt-1 fixed left-0 top-0 h-2 w-2 rounded-full transition-transform duration-150 ${
          hoveringInteractive
            ? "scale-0 bg-accent dark:bg-accent-dark"
            : "scale-100 bg-ink-light dark:bg-ink-dark"
        }`}
      />
    </div>
  );
}
