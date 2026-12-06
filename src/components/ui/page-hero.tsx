import Image from "next/image";

import { cn } from "@/lib/utils";

import { Eyebrow } from "./eyebrow";
import { Facts } from "./facts";
import { Reveal } from "./reveal";
import { Lede, PageTitle } from "./typography";

export function PageHero({
  eyebrow,
  title,
  lede,
  className,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  className?: string;
}) {
  return (
    <section className={cn("pb-10 pt-12 lg:pb-16 lg:pt-[88px]", className)}>
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-7 md:px-8 2xl:max-w-[1280px]">
        <Reveal as="div" animateOnLoad>
          <Eyebrow>{eyebrow}</Eyebrow>
          <PageTitle className="mt-4">{title}</PageTitle>
          <Lede className="mt-[22px] max-w-[38em]">{lede}</Lede>
        </Reveal>
      </div>
    </section>
  );
}

export function PageHeroSplit({
  eyebrow,
  title,
  lede,
  facts,
  image,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  facts?: { label: string; value: string }[];
  image: { src: string; alt: string };
}) {
  return (
    <section className="pb-10 pt-12 lg:pb-16 lg:pt-[88px]">
      <Reveal
        as="div"
        animateOnLoad
        className="mx-auto grid w-full max-w-[1200px] items-end gap-10 px-5 sm:px-7 md:px-8 lg:grid-cols-[7fr_5fr] lg:gap-20 2xl:max-w-[1280px]"
      >
        <div className="min-w-0">
          <Eyebrow>{eyebrow}</Eyebrow>
          <PageTitle className="mt-4">{title}</PageTitle>
          <Lede className="mt-[22px] max-w-[38em]">{lede}</Lede>
          {facts ? <Facts items={facts} /> : null}
        </div>

        <figure className="min-w-0 overflow-hidden">
          <Image
            src={image.src}
            alt={image.alt}
            width={960}
            height={1200}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3] w-full object-cover object-center lg:aspect-[4/5]"
          />
        </figure>
      </Reveal>
    </section>
  );
}
