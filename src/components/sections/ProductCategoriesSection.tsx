import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { productCategories } from "@/data/products";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Container, SectionHeading } from "@/components/ui";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

// Four categories on a 3-column grid: wide + narrow, narrow + wide.
const spans = ["lg:col-span-2", "", "", "lg:col-span-2"];

export function ProductCategoriesSection() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="What we manufacture"
          description="Four categories, each with its own formulation and production capability."
        />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((category, i) => (
            <RevealItem key={category.slug} className={`${spans[i] ?? ""} ${i === 0 || i === 3 ? "sm:col-span-2 lg:col-span-2" : ""}`}>
              <Link
                href={`/products/${category.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-colors hover:border-sage/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
              >
                <div className="overflow-hidden">
                  <PlaceholderImage
                    src={category.image.src}
                    alt={category.image.alt}
                    width={900}
                    height={500}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-52 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink-900">
                    {category.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-400">
                    {category.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-sage-700">
                    View category
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
