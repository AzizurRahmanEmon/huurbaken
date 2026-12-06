import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { localizedHref } from "@/lib/locale";
import type { Locale } from "@/content/types";

export function NotFoundContent({
  locale,
  eyebrow,
  title,
  lede,
  directoryLabel,
  links,
  image,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  lede: string;
  directoryLabel: string;
  links: { label: string; small: string; href: string }[];
  image: { src: string; alt: string };
}) {
  return (
    <section className="pb-[104px] pt-14">
      <Reveal className="w-full" animateOnLoad>
        <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-24">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-4 max-w-[10em] text-balance font-serif text-[clamp(52px,10vw,110px)] font-medium leading-[0.98] tracking-[-0.03em]">
              {title}
            </h1>
            <p className="mt-[22px] max-w-[32em] text-[17px] text-muted lg:text-lg">
              {lede}
            </p>

            <nav
              aria-label={directoryLabel}
              className="mt-12 max-w-[36em] border-t border-ink"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={localizedHref(locale, link.href)}
                  className="flex items-baseline justify-between gap-6 border-b border-line-strong py-[18px] font-serif text-[clamp(22px,2.4vw,26px)] text-ink no-underline transition-[color,padding-left] duration-500 ease-soft hover:pl-3 hover:text-brick focus-visible:pl-3 focus-visible:text-brick"
                >
                  {link.label}
                  <small className="font-sans text-[13px] text-muted">
                    {link.small}
                  </small>
                </Link>
              ))}
            </nav>
          </div>

          <figure className="min-w-0">
            <Image
              src={image.src}
              alt={image.alt}
              width={800}
              height={1000}
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="aspect-[3/4] w-full"
            />
          </figure>
        </Container>
      </Reveal>
    </section>
  );
}
