import Image from "next/image";

import { Container } from "@/components/ui/container";
import { PairLists } from "@/components/ui/pair-lists";
import { SectionHeading } from "@/components/ui/section-heading";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { Lede } from "@/components/ui/typography";
import type { SiteContent } from "@/content/types";

export function HomeTenants({
  content,
}: {
  content: SiteContent["home"]["tenants"];
}) {
  return (
    <Section id="tenants">
      <Container>
        <Split variant="tenants">
          <figure className="min-w-0">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[4/3] w-full object-cover object-[50%_48%] brightness-[1.04] lg:aspect-[4/5]"
            />
          </figure>

          <div>
            <SectionHeading
              eyebrow={content.eyebrow}
              title={content.title}
              titleId="tenants-title"
            />
            <Lede>{content.lede}</Lede>
            <PairLists pairs={content.pairs} />
          </div>
        </Split>
      </Container>
    </Section>
  );
}
