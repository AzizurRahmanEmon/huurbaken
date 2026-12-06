import Image from "next/image";

import { Container } from "@/components/ui/container";
import { HeadingBlock } from "@/components/ui/heading-block";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";

export function StorySection({
  eyebrow,
  title,
  paragraphs,
  image,
  ruleTop = true,
}: {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  image: { src: string; alt: string };
  ruleTop?: boolean;
}) {
  return (
    <Section ruleTop={ruleTop}>
      <Container>
        <Split variant="plain">
          <div>
            <HeadingBlock eyebrow={eyebrow} title={title} />
            <div className="mt-4">
              {paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 max-w-[34em] text-muted first:mt-0"
                >
                  {paragraph}
                </p>
              ))}
            </div>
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
