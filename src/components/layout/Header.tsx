import Link from "next/link";
import Image from "next/image";
import { Button } from "@astryxdesign/core/Button";
import { productCategories } from "@/data/products";
import { HeaderNav } from "./HeaderNav";

const asLink = (c: (typeof productCategories)[number]) => ({ href: `/products/${c.slug}`, label: c.name });

// Hygiene & Home Care sits last in the dropdown, after the other categories and private label.
export const navProducts = [
  ...productCategories.filter((c) => c.slug !== "hygiene-home-care").map(asLink),
  { href: "/private-label-manufacturing", label: "Private label manufacturing" },
  ...productCategories.filter((c) => c.slug === "hygiene-home-care").map(asLink),
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-ink-900/10 bg-ivory/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-5 sm:px-8">
        <Link href="/" aria-label="Auzil International, home">
          <Image src="/images/brand/auzil-wordmark-trimmed.png" alt="" width={926} height={434} priority className="h-9 w-auto" />
        </Link>
        <HeaderNav products={navProducts} />
        <div className="ml-auto md:ml-0">
          <Button variant="primary" href="/#contact" label="Contact" />
        </div>
      </div>
    </header>
  );
}
