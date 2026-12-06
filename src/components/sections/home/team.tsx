import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { Reveal } from "@/components/ui/reveal";
import { Lede } from "@/components/ui/typography";
import type { SiteContent } from "@/content/types";

export function HomeTeam({
  content,
  testLabel,
}: {
  content: SiteContent["home"]["team"];
  testLabel: string;
}) {
  return (
    <Section dark>
      <Container>
        <Split variant="team">
          <div>
            <SectionHeading
              eyebrow={content.eyebrow}
              title={content.title}
              titleId="team-title"
              dark
            />
            <Lede dark>{content.lede}</Lede>

            <dl className="mt-9 border-t border-on-dark-line">
              {content.company.map((row) => (
                <div
                  key={row.dt}
                  className="grid gap-0.5 border-b border-on-dark-line py-4"
                >
                  <dt className="text-xs uppercase tracking-[0.12em] text-on-dark-faint">
                    {row.dt}
                    {row.test ? (
                      <span className="ml-2 inline-block text-[11px] uppercase tracking-[0.08em]">
                        {testLabel}
                      </span>
                    ) : null}
                  </dt>
                  <dd className="text-on-dark">{row.dd}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal as="div" stagger>
            {content.people.map((person) => (
              <article
                key={person.name}
                className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-5 border-t border-on-dark-line pt-[26px] [&+article]:mt-8"
              >
                <span
                  aria-hidden="true"
                  className="grid size-16 place-items-center bg-brick font-serif text-xl text-paper"
                >
                  {person.initials}
                </span>
                <div>
                  <p className="font-serif text-2xl leading-[1.15]">
                    {person.name}
                    <span className="ml-2 inline-block font-sans text-[11px] uppercase tracking-[0.08em] text-on-dark-faint">
                      {testLabel}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-brick-soft">{person.role}</p>
                  <p className="mt-3 max-w-[30em] text-on-dark-muted">
                    {person.text}
                  </p>
                </div>
              </article>
            ))}
          </Reveal>
        </Split>
      </Container>
    </Section>
  );
}
