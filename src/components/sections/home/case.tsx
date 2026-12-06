import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Rows } from "@/components/ui/facts";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import type { SiteContent } from "@/content/types";

export function HomeCase({ content }: { content: SiteContent["home"]["case"] }) {
  return (
    <Section className="border-t border-line-strong">
      <Container>
        <Split variant="case">
          <figure className="min-w-0 overflow-hidden">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              width={1200}
              height={1500}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[4/5] w-full scale-[1.2] object-[50%_74%]"
            />
          </figure>

          <div>
            <Eyebrow>{content.eyebrow}</Eyebrow>
            <h2
              id="case-title"
              className="mt-[18px] max-w-[15em] text-balance font-serif text-[clamp(32px,4.2vw,46px)] font-medium leading-[1.08] tracking-[-0.02em]"
            >
              {content.title}
            </h2>
            <p className="mt-[22px] inline-block border border-brick px-2.5 py-1.5 text-xs uppercase tracking-[0.1em] text-brick">
              {content.tag}
            </p>

            <Rows rows={content.rows} />

            <p className="mt-[22px] text-sm text-faint">{content.note}</p>
          </div>
        </Split>
      </Container>
    </Section>
  );
}
