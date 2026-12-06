import Link from "next/link";
import Image from "next/image";

import { Container } from "@/components/ui/container";
import { PageTitle } from "@/components/ui/typography";
import { Timeline } from "@/components/ui/timeline";
import { Lede } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";
import { localizedHref } from "@/lib/locale";
import type { Locale } from "@/content/types";

export function ThankYou({
  locale,
  title,
  lede,
  steps,
  links,
}: {
  locale: Locale;
  title: string;
  lede: string;
  steps: { title: string; text: string }[];
  links: { label: string; href: string }[];
}) {
  return (
    <section className="pb-[104px] pt-14">
      <Reveal className="w-full" animateOnLoad>
        <Container>
          <Image
            src="/huurbaken-logo.svg"
            alt="Huurbaken"
            width={220}
            height={44}
            className="h-10 w-auto"
          />
          <PageTitle className="mt-7 max-w-[13em]">{title}</PageTitle>
          <Lede className="mt-[22px]">{lede}</Lede>

          <Timeline steps={steps} className="mt-16 max-w-[760px]" />

          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-base">
            {links.map((link) => (
              <Link
                key={link.href}
                href={localizedHref(locale, link.href)}
                className="text-ink underline decoration-brick decoration-[1.5px] underline-offset-[7px] transition-colors duration-200 hover:text-brick focus-visible:text-brick"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
