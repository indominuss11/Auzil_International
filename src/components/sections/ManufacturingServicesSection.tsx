import * as Icons from "lucide-react";
import Link from "next/link";
import { services } from "@/data/services";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Container, SectionHeading } from "@/components/ui";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

type Service = (typeof services)[number];

function ServiceCard({ service, featured = false }: { service: Service; featured?: boolean }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] ?? Icons.Factory;
  return (
    <Card padding={5} className="h-full">
      <Icon aria-hidden="true" strokeWidth={1.5} className="mb-4 h-5 w-5" />
      <Heading level={featured ? 2 : 3} color={featured ? "accent" : "primary"}>{service.title}</Heading>
      <Text display="block" color="secondary" className="mt-2">
        {service.description}
      </Text>
    </Card>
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
          <Button variant="ghost" href="/manufacturing#services" label="View all services" />
        </div>
      </Container>
    </section>
  );
}
