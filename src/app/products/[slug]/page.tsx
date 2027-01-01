import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryBySlug, productCategories } from "@/data/products";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/ui";
import { FaqJsonLd, ServiceJsonLd, WebPageJsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return productCategories.map((c) => ({ slug: c.slug }));
}

const heading = (name: string, slug: string) =>
  slug === "custom-manufacturing" ? "Custom manufacturing in Delhi" : `${name} manufacturing in Delhi`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCategoryBySlug((await params).slug);
  if (!c) return {};
  const title = `${c.name} Manufacturer in Delhi, India`;
  const description = `${c.shortDescription} Private label and contract manufacturing from Delhi.`;
  const path = `/products/${c.slug}`;
  return { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path } };
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-2xl font-medium tracking-tight text-ink-900">{title}</h2>
      <ul className="mt-4 space-y-2 text-ink-400">
        {items.map((i) => (
          <li key={i} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sage" aria-hidden="true" />{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCategoryBySlug((await params).slug);
  if (!c) notFound();
  const path = `/products/${c.slug}`;
  const h1 = heading(c.name, c.slug);
  const related = c.relatedCategories.map(getCategoryBySlug).filter((r) => r !== undefined);

  return (
    <>
      <WebPageJsonLd title={h1} description={c.heroDescription} path={path} />
      <ServiceJsonLd name={h1} description={c.heroDescription} path={path} />
      <FaqJsonLd faqs={c.faqs} />
      <Breadcrumbs items={[{ name: c.name, path }]} />
      <section className="py-16 sm:py-24">
        <Container>
          <h1 className="max-w-[20ch] text-balance text-4xl font-medium leading-[1.05] tracking-tight text-ink-900 sm:text-6xl">{h1}</h1>
          <p className="mt-6 max-w-[64ch] text-lg leading-relaxed text-ink-900">{c.heroDescription}</p>
          <Link href="/#contact" className="mt-8 inline-block rounded-full bg-sage px-6 py-3 text-white transition-colors hover:bg-sage-700">
            Tell us what you are making
          </Link>
          <div className="mt-16 grid gap-12 sm:grid-cols-2">
            <Block title="What we make" items={c.products} />
            <Block title="Customisation" items={c.customisation} />
            <Block title="Packaging" items={c.packaging} />
            <Block title="Who we work with" items={c.buyerTypes} />
          </div>
        </Container>
      </section>
      <section className="bg-stone-100 py-16 sm:py-24">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-medium tracking-tight text-ink-900">Questions buyers ask</h2>
          <dl className="mt-8 space-y-8">
            {c.faqs.map((f) => (
              <div key={f.question}>
                <dt className="text-lg font-medium text-ink-900">{f.question}</dt>
                <dd className="mt-2 leading-relaxed text-ink-400">{f.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 text-ink-400">
            Also see:{" "}
            {related.map((r, i) => (
              <span key={r.slug}>{i > 0 && ", "}<Link className="text-sage-700 underline underline-offset-4" href={`/products/${r.slug}`}>{r.name}</Link></span>
            ))}
            {related.length > 0 && ", "}
            <Link className="text-sage-700 underline underline-offset-4" href="/private-label-manufacturing">private label manufacturing</Link>.
          </p>
        </Container>
      </section>
    </>
  );
}
