import { FaqList } from "@/components/ui/accordion";
import { AsideLayout, AsideNav } from "@/components/ui/aside-layout";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function FaqGroups({
  eyebrow,
  title,
  lede,
  navLabel,
  groups,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  navLabel: string;
  groups: { id: string; title: string; items: { q: string; a: string }[] }[];
}) {
  return (
    <Section reveal={false}>
      <AsideLayout
        aside={
          <>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-4 max-w-[15em] text-balance font-serif text-[clamp(40px,6vw,64px)] font-medium leading-[1.04] tracking-[-0.03em]">
              {title}
            </h1>
            <p className="mt-5 text-base text-muted">{lede}</p>
            <AsideNav
              label={navLabel}
              items={groups.map((group) => ({
                id: group.id,
                label: group.title,
              }))}
            />
          </>
        }
      >
        <div>
          {groups.map((group, index) => (
            <Reveal
              as="section"
              key={group.id}
              id={group.id}
              delay={Math.min(index, 4) * 70}
              className="scroll-mt-[calc(72px+32px)] [&+section]:mt-14"
            >
              <h2 className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-brick">
                {group.title}
              </h2>
              <FaqList items={group.items} />
            </Reveal>
          ))}
        </div>
      </AsideLayout>
    </Section>
  );
}
