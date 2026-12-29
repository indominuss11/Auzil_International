import { industries } from "@/data/industries";
import { Container, SectionHeading } from "@/components/ui";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function IndustriesServedSection() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Who we manufacture for"
          description="Brands, retailers and institutional buyers across personal care and pet care."
        />
        <RevealGroup as="ul" className="mt-10 flex flex-wrap gap-3">
          {industries.map((industry) => (
            <RevealItem
              as="li"
              key={industry.slug}
              className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-ink-900"
            >
              {industry.name}
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
