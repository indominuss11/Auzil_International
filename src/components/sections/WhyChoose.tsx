import { businessValues } from "@/data/company";
import { Container } from "@/components/ui";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function WhyChoose() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            Why buyers choose Auzil
          </h2>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-400">
            Over 30 years of industry experience shapes how we work with every buyer, from first
            enquiry to repeat production.
          </p>
        </div>
        <RevealGroup as="dl" className="divide-y divide-stone-200 border-y border-stone-200">
          {businessValues.map((value) => (
            <RevealItem key={value.title} className="py-7">
              <dt className="font-display text-xl font-semibold tracking-tight text-ink-900">{value.title}</dt>
              <dd className="mt-2 max-w-[56ch] text-sm leading-relaxed text-ink-400">{value.description}</dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
