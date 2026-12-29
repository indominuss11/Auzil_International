"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react";

/*
 * Pinned scroll story. Four stages, each pairs one line of copy with the outline
 * of a product shape that draws itself in, holds, then un-draws as the next begins.
 * Shapes are generic packaging outlines, not real products.
 */
const stages = [
  {
    text: "Personal care and pet care, made in Delhi",
    label: "Pump bottle",
    paths: [
      "M54 118h92a14 14 0 0 1 14 14v112a14 14 0 0 1-14 14H54a14 14 0 0 1-14-14V132a14 14 0 0 1 14-14z",
      "M84 118v-16h32v16",
      "M100 102V66M82 66h46a6 6 0 0 0 0-12H82",
      "M62 164h76v52H62z",
    ],
  },
  {
    text: "Led by over 30 years of industry experience",
    label: "Cream jar",
    paths: [
      "M48 128h104a10 10 0 0 1 10 10v82a22 22 0 0 1-22 22H60a22 22 0 0 1-22-22v-82a10 10 0 0 1 10-10z",
      "M44 100h112a6 6 0 0 1 6 6v22H38v-22a6 6 0 0 1 6-6z",
      "M62 176h76",
    ],
  },
  {
    text: "Private label, contract and custom manufacturing",
    label: "Tube",
    paths: [
      "M56 52h88l-14 168H70z",
      "M56 60h88M60 68h80",
      "M72 220h56v40H72z",
    ],
  },
  {
    text: "From formulation to dispatch",
    label: "Pet care bottle",
    paths: [
      "M50 116h100a14 14 0 0 1 14 14v114a14 14 0 0 1-14 14H50a14 14 0 0 1-14-14V130a14 14 0 0 1 14-14z",
      "M72 116v-18h56v18",
      "M66 98V70h68v28z",
      "M100 214c-14 0-24 9-24 18 0 7 7 9 13 7 7-2 15-2 22 0 6 2 13 0 13-7 0-9-10-18-24-18z",
      "M72 196a5 8 0 1 0 .01 0M90 186a5 8 0 1 0 .01 0M110 186a5 8 0 1 0 .01 0M128 196a5 8 0 1 0 .01 0",
    ],
  },
];

const n = stages.length;

function Outline({ index, draw }: { index: number; draw?: MotionValue<number> }) {
  // A round linecap paints a dot at pathLength 0, so hide the stroke until it has length.
  const visible = useTransform(draw ?? useMotionValue(1), [0, 0.02], [0, 1]);
  return (
    <svg viewBox="0 0 200 280" fill="none" className="absolute inset-0 h-full w-full text-sage" aria-hidden="true">
      {stages[index]!.paths.map((d) => (
        <motion.path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={draw ? { pathLength: draw, opacity: visible } : undefined}
        />
      ))}
    </svg>
  );
}

function Shape({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const a = index / n;
  const b = (index + 1) / n;
  const last = index === n - 1;
  const first = index === 0;
  const draw = useTransform(
    progress,
    last ? [a, a + 0.07] : first ? [b - 0.07, b] : [a, a + 0.07, b - 0.07, b],
    last ? [0, 1] : first ? [1, 0] : [0, 1, 1, 0],
  );
  return <Outline index={index} draw={draw} />;
}

function Line({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const a = index / n;
  const b = (index + 1) / n;
  const last = index === n - 1;
  const first = index === 0;
  const xs = last ? [a, a + 0.07] : first ? [b - 0.07, b] : [a, a + 0.07, b - 0.07, b];
  const opacity = useTransform(progress, xs, last ? [0, 1] : first ? [1, 0] : [0, 1, 1, 0]);
  const y = useTransform(progress, xs, last ? [32, 0] : first ? [0, -32] : [32, 0, 0, -32]);
  const cls = "absolute inset-x-0 text-balance text-3xl font-medium leading-tight tracking-tight text-ink-900 sm:text-5xl lg:text-6xl";
  return (
    <motion.div style={{ opacity, y }} className={cls}>
      {first ? <h1>{stages[0]!.text}</h1> : <div>{stages[index]!.text}</div>}
    </motion.div>
  );
}

function Pinned() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const cue = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <section ref={ref} className="relative h-[480vh]" aria-label="Introduction">
      <div className="sticky top-0 flex h-dvh flex-col items-center justify-center gap-8 overflow-hidden px-6 pt-16 lg:flex-row lg:gap-16 lg:px-0">
        <div className="relative h-[42dvh] w-full max-w-[320px] lg:h-[62dvh] lg:max-w-[440px]">
          {stages.map((s, i) => (
            <Shape key={s.label} progress={scrollYProgress} index={i} />
          ))}
        </div>
        <div className="relative h-40 w-full max-w-xl lg:h-72">
          {stages.map((s, i) => (
            <Line key={s.text} progress={scrollYProgress} index={i} />
          ))}
        </div>
        <motion.p style={{ opacity: cue }} className="absolute inset-x-0 bottom-6 text-center text-sm text-ink-400">
          Scroll
        </motion.p>
      </div>
    </section>
  );
}

// Reduced motion: every outline fully drawn, copy as a plain list.
function Static() {
  return (
    <section aria-label="Introduction" className="px-5 pb-16 pt-28 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-balance text-4xl font-medium leading-tight tracking-tight text-ink-900 sm:text-6xl">
          {stages[0]!.text}
        </h1>
        <ul className="mt-6 space-y-2 text-lg text-ink-400">
          {stages.slice(1).map((s) => (
            <li key={s.text}>{s.text}</li>
          ))}
        </ul>
        <div className="mt-10 grid grid-cols-4 gap-4">
          {stages.map((s, i) => (
            <div key={s.label} className="relative aspect-[5/7]">
              <Outline index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ScrollStory() {
  return useReducedMotion() ? <Static /> : <Pinned />;
}
