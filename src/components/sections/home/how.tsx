import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { Timeline } from "@/components/ui/timeline";
import type { SiteContent } from "@/content/types";

export function HomeHow({ content }: { content: SiteContent["home"]["how"] }) {
  return (
    <Section id="how" ruleTop>
      <Container>
        <Split variant="how">
          <figure className="min-w-0">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[4/3] w-full object-cover object-[50%_54%] brightness-[1.03] lg:aspect-[4/5]"
            />
          </figure>

          <div>
            <SectionHeading
              eyebrow={content.eyebrow}
              title={content.title}
              titleId="how-title"
            />
            <Timeline steps={content.steps} />
          </div>
        </Split>
      </Container>
    </Section>
  );
}
