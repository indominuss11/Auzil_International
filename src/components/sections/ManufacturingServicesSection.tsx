import * as Icons from "lucide-react";
import Link from "next/link";
import { services } from "@/data/services";
import { Container, SectionHeading } from "@/components/ui";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

type Service = (typeof services)[number];

function ServiceCard({ service, featured = false }: { service: Service; featured?: boolean }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] ?? Icons.Factory;
  return (
    <div
      className={`h-full rounded-2xl p-6 sm:p-8 ${
        featured ? "bg-sage-700 text-white" : "border border-stone-200 bg-white"
      }`}
    >
      <Icon aria-hidden="true" strokeWidth={1.75} className={`h-6 w-6 ${featured ? "text-white" : "text-sage-700"}`} />
      <h3 className={`mt-5 font-display font-semibold tracking-tight ${featured ? "text-2xl" : "text-lg text-ink-900"}`}>
        {service.title}
      </h3>
      <p className={`mt-2 text-sm leading-relaxed ${featured ? "text-white/85" : "text-ink-400"}`}>
        {service.description}
      </p>
    </div>
  );
}

export function ManufacturingServicesSection() {
  const [featured, ...rest] = services.slice(0, 6);
  if (!featured) return null;
  return (
    <section className="bg-stone-100 py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Manufacturing services"
          description="From choosing an existing formulation to developing a new one, we cover the full journey."
        />
        <RevealGroup className="mt-12 grid gap-5 lg:grid-cols-3">
          <RevealItem className="lg:row-span-3">
            <ServiceCard service={featured} featured />
          </RevealItem>
          {rest.map((service, i) => (
            <RevealItem key={service.slug} className={i === rest.length - 1 ? "lg:col-span-2" : ""}>
              <ServiceCard service={service} />
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="mt-8">
          <Link
            href="/manufacturing#services"
            className="text-sm font-medium text-sage-700 underline underline-offset-4 hover:text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
          >
            View all services
          </Link>
        </div>
      </Container>
    </section>
  );
}
