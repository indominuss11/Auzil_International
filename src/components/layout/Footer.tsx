import Link from "next/link";
import { productCategories } from "@/data/products";
import { company } from "@/data/company";
import { Container } from "@/components/ui";

export function Footer() {
  return (
    <footer className="border-t border-ink-900/10 py-8">
      <Container className="flex flex-wrap items-center justify-between gap-4 text-sm text-ink-400">
        <p>
          &copy; {new Date().getFullYear()} {company.legalName}. {company.city}, {company.country}.
        </p>
        <nav aria-label="Products" className="flex flex-wrap gap-x-6 gap-y-2">
          {productCategories.map((c) => (
            <Link key={c.slug} href={`/products/${c.slug}`} className="hover:text-ink-900">{c.name}</Link>
          ))}
          <Link href="/private-label-manufacturing" className="hover:text-ink-900">Private label</Link>
        </nav>
        <nav aria-label="Legal" className="flex gap-6">
          <Link href="/privacy-policy" className="hover:text-ink-900">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-ink-900">Terms</Link>
        </nav>
      </Container>
    </footer>
  );
}
