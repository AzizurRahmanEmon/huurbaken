import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { Timeline } from "@/components/ui/timeline";

export function ProcessStages({
  eyebrow,
  title,
  weDo,
  youDecide,
  steps,
  image,
}: {
  eyebrow: string;
  title: string;
  weDo: string;
  youDecide: string;
  steps: { title: string; text: string; weDo: string; youDecide: string }[];
  image: { src: string; alt: string };
}) {
  return (
    <Section>
      <Container>
        <Split variant="how">
          <figure className="min-w-0">
            <Image
              src={image.src}
              alt={image.alt}
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[4/3] w-full lg:aspect-[4/5]"
            />
          </figure>

          <div>
            <SectionHeading eyebrow={eyebrow} title={title} />
            <Timeline
              steps={steps.map((step) => ({
                title: step.title,
                text: step.text,
                details: [
                  { label: weDo, text: step.weDo },
                  { label: youDecide, text: step.youDecide },
                ],
              }))}
            />
          </div>
        </Split>
      </Container>
    </Section>
  );
}
