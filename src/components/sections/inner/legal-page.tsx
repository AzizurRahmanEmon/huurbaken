import { AsideLayout, AsideNav } from "@/components/ui/aside-layout";
import { Eyebrow } from "@/components/ui/eyebrow";
import { LegalBody } from "@/components/ui/legal-body";
import { Section } from "@/components/ui/section";

export function LegalPage({
  eyebrow,
  title,
  updated,
  navLabel,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  navLabel: string;
  sections: { id: string; title: string; paragraphs: string[] }[];
}) {
  return (
    <Section reveal={false}>
      <AsideLayout
        legal
        aside={
          <>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-4 max-w-[15em] text-balance font-serif text-[clamp(40px,6vw,64px)] font-medium leading-[1.04] tracking-[-0.03em]">
              {title}
            </h1>
            <p className="mt-[18px] text-sm text-muted">{updated}</p>
            <AsideNav
              label={navLabel}
              items={sections.map((section) => ({
                id: section.id,
                label: section.title,
              }))}
            />
          </>
        }
      >
        <LegalBody sections={sections} />
      </AsideLayout>
    </Section>
  );
}
