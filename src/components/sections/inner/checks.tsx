import { CheckGrid } from "@/components/ui/check-grid";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Section } from "@/components/ui/section";

export function ChecksSection({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: { title: string; text: string }[];
}) {
  return (
    <Section ruleTop>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <CheckGrid items={items} />
      </Container>
    </Section>
  );
}
