import Link from "next/link";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { productCategories } from "@/data/products";
import { services } from "@/data/services";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";

export function Products() {
  return (
    <section id="products" className="scroll-mt-16 bg-stone-100 py-24 sm:py-32">
      <Container>
        <Reveal>
          <Heading level={2} type="display-3">What we make</Heading>
        </Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-12">
        <div>
        <ul className="divide-y divide-ink-900/10 border-y border-ink-900/10">
          {productCategories.map((c, i) => (
            <li key={c.slug}>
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
        <Reveal className="mt-10">
          <Text color="secondary" display="block" className="max-w-3xl">
            Available as {services.slice(0, 6).map((s) => s.title.toLowerCase()).join(", ")}.{" "}
            <Link href="/private-label-manufacturing" className="text-sage-700 underline underline-offset-4">Private label manufacturing</Link>
          </Text>
        </Reveal>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <iframe
            src="/hairline/range.html?embed=1&theme=light"
            title="Line drawing of a pump bottle, jar, tube and pet-care bottle. Hover one to lift it."
            loading="lazy"
            className="aspect-[5/4] w-full max-w-md border-0 lg:max-w-none"
          />
        </aside>
        </div>
      </Container>
    </section>
  );
}
