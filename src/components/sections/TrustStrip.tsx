import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";
import { company } from "@/data/company";
import { Container } from "@/components/ui";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

const points = [
  { label: "Led by over 30 years of industry experience", detail: `${company.director.name}, Director` },
  { label: "Personal care and pet care under one roof", detail: "Delhi, India" },
  { label: "Private label and contract manufacturing", detail: "From formulation to dispatch" },
  { label: "Indian and international enquiries", detail: "Brands and distributors welcome" },
];

export function TrustStrip() {
  return (
    <section aria-label="Why buyers work with Auzil">
      <Divider />
      <Container className="py-8">
        <RevealGroup>
          <Grid columns={{ minWidth: 240, max: 4 }} gap={6}>
            {points.map((point) => (
              <RevealItem key={point.label}>
                <VStack gap={1} align="start">
                  <Text weight="semibold" display="block">
                    {point.label}
                  </Text>
                  <Text color="secondary" size="sm" display="block">
                    {point.detail}
                  </Text>
                </VStack>
              </RevealItem>
            ))}
          </Grid>
        </RevealGroup>
      </Container>
      <Divider />
    </section>
  );
}
