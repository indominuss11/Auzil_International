import Link from "next/link";
import { company } from "@/data/company";
import { Container } from "@/components/ui";

export function Footer() {
  return (
    <footer className="border-t border-ink-900/10 py-8">
      <Container className="flex flex-wrap items-center justify-between gap-4 text-sm text-ink-400">
        <p>
          &copy; {new Date().getFullYear()} {company.legalName}. {company.city}, {company.country}.
        </p>
        <nav aria-label="Legal" className="flex gap-6">
          <Link href="/privacy-policy" className="hover:text-ink-900">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-ink-900">Terms</Link>
        </nav>
      </Container>
    </footer>
  );
}
