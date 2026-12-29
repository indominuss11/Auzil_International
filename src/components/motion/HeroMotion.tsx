"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Page-load sequence for the hero copy: each child enters in turn. */
export function HeroCopy({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : "hidden"}
      animate="visible"
      transition={{ staggerChildren: 0.1, delayChildren: 0.05 }}
    >
      {children}
    </motion.div>
  );
}

export function HeroLine({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Image wrapper: scales in on load, then drifts slower than the page while the hero scrolls away. */
export function HeroImage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={reduce ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease, delay: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
