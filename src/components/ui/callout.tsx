import { Container } from "./container";
import { Eyebrow } from "./eyebrow";
import { RuledList } from "./ruled-list";

export function Callout({
  eyebrow,
  title,
  text,
  items,
}: {
  eyebrow: string;
  title: string;
  text: string;
  items: { k: string; v: string }[];
}) {
  return (
    <Container className="grid gap-6 min-[900px]:grid-cols-2 min-[900px]:items-start min-[900px]:gap-16">
      <div className="grid gap-[18px]">
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h2 className="max-w-[16em] font-serif text-[clamp(30px,4.4vw,48px)] font-medium leading-[1.08] tracking-[-0.02em]">
          {title}
        </h2>
        <p className="max-w-[38em] text-on-dark-muted">{text}</p>
      </div>
      <RuledList items={items} dark />
    </Container>
  );
}
