import Link from "next/link";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { productCategories } from "@/data/products";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { ProductShowcase } from "./ProductShowcase";

export function Products() {
  return (
    <section id="products" className="scroll-mt-16 bg-stone-100 py-24 sm:py-32">
      <Container>
        <Reveal>
          <Heading level={2} type="display-3">What we make</Heading>
        </Reveal>
        <ProductShowcase rows={productCategories.map(({ slug, name }) => ({ slug, name }))}>
          <Reveal className="mt-10">
            <Text color="secondary" display="block" className="max-w-3xl">
              Personal care, hygiene and home care ranges can be made under your own brand, or to your own formulation.{" "}
              <Link href="/private-label-manufacturing" className="text-sage-700 underline underline-offset-4">Private label manufacturing</Link>
            </Text>
          </Reveal>
        </ProductShowcase>
      </Container>
    </section>
  );
}
