import { ArrowIcon } from "./arrow-icon";
import { ButtonLink } from "./button";
import { Container } from "./container";
import { Reveal } from "./reveal";
import type { Locale } from "@/lib/locales";

export function PageCta({
  locale,
  title,
  button,
}: {
  locale: Locale;
  title: string;
  button: string;
}) {
  return (
    <section className="bg-ink py-14 text-on-dark">
      <Reveal className="w-full">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-[20em] font-serif text-[clamp(28px,4vw,42px)] font-medium leading-[1.1] tracking-[-0.02em]">
            {title}
          </h2>
          <ButtonLink
            href={`/${locale}/contact`}
            variant="brick"
            dark
            className="shrink-0"
          >
            {button}
            <ArrowIcon />
          </ButtonLink>
        </Container>
      </Reveal>
    </section>
  );
}
