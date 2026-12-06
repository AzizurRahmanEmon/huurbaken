import { Container } from "@/components/ui/container";
import { FaqList } from "@/components/ui/accordion";
import { HeadingBlock } from "@/components/ui/heading-block";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import type { SiteContent } from "@/content/types";

export function HomeFaq({ content }: { content: SiteContent["home"]["faq"] }) {
  return (
    <Section id="faq">
      <Container>
        <Split variant="faq">
          <HeadingBlock
            eyebrow={content.eyebrow}
            title={content.title}
            id="faq-title"
          />
          <FaqList items={content.items} />
        </Split>
      </Container>
    </Section>
  );
}
