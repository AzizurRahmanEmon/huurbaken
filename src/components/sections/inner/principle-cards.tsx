import { Container } from "@/components/ui/container";
import { PageCard } from "@/components/ui/page-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function PrincipleCards({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: { n: string; title: string; text: string }[];
}) {
  return (
    <Section ruleTop>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <Reveal as="div" stagger className="grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-14">
          {items.map((item) => (
            <PageCard key={item.n} n={item.n} title={item.title}>
              {item.text}
            </PageCard>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
