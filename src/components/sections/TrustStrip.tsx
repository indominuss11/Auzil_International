import { company } from "@/data/company";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

const points = [
  { label: "Led by over 30 years of industry experience", detail: `${company.director.name}, Director` },
  { label: "Personal care and pet care under one roof", detail: "Delhi, India" },
  { label: "Private label and contract manufacturing", detail: "From formulation to dispatch" },
  { label: "Indian and international enquiries", detail: "Brands and distributors welcome" },
];

export function TrustStrip() {
  return (
    <section aria-label="Why buyers work with Auzil" className="border-y border-stone-200 bg-white">
      <RevealGroup className="mx-auto grid max-w-8xl divide-stone-200 px-4 sm:px-6 md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:px-8">
        {points.map((point) => (
          <RevealItem key={point.label} className="py-6 md:px-6 md:first:pl-0 md:last:pr-0">
            <p className="font-display text-base font-semibold leading-snug text-ink-900">{point.label}</p>
            <p className="mt-1 text-sm text-ink-400">{point.detail}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
