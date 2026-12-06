import { Container } from "@/components/ui/container";
import { HeadingBlock } from "@/components/ui/heading-block";
import { OfferList } from "@/components/ui/offer-list";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { Statement } from "@/components/ui/statement";

export function PricingSection({
  statement,
  eyebrow,
  title,
  items,
  note,
}: {
  statement: {
    tag: string;
    lineLabel: string;
    amountLabel: string;
    lines: { label: string; note: string; value: string }[];
    foot: string;
    caption: string;
  };
  eyebrow: string;
  title: string;
  items: { k: string; v: string }[];
  note: string;
}) {
  return (
    <Section>
      <Container>
        <Split variant="plain">
          <Statement content={statement} />

          <div>
            <HeadingBlock eyebrow={eyebrow} title={title} />
            <div className="mt-12">
              <OfferList items={items} />
            </div>
            <p className="mt-8 max-w-[36em] text-[15px] text-muted">{note}</p>
          </div>
        </Split>
      </Container>
    </Section>
  );
}
