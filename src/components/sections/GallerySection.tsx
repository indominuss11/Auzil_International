import Link from "next/link";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Container, SectionHeading } from "@/components/ui";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

const galleryImages = [
  { src: "/images/manufacturing-floor.svg", alt: "Manufacturing floor at Auzil International", span: "sm:col-span-2 sm:row-span-2", h: "h-full min-h-56" },
  { src: "/images/mixing-equipment.svg", alt: "Mixing equipment used in product formulation", span: "", h: "h-44" },
  { src: "/images/filling-line.svg", alt: "Filling line for personal care and pet care products", span: "", h: "h-44" },
  { src: "/images/packaging-line.svg", alt: "Packaging line preparing finished goods", span: "", h: "h-44" },
  { src: "/images/quality-checks.svg", alt: "Quality checks performed during production", span: "", h: "h-44" },
  { src: "/images/dispatch.svg", alt: "Finished goods prepared for dispatch", span: "sm:col-span-2", h: "h-44" },
];

export function GallerySection() {
  return (
    <section className="bg-stone-100 py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Inside the facility"
          description="The stages behind every order. Photography of the facility will replace these placeholders."
        />
        <RevealGroup className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {galleryImages.map((image) => (
            <RevealItem key={image.src} className={`overflow-hidden rounded-2xl ${image.span}`}>
              <PlaceholderImage
                src={image.src}
                alt={image.alt}
                width={1200}
                height={800}
                sizes="(min-width: 640px) 33vw, 50vw"
                className={`${image.h} w-full object-cover`}
              />
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="mt-8">
          <Link
            href="/gallery"
            className="text-sm font-medium text-sage-700 underline underline-offset-4 hover:text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
          >
            Open the gallery
          </Link>
        </div>
      </Container>
    </section>
  );
}
