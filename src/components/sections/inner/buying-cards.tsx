import { Container } from "@/components/ui/container";
import { PageCard } from "@/components/ui/page-card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { localizedHref } from "@/lib/locale";
import type { Locale } from "@/content/types";

type CardItem = {
  n: string;
  title: string;
  text: string;
  href: string;
  image: { src: string; alt: string };
};

export function BuyingCards({
  locale,
  items,
  note,
  more,
}: {
  locale: Locale;
  items: CardItem[];
  note: string;
  more: string;
}) {
  return (
    <Section>
      <Container>
        <Reveal as="div" stagger className="grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-14">
          {items.map((item) => (
            <PageCard
              key={item.n}
              n={item.n}
              title={item.title}
              href={localizedHref(locale, item.href)}
              image={item.image}
              more={more}
              heading="h2"
            >
              {item.text}
            </PageCard>
          ))}
        </Reveal>

        <p className="mt-8 max-w-[36em] text-[15px] text-muted">{note}</p>
      </Container>
    </Section>
  );
}
