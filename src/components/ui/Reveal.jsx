"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Reusable scroll-triggered reveal wrapper that keeps motion subtle
 * and immediately renders static content for reduced-motion preferences.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 18,
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
