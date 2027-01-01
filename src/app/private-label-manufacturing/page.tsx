import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";
import { productCategories } from "@/data/products";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/ui";
import { ServiceJsonLd, WebPageJsonLd } from "@/components/seo/JsonLd";

const path = "/private-label-manufacturing";
const title = "Private Label FMCG Manufacturer, Delhi";
const description =
  "Private label, white label and contract manufacturing of personal care, hygiene, home care and pet care products, with formula, fragrance and packaging support.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: ["/opengraph-image"] },
};

export default function PrivateLabelPage() {
  return (
    <>
      <WebPageJsonLd title={title} description={description} path={path} />
      <ServiceJsonLd name="Private label and contract manufacturing" description={description} path={path} />
      <Breadcrumbs items={[{ name: "Private label manufacturing", path }]} />
      <section className="py-16 sm:py-24">
        <Container>
          <h1 className="max-w-[22ch] text-balance text-4xl font-medium leading-[1.05] tracking-tight text-ink-900 sm:text-6xl">
            Private label and contract manufacturing in Delhi
          </h1>
          <p className="mt-6 max-w-[64ch] text-lg leading-relaxed text-ink-900">
            Our plants make FMCG products, personal care, hygiene, home care and pet care, for brands, retailers, hotels, salons and institutional buyers, under your name or to your own formulation.
          </p>
          <Link href="/#contact" className="mt-8 inline-block rounded-full bg-sage px-6 py-3 text-white transition-colors hover:bg-sage-700">
            Tell us what you need
          </Link>
          <dl className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {services.map((s) => (
              <div key={s.slug}>
                <dt><h2 className="text-2xl font-medium tracking-tight text-ink-900">{s.title}</h2></dt>
                <dd className="mt-2 leading-relaxed text-ink-400">{s.description}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <section className="bg-stone-100 py-16 sm:py-24">
        <Container>
          <h2 className="text-3xl font-medium tracking-tight text-ink-900">Product categories</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {productCategories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className="block rounded-2xl border border-ink-900/10 bg-white p-6 transition-colors hover:border-sage/50">
                  <span className="text-xl font-medium text-ink-900">{c.name}</span>
                  <span className="mt-2 block text-ink-400">{c.shortDescription}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
