import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Section } from "@/components/ui/section";
import { Split } from "@/components/ui/split";
import { Reveal } from "@/components/ui/reveal";
import { localizedHref } from "@/lib/locale";
import type { Locale, SiteContent } from "@/content/types";

export function HomeBuy({
  locale,
  content,
}: {
  locale: Locale;
  content: SiteContent["home"]["buy"];
}) {
  return (
    <Section id="what" dark>
      <Container>
        <Split variant="buy">
          <figure className="min-w-0">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              width={1200}
              height={1000}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full object-[50%_60%] lg:aspect-[4/5]"
            />
          </figure>

          <div>
            <SectionHeading
              eyebrow={content.eyebrow}
              title={content.title}
              titleId="what-title"
              dark
            />

            <Reveal as="ul" stagger className="mt-14">
              {content.items.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-2 border-b border-on-dark-line py-[26px]"
                >
                  <h3 className="font-serif text-[clamp(24px,2.6vw,32px)] font-medium leading-[1.15]">
                    <Link
                      href={localizedHref(locale, item.href)}
                      className="text-inherit transition-colors duration-300 hover:text-brick-soft hover:underline hover:decoration-[1px] hover:underline-offset-[6px] focus-visible:text-brick-soft focus-visible:underline focus-visible:decoration-[1px] focus-visible:underline-offset-[6px]"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="max-w-[32em] text-on-dark-muted">{item.text}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </Split>
      </Container>
    </Section>
  );
}
