"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react";

const opener = "Manufacturer, brand owner and supplier in Delhi";
const lines = [
  "Led by over 30 years of industry experience",
  "Personal care, home care and pet products from our own plants",
  "Made for our brands, or made for yours",
];
// Silent macro loop: soap stamped and cut, shampoo mixed, dye added, moulds filled, then the products.
const video = { src: "/video/hero.mp4", poster: "/video/hero-poster.jpg" };
const posterAlt = "A brass die pressing a pattern into a sage green soap bar";

// Plays only while the opening is on screen, so it costs nothing further down the page.
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => (e?.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}

// Each line owns a slice of the scroll: it rises in, holds, then lifts away (the last one stays).
function Line({ progress, index, text }: { progress: MotionValue<number>; index: number; text: string }) {
  const s = 0.4 + index * 0.2;
  const last = index === lines.length - 1;
  const opacity = useTransform(progress, last ? [s, s + 0.06] : [s, s + 0.06, s + 0.14, s + 0.2], last ? [0, 1] : [0, 1, 1, 0]);
  const y = useTransform(progress, last ? [s, s + 0.06] : [s, s + 0.06, s + 0.14, s + 0.2], last ? [48, 0] : [48, 0, 0, -48]);
  return (
    <motion.p
      style={{ opacity, y }}
      className="absolute inset-x-0 top-1/2 mx-auto max-w-4xl -translate-y-1/2 px-6 text-center text-4xl font-medium leading-tight tracking-tight text-white sm:text-6xl"
    >
      {text}
    </motion.p>
  );
}

function Pinned() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // The film opens from a framed card to the full screen.
  const clip = useTransform(
    p,
    [0.04, 0.34],
    ["inset(46% 20% 8% 20% round 28px)", "inset(0% 0% 0% 0% round 0px)"],
  );
  const scale = useTransform(p, [0.04, 0.34], [1.15, 1]);
  const shade = useTransform(p, [0.28, 0.42], [0, 0.62]);
  const openerOpacity = useTransform(p, [0.02, 0.12], [1, 0]);
  const openerY = useTransform(p, [0.02, 0.12], [0, -40]);
  const cue = useTransform(p, [0, 0.06], [1, 0]);

  return (
    <section ref={ref} className="relative h-[460vh]" aria-label="Introduction">
      <div className="sticky top-0 h-dvh overflow-hidden bg-ivory">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0 will-change-[clip-path]">
          <motion.div style={{ scale }} className="absolute inset-0">
            <HeroVideo />
          </motion.div>
          <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-ink-900" />
        </motion.div>

        <motion.div
          style={{ opacity: openerOpacity, y: openerY }}
          className="absolute inset-x-0 top-[18%] mx-auto max-w-4xl px-6 text-center"
        >
          <h1 className="text-balance text-4xl font-medium leading-[1.05] tracking-tight text-ink-900 sm:text-6xl">
            {opener}
          </h1>
        </motion.div>

        {lines.map((text, i) => (
          <Line key={text} progress={p} index={i} text={text} />
        ))}

        <motion.p style={{ opacity: cue }} className="absolute inset-x-0 bottom-6 text-center text-sm text-ink-900/70">
          Scroll
        </motion.p>
      </div>
    </section>
  );
}

// Reduced motion: the same words and a still from the film, laid out as a normal page section.
function Static() {
  return (
    <section aria-label="Introduction" className="px-5 pb-16 pt-12 sm:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-balance text-4xl font-medium leading-[1.05] tracking-tight text-ink-900 sm:text-6xl">{opener}</h1>
        <ul className="mt-6 space-y-2 text-lg text-ink-400">
          {lines.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
      <Image src={video.poster} alt={posterAlt} width={1280} height={720} priority className="mx-auto mt-10 max-w-5xl rounded-3xl" />
    </section>
  );
}

export function ScrollStory() {
  return useReducedMotion() ? <Static /> : <Pinned />;
}
