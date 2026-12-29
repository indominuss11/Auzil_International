import Link from "next/link";
import Image from "next/image";
import { Button } from "@astryxdesign/core/Button";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#products", label: "What we make" },
  { href: "#clients", label: "Who we supply" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-ink-900/10 bg-ivory/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Auzil International, home">
          <Image src="/images/brand/auzil-wordmark-trimmed.png" alt="" width={926} height={434} priority className="h-9 w-auto" />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-ink-400 transition-colors hover:text-ink-900">
              {l.label}
            </a>
          ))}
        </nav>
        <Button variant="primary" href="#contact" label="Contact" />
      </div>
    </header>
  );
}
