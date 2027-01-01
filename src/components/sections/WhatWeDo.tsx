import { Heading } from "@astryxdesign/core/Heading";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";

const rows = [
  {
    title: "Manufacturing",
    text: "Our plants make personal care, hygiene and home care products, including sanitisers, laundry detergent and floor cleaners. A separate plant makes pet collars, leashes and harnesses.",
  },
  {
    title: "Our brands",
    text: "We run brands of our own: Oh My Dog for pet care and Evra Essence for personal care.",
  },
  {
    title: "Supply",
    text: "We also supply materials that we import or procure in bulk to smaller businesses.",
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="scroll-mt-16 py-24 sm:py-32">
      <Container>
        <Reveal>
          <Heading level={2} type="display-3">We make it, brand it and supply it</Heading>
        </Reveal>
        <ul className="mt-10 divide-y divide-ink-900/10 border-y border-ink-900/10">
          {rows.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={i * 0.05}>
                <div className="grid gap-2 py-8 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-10">
                  <h3 className="text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">{r.title}</h3>
                  <p className="max-w-[56ch] text-lg leading-relaxed text-ink-400">{r.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
