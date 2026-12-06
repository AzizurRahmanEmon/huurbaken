import { Callout } from "@/components/ui/callout";
import { Section } from "@/components/ui/section";

export function CalloutSection({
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
    <Section dark>
      <Callout eyebrow={eyebrow} title={title} text={text} items={items} />
    </Section>
  );
}
