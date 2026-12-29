import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { company, businessValues } from "@/data/company";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";

export function Experience() {
  const { director } = company;
  return (
    <section id="experience" className="scroll-mt-16 py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal>
          <PlaceholderImage
            src={director.portrait.src}
            alt={director.portrait.alt}
            width={480}
            height={600}
            sizes="(min-width: 1024px) 380px, 70vw"
            className="w-64 rounded-2xl object-cover lg:w-full"
          />
        </Reveal>
        <div>
          <Reveal>
            <Heading level={2} type="display-3" textWrap="balance">
              Led by over 30 years of industry experience
            </Heading>
            <figure className="mt-6">
              <blockquote className="max-w-[60ch] text-lg leading-relaxed text-ink-900">
                {director.message}
              </blockquote>
              <figcaption className="mt-4">
                <Text color="secondary">
                  {director.name}, {director.role}
                </Text>
              </figcaption>
            </figure>
          </Reveal>
          <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {businessValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <dt className="font-medium text-ink-900">{v.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-400">{v.description}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
