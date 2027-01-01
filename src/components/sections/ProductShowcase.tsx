"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

type Row = { slug: string; name: string };

/** The category list, and beside it the Hairline figures: the range at rest, a still life for the hovered row. */
export function ProductShowcase({ rows, children }: { rows: Row[]; children?: ReactNode }) {
  const art = useRef<HTMLIFrameElement>(null);
  const loaded = useRef(false);
  const last = useRef("");
  const [active, setActive] = useState("");

  const send = () => {
    if (loaded.current && last.current) art.current?.contentWindow?.postMessage({ scene: last.current }, window.location.origin);
  };
  // the frame may have finished loading before React attached onLoad
  useEffect(() => {
    if (art.current?.contentDocument?.readyState === "complete") loaded.current = true;
  }, []);

  const show = (slug: string) => {
    setActive(slug);
    if (slug) { last.current = slug; send(); }
  };

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-12">
      <div>
      <ul className="divide-y divide-ink-900/10 border-y border-ink-900/10">
        {rows.map((c, i) => (
          <li
            key={c.slug}
            onPointerEnter={() => show(c.slug)}
            onPointerLeave={() => show("")}
            onFocus={() => show(c.slug)}
            onBlur={() => show("")}
          >
            <Reveal delay={i * 0.05}>
              <div className="group relative py-8 transition-[padding,background-color] duration-300 hover:bg-white/60 sm:hover:pl-4">
                <h3 className="text-2xl font-medium tracking-tight text-ink-900 transition-colors group-hover:text-sage-700 sm:text-3xl">
                  <Link href={`/products/${c.slug}`} className="after:absolute after:inset-0">{c.name}</Link>
                </h3>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      {children}
      </div>
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative aspect-[5/4] w-full max-w-md lg:max-w-none">
          <iframe
            src="/hairline/range.html?embed=1&theme=light"
            title="Line drawing of a pump bottle, jar, tube and pet-care bottle. Hover one to lift it."
            loading="lazy"
            className="absolute inset-0 size-full border-0"
          />
          <iframe
            ref={art}
            src="/hairline/products.html?embed=1&theme=light"
            title="Line drawing of the production line for the category you are pointing at"
            aria-hidden="true"
            tabIndex={-1}
            loading="lazy"
            onLoad={() => { loaded.current = true; send(); }}
            className={`pointer-events-none absolute inset-0 size-full border-0 transition-opacity duration-300 motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
          />
        </div>
      </aside>
    </div>
  );
}
