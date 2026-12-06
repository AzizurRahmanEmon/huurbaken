import { Container } from "@/components/ui/container";
import { HeadingBlock } from "@/components/ui/heading-block";
import { RuledList } from "@/components/ui/ruled-list";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { Lede } from "@/components/ui/typography";
import type { SiteContent } from "@/content/types";

export function HomeWhy({ content }: { content: SiteContent["home"]["why"] }) {
  return (
    <Section ruleTop>
      <Container>
        <Split variant="why">
          <div>
            <HeadingBlock eyebrow={content.eyebrow} title={content.title} id="why-title" />
            <Lede className="mt-[18px]">{content.lede}</Lede>
          </div>

          <RuledList items={content.items} />
        </Split>
      </Container>
    </Section>
  );
}
