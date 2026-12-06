import { Container } from "@/components/ui/container";
import { HeadingBlock } from "@/components/ui/heading-block";
import { OfferList } from "@/components/ui/offer-list";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { Lede } from "@/components/ui/typography";
import type { SiteContent } from "@/content/types";

export function HomeOffer({
  content,
}: {
  content: SiteContent["home"]["offer"];
}) {
  return (
    <Section ruleTop>
      <Container>
        <Split variant="offer">
          <div>
            <HeadingBlock eyebrow={content.eyebrow} title={content.title} id="offer-title" />
            <Lede className="mt-[18px]">{content.lede}</Lede>
          </div>

          <OfferList items={content.items} />
        </Split>
      </Container>
    </Section>
  );
}
