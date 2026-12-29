import { PlaceholderImage } from "@/components/PlaceholderImage";
import { PrimaryButton, SecondaryButton } from "@/components/ui";
import { HeroCopy, HeroImage, HeroLine } from "@/components/motion/HeroMotion";

export function Hero() {
  return (
    <section className="overflow-hidden bg-ivory">
      <div className="mx-auto grid max-w-8xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8 lg:pt-12">
        <HeroCopy>
          <HeroLine>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
              Manufacturing, Backed by Decades of Experience
            </h1>
          </HeroLine>
          <HeroLine>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-400">
              Private label and contract manufacturing, from formulation and sampling to packaging.
            </p>
          </HeroLine>
          <HeroLine className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton href="/request-a-quote">Request a Quote</PrimaryButton>
            <SecondaryButton href="/manufacturing">See capabilities</SecondaryButton>
          </HeroLine>
        </HeroCopy>
        <HeroImage>
          <PlaceholderImage
            src="/images/hero-manufacturing.png"
            alt="Manufacturing floor at Auzil International, where personal care and pet care products are produced"
            width={1600}
            height={1000}
            priority
            sizes="(min-width: 1024px) 640px, 100vw"
            className="w-full rounded-2xl border border-stone-200 object-cover"
          />
        </HeroImage>
      </div>
    </section>
  );
}
