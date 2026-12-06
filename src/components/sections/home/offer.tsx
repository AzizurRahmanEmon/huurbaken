import { Container } from "@/components/ui/container";
import { HeadingBlock } from "@/components/ui/heading-block";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Lede } from "@/components/ui/typography";
import type { SiteContent } from "@/content/types";

export function HomeOffer({
  content,
}: {
  content: SiteContent["home"]["offer"];
}) {
  return (
    <Section dark>
      <Container>
        <div className="max-w-3xl">
          <HeadingBlock
            eyebrow={content.eyebrow}
            title={content.title}
            id="offer-title"
            dark
          />
          <Lede dark className="mt-[18px]">
            {content.lede}
          </Lede>
        </div>

        <Reveal
          as="ol"
          stagger
          className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {content.items.map((item, index) => (
            <li
              key={item.k}
              className="border-t border-on-dark-line pt-5"
            >
              <span
                aria-hidden="true"
                className="font-serif text-lg text-brick-soft"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-serif text-2xl leading-[1.2]">
                {item.k}
              </h3>
              <p className="mt-3 text-on-dark-muted">{item.v}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
