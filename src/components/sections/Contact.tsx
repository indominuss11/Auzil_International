import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { company } from "@/data/company";
import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";

const real = (v: string) => (v.startsWith("[") ? null : v);

export function Contact() {
  const { email, phone } = company.contact;
  const details = [real(email), real(phone), `${company.city}, ${company.country}`].filter(Boolean);
  return (
    <section id="contact" className="scroll-mt-16 bg-stone-100 py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <Reveal>
          <Heading level={2} type="display-3" textWrap="balance">
            Tell us what you need
          </Heading>
          <Text display="block" color="secondary" className="mt-3 max-w-[44ch]">
            A manufacturing brief, a private label enquiry or a supply requirement: send the details and we will reply with next steps.
          </Text>
          <ul className="mt-8 space-y-1 text-ink-900">
            {details.map((d) => (
              <li key={d}>
                {d!.includes("@") ? <a className="hover:text-sage-700" href={`mailto:${d}`}>{d}</a>
                  : d!.startsWith("+") ? <a className="hover:text-sage-700" href={`tel:${d!.replace(/\s/g, "")}`}>{d}</a>
                  : d}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="rounded-2xl bg-white p-6 sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
