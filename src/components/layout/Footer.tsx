import Image from "next/image";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { Divider } from "@astryxdesign/core/Divider";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { footerNav } from "@/data/navigation";
import { company } from "@/data/company";
import { Container } from "@/components/ui";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-stone-100">
      <Container className="py-14">
        <Grid columns={{ minWidth: 200, max: 5 }} gap={8}>
          <VStack gap={3} align="start" className="md:col-span-2">
            <HStack gap={2} align="center">
              <Image
                src="/images/brand/auzil-butterfly-favicon.png"
                alt=""
                width={821}
                height={607}
                aria-hidden="true"
                className="h-6 w-auto"
              />
              <Heading level={3}>{company.legalName}</Heading>
            </HStack>
            <Text display="block" color="secondary" className="max-w-sm">
              Personal care and pet care manufacturing from Delhi, India. Private label, contract
              manufacturing and custom product development, led by over 30 years of industry
              experience.
            </Text>
            <address className="not-italic">
              <VStack gap={1} align="start">
                <Text size="sm" color="secondary">
                  {company.contact.address.city}, {company.contact.address.country}
                </Text>
                <Link
                  href={`mailto:${company.contact.email.startsWith("[") ? "" : company.contact.email}`}
                  size="sm"
                >
                  {company.contact.email}
                </Link>
                <Text size="sm" color="secondary">
                  {company.contact.phone}
                </Text>
              </VStack>
            </address>
          </VStack>

          <FooterColumn title="Company" links={footerNav.company} />
          <FooterColumn title="Products" links={footerNav.products} />
          <FooterColumn title="Services" links={footerNav.services} />
        </Grid>

        <Divider className="my-8" />
        <HStack justify="between" align="center" gap={4} className="flex-wrap">
          <Text size="sm" color="secondary">
            &copy; {year} {company.legalName}. All rights reserved.
          </Text>
          <HStack gap={4} className="flex-wrap">
            {footerNav.legal.map((link) => (
              <Link key={link.href} href={link.href} size="sm" color="secondary">
                {link.label}
              </Link>
            ))}
          </HStack>
        </HStack>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <VStack gap={3} align="start">
        <Heading level={4}>{title}</Heading>
        {links.map((link) => (
          <Link key={link.href} href={link.href} size="sm" color="secondary">
            {link.label}
          </Link>
        ))}
      </VStack>
    </nav>
  );
}
