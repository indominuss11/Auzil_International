import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { Divider } from "@astryxdesign/core/Divider";
import { businessValues } from "@/data/company";
import { Container } from "@/components/ui";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function WhyChoose() {
  return (
    <Container className="grid gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <VStack gap={3} align="start" className="lg:sticky lg:top-28 lg:self-start">
        <Heading level={2}>Why buyers choose Auzil</Heading>
        <Text display="block" color="secondary" className="max-w-[46ch]">
          Over 30 years of industry experience shapes how we work with every buyer, from first
          enquiry to repeat production.
        </Text>
      </VStack>
      <RevealGroup>
        <Divider />
        {businessValues.map((value) => (
          <RevealItem key={value.title}>
            <VStack gap={2} align="start" className="py-7">
              <Heading level={3}>{value.title}</Heading>
              <Text display="block" color="secondary" className="max-w-[56ch]">
                {value.description}
              </Text>
            </VStack>
            <Divider />
          </RevealItem>
        ))}
      </RevealGroup>
    </Container>
  );
}
