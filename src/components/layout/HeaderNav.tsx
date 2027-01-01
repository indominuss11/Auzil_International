"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

export interface NavProduct { href: string; label: string }

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/#clients", label: "Who we supply" },
];

const linkClass = "text-sm text-ink-400 transition-colors hover:text-ink-900";

/** Primary navigation: a hover/focus dropdown on desktop, a hamburger panel below md. `products` are the subpages under "What we make". */
export function HeaderNav({ products }: { products: NavProduct[] }) {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const close = () => { setOpen(false); setSub(false); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
        <Link href="/#experience" className={linkClass}>Experience</Link>
        <div className="group relative">
          <Link href="/#products" className={`${linkClass} inline-flex items-center gap-1`}>
            What we make <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
          </Link>
          <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-4 opacity-0 transition-[opacity,visibility] duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
            <ul className="w-64 rounded-2xl border border-ink-900/10 bg-white p-2 shadow-sm">
              {products.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="block rounded-xl px-4 py-2.5 text-sm text-ink-900 transition-colors hover:bg-stone-100 hover:text-sage-700">{p.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Link href="/#clients" className={linkClass}>Who we supply</Link>
      </nav>

      <button
        type="button"
        className="order-last -mr-2 inline-flex size-10 items-center justify-center rounded-full text-ink-900 transition-colors hover:bg-stone-100 md:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => (open ? close() : setOpen(true))}
      >
        {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
      </button>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="fixed inset-x-0 top-16 z-30 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-ink-900/10 bg-ivory px-5 pb-8 pt-2 md:hidden">
          <ul className="divide-y divide-ink-900/10 text-lg text-ink-900">
            <li><Link href="/#experience" onClick={close} className="block py-4">Experience</Link></li>
            <li>
              <button type="button" className="flex w-full items-center justify-between py-4 text-left" aria-expanded={sub} onClick={() => setSub(!sub)}>
                What we make <ChevronDown className={`size-5 transition-transform ${sub ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {sub && (
                <ul className="mb-3 ml-2 space-y-1 border-l border-sage/40 pl-4 text-base">
                  <li><Link href="/#products" onClick={close} className="block py-2 text-ink-400">All products</Link></li>
                  {products.map((p) => (
                    <li key={p.href}><Link href={p.href} onClick={close} className="block py-2">{p.label}</Link></li>
                  ))}
                </ul>
              )}
            </li>
            <li><Link href="/#clients" onClick={close} className="block py-4">Who we supply</Link></li>
          </ul>
        </nav>
      )}
    </>
  );
}
