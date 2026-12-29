import { Container } from "@/components/ui";
import { ProcessTimeline } from "@/components/motion/ProcessTimeline";

const steps = [
  { title: "Requirement", description: "You share your product brief, target market and expected volumes." },
  { title: "Product selection", description: "Choose an existing formulation or begin custom development." },
  { title: "Sampling", description: "Samples are prepared for your review, including fragrance and texture." },
  { title: "Approval", description: "Formulation and packaging are confirmed before production begins." },
  { title: "Manufacturing", description: "Batches are produced to the approved specification." },
  { title: "Quality checks", description: "Production is checked at key stages before packaging." },
  { title: "Packaging", description: "Filling, labelling and secondary packaging are completed." },
  { title: "Dispatch", description: "Finished goods are prepared and dispatched to you." },
];

export function ManufacturingProcessSection() {
  return (
    <section className="bg-stone-100 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            From requirement to dispatch
          </h2>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-400">
            A fixed sequence keeps every order on track, whether it is a trial batch or a repeat run.
          </p>
        </div>
        <ProcessTimeline steps={steps} />
      </Container>
    </section>
  );
}
