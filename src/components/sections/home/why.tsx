import { Container } from "@/components/ui/container";
import { HeadingBlock } from "@/components/ui/heading-block";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Lede } from "@/components/ui/typography";
import type { SiteContent } from "@/content/types";

export function HomeWhy({ content }: { content: SiteContent["home"]["why"] }) {
  return (
    <Section ruleTop>
      <Container>
        <div className="max-w-3xl">
          <HeadingBlock eyebrow={content.eyebrow} title={content.title} id="why-title" />
          <Lede className="mt-[18px]">{content.lede}</Lede>
        </div>

        <Reveal
          as="ul"
          stagger
          className="mt-14 grid gap-x-12 md:grid-cols-2"
        >
          {content.items.map((item) => (
            <li
              key={item.k}
              className="border-t border-line-strong py-7"
            >
              <h3 className="font-serif text-[clamp(22px,2.4vw,28px)] leading-[1.2]">
                {item.k}
              </h3>
              <p className="mt-3 max-w-[34em] text-muted">{item.v}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
