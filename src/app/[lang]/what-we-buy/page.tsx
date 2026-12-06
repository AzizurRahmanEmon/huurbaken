import type { Metadata } from "next";

import { BuyingCards } from "@/components/sections/inner/buying-cards";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/what-we-buy">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/what-we-buy",
    ...content.whatWeBuy.meta,
  });
}

export default async function WhatWeBuyPage({
  params,
}: PageProps<"/[lang]/what-we-buy">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return (
    <>
      <PageHero
        eyebrow={content.whatWeBuy.hero.eyebrow}
        title={content.whatWeBuy.hero.title}
        lede={content.whatWeBuy.hero.lede}
      />
      <BuyingCards
        locale={locale}
        items={content.whatWeBuy.cards}
        note={content.whatWeBuy.note}
        more={content.common.readMore}
      />
      <PageCta
        locale={locale}
        title={content.whatWeBuy.cta.title}
        button={content.whatWeBuy.cta.button}
      />
    </>
  );
}
