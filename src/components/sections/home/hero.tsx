import Image from "next/image";

import { ArrowIcon } from "@/components/ui/arrow-icon";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Lede } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";
import type { SiteContent } from "@/content/types";

export function HomeHero({ content }: { content: SiteContent["home"]["hero"] }) {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid grid-cols-1 overflow-x-clip lg:min-h-[calc(100svh-72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
    >
      <Reveal
        as="div"
        animateOnLoad
        className="flex min-w-0 flex-col justify-center px-5 pb-12 pt-10 sm:px-7 md:px-8 lg:py-16 lg:pb-[72px] lg:pr-14 lg:pl-[max(2rem,calc((100vw-1200px)/2+2rem))] 2xl:pl-[max(2rem,calc((100vw-1280px)/2+2rem))]"
      >
        <Eyebrow>{content.eyebrow}</Eyebrow>
        <h1
          id="hero-title"
          className="mt-[18px] max-w-[13em] text-balance font-serif text-[clamp(40px,5.4vw,80px)] font-medium leading-[1.03] tracking-[-0.025em]"
        >
          {content.title}
        </h1>
        <Lede className="mt-[22px]">{content.lede}</Lede>

        <ul className="mt-6 flex flex-wrap gap-y-1.5 text-sm text-faint">
          {content.trust.map((item, index) => (
            <li key={item} className="flex items-center">
              {index > 0 ? (
                <span aria-hidden="true" className="mx-3.5 text-line-strong">
                  ·
                </span>
              ) : null}
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8 max-w-[560px]">
          <ButtonLink
            href="#contact"
            variant="brick"
            className="w-full sm:w-auto"
          >
            {content.cta}
            <ArrowIcon />
          </ButtonLink>
          <p className="mt-3 text-[13px] text-faint">{content.hint}</p>
        </div>
      </Reveal>

      <figure className="hero-image-enter relative aspect-[4/3] min-h-[300px] overflow-hidden lg:aspect-auto lg:min-h-full">
        <Image
          src={content.image.src}
          alt={content.image.alt}
          fill
          priority
          sizes="(min-width: 1024px) 51vw, 100vw"
          className="object-cover object-[62%_40%]"
        />
      </figure>
    </section>
  );
}
