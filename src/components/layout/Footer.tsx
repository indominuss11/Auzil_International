import Link from "next/link";
import { company } from "@/data/company";
import { Container } from "@/components/ui";
import { navProducts } from "./Header";

const col = "text-sm text-ink-400";
const link = "transition-colors hover:text-sage-700";

export function Footer() {
  return (
    <footer className="border-t border-ink-900/10 bg-stone-100 pt-14">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)]">
          <div>
            <p className="text-lg font-medium text-ink-900">{company.legalName}</p>
            <p className={`${col} mt-3 max-w-[36ch]`}>FMCG manufacturing plants, in-house brands and supply. {company.city}, {company.country}.</p>
            <address className={`${col} mt-5 not-italic`}>
              {company.contact.address.line1}, {company.contact.address.city} {company.contact.address.postalCode}
            </address>
            <ul className={`${col} mt-3 space-y-1`}>
              <li><a className={link} href={`mailto:${company.contact.email}`}>{company.contact.email}</a></li>
              <li><a className={link} href={`tel:${company.contact.phone.replace(/\s/g, "")}`}>{company.contact.phone}</a></li>
            </ul>
          </div>
          <nav aria-label="What we make">
            <p className="font-medium text-ink-900">What we make</p>
            <ul className={`${col} mt-4 space-y-2.5`}>
              {navProducts.map((p) => (
                <li key={p.href}><Link className={link} href={p.href}>{p.label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <p className="font-medium text-ink-900">Company</p>
            <ul className={`${col} mt-4 space-y-2.5`}>
              <li><Link className={link} href="/#experience">Experience</Link></li>
              <li><Link className={link} href="/#clients">Who we supply</Link></li>
              <li><Link className={link} href="/#contact">Contact</Link></li>
            </ul>
          </nav>
        </div>
        <div className={`${col} mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ink-900/10 py-6`}>
          <p>&copy; {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-6">
            <Link className={link} href="/privacy-policy">Privacy Policy</Link>
            <Link className={link} href="/terms">Terms</Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
