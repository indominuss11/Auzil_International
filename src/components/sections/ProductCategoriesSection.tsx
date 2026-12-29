import Link from "next/link";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { productCategories } from "@/data/products";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Container, SectionHeading } from "@/components/ui";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

// Four categories on a 3-column grid: wide + narrow, narrow + wide.
const spans = ["lg:col-span-2", "", "", "lg:col-span-2"];

export function ProductCategoriesSection() {
  return (
    <Container className="py-20 sm:py-28">
      <SectionHeading
        title="What we manufacture"
        description="Four categories, each with its own formulation and production capability."
      />
      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {productCategories.map((category, i) => (
          <RevealItem key={category.slug} className={spans[i] ?? ""}>
            <Link
              href={`/products/${category.slug}`}
              className="group block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
            >
              <Card padding={0} className="h-full overflow-hidden transition-colors group-hover:border-sage/50">
                <PlaceholderImage
                  src={category.image.src}
                  alt={category.image.alt}
                  width={900}
                  height={500}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-52 w-full object-cover"
                />
                <VStack gap={2} align="start" className="p-6">
                  <Heading level={3}>{category.name}</Heading>
                  <Text color="secondary" display="block">
                    {category.shortDescription}
                  </Text>
                  <Text color="accent" weight="medium">
                    View category
                  </Text>
                </VStack>
              </Card>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </Container>
  );
}
