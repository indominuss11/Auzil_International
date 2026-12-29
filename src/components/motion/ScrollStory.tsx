"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react";

/*
 * Pinned scroll story. A pre-rendered 3D sequence (144 frames: pump bottle, jar, tube, pet-care
 * bottle, rotating and morphing) is stepped through as the page scrolls, Apple style. The frames are
 * generic packaging, not Auzil products, and show no factory.
 */
const FRAMES = 144;
const frameSrc = (i: number) => `/sequence/f${String(i).padStart(3, "0")}.webp`;

const lines = [
  "Personal care and pet care, made in Delhi",
  "Led by over 30 years of industry experience",
  "Private label, contract and custom manufacturing",
  "From formulation to dispatch",
];
const n = lines.length;

function Line({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const a = index / n;
  const b = (index + 1) / n;
  const last = index === n - 1;
  const first = index === 0;
  const xs = last ? [a, a + 0.05] : first ? [b - 0.05, b] : [a, a + 0.05, b - 0.05, b];
  const opacity = useTransform(progress, xs, last ? [0, 1] : first ? [1, 0] : [0, 1, 1, 0]);
  const y = useTransform(progress, xs, last ? [32, 0] : first ? [0, -32] : [32, 0, 0, -32]);
  const cls = "absolute inset-x-0 top-0 text-balance text-3xl font-medium leading-tight tracking-tight text-ink-900 sm:text-5xl lg:text-6xl";
  return (
    <motion.div style={{ opacity, y }} className={cls}>
      {first ? <h1>{lines[0]}</h1> : <div>{lines[index]}</div>}
    </motion.div>
  );
}

function Sequence({ progress }: { progress: MotionValue<number> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const imgs = useRef<HTMLImageElement[]>([]);
  const shown = useRef(-1);

  const draw = (i: number) => {
    const c = canvas.current, img = imgs.current[i];
    if (!c || !img?.complete || !img.naturalWidth) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(c.clientWidth * dpr);
    if (c.width !== w) { c.width = w; c.height = w; }
    c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
    shown.current = i;
  };
  const at = (p: number) => Math.min(FRAMES - 1, Math.max(0, Math.round(p * (FRAMES - 1))));

  useEffect(() => {
    imgs.current = Array.from({ length: FRAMES }, (_, i) => {
      const im = new Image();
      im.decoding = "async";
      im.src = frameSrc(i);
      im.onload = () => { if (i === at(progress.get())) draw(i); };
      return im;
    });
    const onResize = () => draw(at(progress.get()));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(progress, "change", (p) => {
    const i = at(p);
    if (i !== shown.current) draw(i);
  });

  return <canvas ref={canvas} className="aspect-square w-full [mask-image:radial-gradient(closest-side,#000_78%,transparent)]" role="img" aria-label="Pump bottle, jar, tube and pet-care bottle, rendered in 3D" />;
}

function Pinned() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const cue = useTransform(scrollYProgress, [0, 0.04], [1, 0]);

  return (
    <section ref={ref} className="relative h-[480vh]" aria-label="Introduction">
      <div className="sticky top-0 grid h-dvh grid-rows-[minmax(0,1fr)_auto] items-center overflow-hidden px-5 pb-10 pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:grid-rows-1 lg:gap-6 lg:px-12 lg:pb-0">
        <div className="relative mx-auto h-full max-h-[72dvh] w-full max-w-[min(100%,calc(100dvh-8rem))] lg:order-2 lg:max-h-none">
          <div className="flex h-full items-center"><Sequence progress={scrollYProgress} /></div>
        </div>
        <div className="relative h-36 w-full max-w-xl lg:order-1 lg:h-72">
          {lines.map((l, i) => (
            <Line key={l} progress={scrollYProgress} index={i} />
          ))}
        </div>
        <motion.p style={{ opacity: cue }} className="absolute inset-x-0 bottom-4 text-center text-sm text-ink-400">
          Scroll
        </motion.p>
      </div>
    </section>
  );
}

// Reduced motion: one still frame and the copy as a plain list.
function Static() {
  return (
    <section aria-label="Introduction" className="px-5 pb-16 pt-28 sm:px-8">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-balance text-4xl font-medium leading-tight tracking-tight text-ink-900 sm:text-6xl">{lines[0]}</h1>
          <ul className="mt-6 space-y-2 text-lg text-ink-400">
            {lines.slice(1).map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={frameSrc(0)} alt="Pump bottle rendered in 3D" width={900} height={900} className="w-full" />
      </div>
    </section>
  );
}

export function ScrollStory() {
  return useReducedMotion() ? <Static /> : <Pinned />;
}
