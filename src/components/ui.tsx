import Link from "next/link";
import type { ReactNode } from "react";

/*
 * Shape rule used site-wide: buttons are full pills, cards and images are
 * rounded-2xl, form inputs are rounded-xl. One accent colour (sage).
 */

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage";
const press = "transition-all duration-200 active:scale-[0.98]";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
  );
}

export function SectionHeading({
  title,
  description,
  align = "left",
}: {
  /** Kept so existing call sites compile. Eyebrows are no longer rendered. */
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-400">{description}</p>
      )}
    </div>
  );
}

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full bg-sage px-6 py-3 text-sm font-medium text-white hover:bg-sage-700 ${press} ${focus}`}
    >
      {children}
    </Link>
  );
}

export function SecondaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border border-ink-900/25 px-6 py-3 text-sm font-medium text-ink-900 hover:bg-ink-900 hover:text-ivory ${press} ${focus}`}
    >
      {children}
    </Link>
  );
}

export function QuoteCTASection({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <section className="bg-sage-700 py-16 text-white sm:py-24">
      <Container className="max-w-4xl">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
        {description && (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">{description}</p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/request-a-quote"
            className={`inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white px-6 py-3 text-sm font-medium text-sage-700 hover:bg-ivory ${press} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
          >
            Request a Quote
          </Link>
          <Link
            href="/contact"
            className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/60 px-6 py-3 text-sm font-medium text-white hover:bg-white hover:text-sage-700 ${press} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
          >
            Contact Us
          </Link>
        </div>
      </Container>
    </section>
  );
}
