import { company } from "@/data/company";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Container } from "@/components/ui";

export function DirectorIntro() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center lg:gap-20">
        <PlaceholderImage
          src={company.director.portrait.src}
          alt={company.director.portrait.alt}
          width={480}
          height={600}
          sizes="(min-width: 1024px) 320px, 60vw"
          className="w-56 rounded-2xl object-cover lg:w-full"
        />
        <figure>
          <blockquote className="max-w-[42ch] font-display text-2xl font-medium leading-snug tracking-tight text-ink-900 sm:text-3xl">
            &ldquo;{company.director.message}&rdquo;
          </blockquote>
          <figcaption className="mt-6 text-sm text-ink-400">
            <span className="font-medium text-ink-900">{company.director.name}</span>, {company.director.role}.{" "}
            {company.director.experienceStatement}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
