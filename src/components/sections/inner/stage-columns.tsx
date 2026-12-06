import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function StageColumns({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: { when: string; title: string; text: string }[];
}) {
  return (
    <Section ruleTop>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <Reveal as="div" stagger className="grid gap-9 min-[900px]:grid-cols-3 min-[900px]:gap-12">
          {items.map((item) => (
            <article key={item.when} className="border-t border-ink pt-6">
              <p className="text-xs uppercase tracking-[0.16em] text-brick">
                {item.when}
              </p>
              <h2 className="mt-3.5 font-serif text-[clamp(26px,3vw,30px)] font-medium leading-[1.15]">
                {item.title}
              </h2>
              <p className="mt-3.5 max-w-[28em] text-muted">{item.text}</p>
            </article>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
