import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Container } from "@/components/ui";
import { HeroCopy, HeroImage, HeroLine } from "@/components/motion/HeroMotion";

export function Hero() {
  return (
    <Container className="py-10 lg:py-16">
      <Grid columns={{ minWidth: 420, max: 2 }} gap={8} align="center">
        <HeroCopy>
          <VStack gap={5} align="start">
            <HeroLine>
              <Heading level={1} type="display-3" textWrap="balance">
                Manufacturing, Backed by Decades of Experience
              </Heading>
            </HeroLine>
            <HeroLine>
              <Text type="large" display="block" color="secondary" className="max-w-md">
                Private label and contract manufacturing, from formulation and sampling to packaging.
              </Text>
            </HeroLine>
            <HeroLine>
              <HStack gap={3} className="flex-wrap">
                <Button variant="primary" size="lg" href="/request-a-quote" label="Request a Quote" />
                <Button variant="secondary" size="lg" href="/manufacturing" label="See capabilities" />
              </HStack>
            </HeroLine>
          </VStack>
        </HeroCopy>
        <HeroImage>
          <PlaceholderImage
            src="/images/hero-manufacturing.png"
            alt="Manufacturing floor at Auzil International, where personal care and pet care products are produced"
            width={1600}
            height={1000}
            priority
            sizes="(min-width: 1024px) 600px, 100vw"
            className="w-full rounded-2xl object-cover"
          />
        </HeroImage>
      </Grid>
    </Container>
  );
}
