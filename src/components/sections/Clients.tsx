import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { industries } from "@/data/industries";
import { clientLogos, inHouseBrands, workedWith } from "@/data/clientLogos";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { Belt } from "@/components/motion/Belt";

export function Clients() {
  // Only logos with confirmed permission are shown. Add real ones in src/data/clientLogos.ts.
  const logos = clientLogos.filter((l) => l.permissionConfirmed);
  const loop = [...logos, ...logos];

  return (
    <section id="clients" className="scroll-mt-16 py-24 sm:py-32">
      <Container>
        <Reveal>
          <Heading level={2} type="display-3">Brands we have worked with</Heading>
          <Text display="block" color="secondary" className="mt-3 max-w-[56ch]">
            Personal care and pet care manufacturing for brands and companies across industries.
          </Text>
        </Reveal>
      </Container>
      <div className="my-12">
        <Belt names={workedWith} label="Brands and companies we have worked with" />
      </div>
      <Container>
        {inHouseBrands.length > 0 && (
          <div className="mb-20">
            <Reveal>
              <Heading level={2} type="display-3">Our own brands</Heading>
              <Text display="block" color="secondary" className="mt-3 max-w-[56ch]">
                Our in-house brands, alongside the work we do for others.
              </Text>
            </Reveal>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {inHouseBrands.map((b, i) => (
                <li key={b.name}>
                  <Reveal delay={i * 0.1} className="h-full">
                    <article className="group/card relative h-full rounded-2xl border border-ink-900/10 bg-stone-100 p-7 transition-[background-color,border-color,transform] duration-300 ease-out hover:border-sage/40 hover:bg-white motion-safe:hover:-translate-y-1 motion-safe:active:translate-y-0 sm:p-9">
                      <p className="flex items-center gap-2 text-sm text-ink-400">
                        <span className="size-2 rounded-full bg-sage transition-transform duration-300 ease-out motion-safe:group-hover/card:scale-150" aria-hidden="true" />
                        {b.category}
                      </p>
                      <Heading level={3} className="mt-6 text-3xl font-medium tracking-tight transition-colors duration-200 group-hover/card:text-sage-700 sm:text-4xl">
                        {b.href ? (
                          <a href={b.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-sage">
                            {b.name}
                          </a>
                        ) : (
                          b.name
                        )}
                      </Heading>
                      <span className="mt-5 block h-0.5 w-24 origin-left bg-sage transition-transform duration-500 ease-out motion-safe:scale-x-[0.3] motion-safe:group-hover/card:scale-x-100" aria-hidden="true" />
                      <Text display="block" color="secondary" className="mt-5 max-w-[40ch]">{b.blurb}</Text>
                      {b.href && (
                        <Text display="block" color="secondary" className="mt-4 text-sm transition-colors duration-200 group-hover/card:text-sage-700">
                          {b.href.replace("https://", "")}<span className="sr-only"> (opens in a new tab)</span>
                        </Text>
                      )}
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        )}
        <Text display="block" color="secondary" className="mb-0">Industries we serve</Text>
        <ul className="mt-4 flex flex-wrap gap-3">
          {industries.map((i) => (
            <li key={i.slug} className="rounded-full border border-ink-900/15 px-5 py-2.5 text-sm text-ink-900 transition-colors hover:border-sage hover:bg-sage hover:text-white">
              {i.name}
            </li>
          ))}
        </ul>
      </Container>
      {logos.length > 0 && (
        <div className="group mt-14 overflow-hidden" aria-label="Brands we have worked with">
          <ul className="flex w-max items-center gap-16 motion-safe:animate-logo-scroll motion-safe:group-hover:[animation-play-state:paused]">
            {loop.map((l, i) => (
              <li key={`${l.name}-${i}`} className="shrink-0 opacity-70 grayscale transition-[opacity,filter] hover:opacity-100 hover:grayscale-0">
                <PlaceholderImage src={l.logoPath} alt={l.name} width={160} height={60} className="h-10 w-auto object-contain" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
