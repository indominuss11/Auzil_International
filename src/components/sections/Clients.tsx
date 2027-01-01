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
      <div className="my-12 space-y-8">
        <Belt names={workedWith} label="Brands and companies we have worked with" />
        {inHouseBrands.length > 0 && <Belt names={inHouseBrands} label="Our in-house brands" reverse />}
      </div>
      <Container>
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
