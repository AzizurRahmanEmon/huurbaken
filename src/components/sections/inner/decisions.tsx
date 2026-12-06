import Image from "next/image";

import { Container } from "@/components/ui/container";
import { HeadingBlock } from "@/components/ui/heading-block";
import { RuledList } from "@/components/ui/ruled-list";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { Lede } from "@/components/ui/typography";

export function DecisionsSection({
  eyebrow,
  title,
  lede,
  items,
  image,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  items: { k: string; v: string }[];
  image: { src: string; alt: string };
}) {
  return (
    <Section ruleTop>
      <Container>
        <Split variant="plain">
          <div>
            <HeadingBlock eyebrow={eyebrow} title={title} />
            <Lede className="mt-[18px]">{lede}</Lede>
            <RuledList items={items} className="mt-8" />
          </div>

          <figure className="min-w-0">
            <Image
              src={image.src}
              alt={image.alt}
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full lg:aspect-[4/5]"
            />
          </figure>
        </Split>
      </Container>
    </Section>
  );
}
