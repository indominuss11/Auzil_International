"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

type Step = { title: string; description: string };

/**
 * Vertical process timeline. The line fills as the reader scrolls, so
 * progress through the eight stages is visible.
 */
export function ProcessTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div className="relative">
      <span aria-hidden="true" className="absolute left-[15px] top-2 bottom-2 w-px bg-stone-300" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : scaleY, transformOrigin: "top" }}
        className="absolute left-[15px] top-2 bottom-2 w-px bg-sage"
      />
      <ol ref={ref} className="space-y-8">
        {steps.map((step, index) => (
          <li key={step.title} className="relative pl-12">
            <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-stone-300 bg-ivory font-display text-sm font-semibold text-ink-900">
              {index + 1}
            </span>
            <h3 className="font-display text-lg font-semibold text-ink-900">{step.title}</h3>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-ink-400">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
