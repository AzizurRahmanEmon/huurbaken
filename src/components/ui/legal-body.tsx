import { Reveal } from "@/components/ui/reveal";

export function LegalBody({
  sections,
}: {
  sections: { id: string; title: string; paragraphs: string[] }[];
}) {
  return (
    <div>
      {sections.map((section) => (
        <Reveal
          as="section"
          stagger
          key={section.id}
          id={section.id}
          className="scroll-mt-[calc(72px+32px)] border-t border-line-strong py-9 first:border-t-0 first:pt-0"
        >
          <h2 className="font-serif text-[clamp(26px,3.4vw,32px)] font-medium leading-[1.15]">
            {section.title}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3.5 max-w-[40em] text-muted">
              {paragraph}
            </p>
          ))}
        </Reveal>
      ))}
    </div>
  );
}
