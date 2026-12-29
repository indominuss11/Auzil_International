import type { ReactNode } from "react";
import { Section } from "@astryxdesign/core/Section";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";

/*
 * Shared page primitives, built on Astryx. Pages import these, so a change
 * here (or in src/themes/auzil) restyles the whole site.
 */

/*
 * Page frame. Astryx's Section nests its content in an inner element, so a
 * grid class on it would not reach the children; a plain wrapper does.
 */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({
  title,
  description,
  align = "left",
}: {
  /** Kept so existing call sites compile. Eyebrows are not rendered. */
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <VStack gap={3} align={align === "center" ? "center" : "start"} className="max-w-2xl">
      <Heading level={2} justify={align === "center" ? "center" : "start"} textWrap="balance">
        {title}
      </Heading>
      {description && (
        <Text display="block" color="secondary" justify={align === "center" ? "center" : "start"}>
          {description}
        </Text>
      )}
    </VStack>
  );
}

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return <Button variant="primary" size="lg" href={href} label={String(children)} />;
}

export function SecondaryButton({ href, children }: { href: string; children: ReactNode }) {
  return <Button variant="secondary" size="lg" href={href} label={String(children)} />;
}

export function QuoteCTASection({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <Section variant="muted" paddingBlock={10} paddingInline={4} className="py-16 sm:py-24">
      <Container>
        <VStack gap={5} align="start" className="max-w-2xl">
          <Heading level={2} textWrap="balance">
            {title}
          </Heading>
          {description && (
            <Text display="block" color="secondary">
              {description}
            </Text>
          )}
          <HStack gap={3} className="flex-wrap">
            <Button variant="primary" size="lg" href="/request-a-quote" label="Request a Quote" />
            <Button variant="secondary" size="lg" href="/contact" label="Contact Us" />
          </HStack>
        </VStack>
      </Container>
    </Section>
  );
}
