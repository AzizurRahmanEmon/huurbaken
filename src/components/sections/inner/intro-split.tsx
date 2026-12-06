import { Container } from "@/components/ui/container";
import { HeadingBlock } from "@/components/ui/heading-block";
import { RuledList } from "@/components/ui/ruled-list";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { Lede } from "@/components/ui/typography";

export function IntroSplit({
  eyebrow,
  title,
  lede,
  items,
  ruleTop,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  items: { k: string; v: string }[];
  ruleTop?: boolean;
}) {
  return (
    <Section ruleTop={ruleTop}>
      <Container>
        <Split variant="why">
          <div>
            <HeadingBlock eyebrow={eyebrow} title={title} />
            <Lede className="mt-[18px]">{lede}</Lede>
          </div>
          <RuledList items={items} />
        </Split>
      </Container>
    </Section>
  );
}
