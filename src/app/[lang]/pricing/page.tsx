import type { Metadata } from "next";

import { PricingSection } from "@/components/sections/inner/pricing";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/pricing">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/pricing",
    ...content.pricing.meta,
  });
}

export default async function PricingPage({
  params,
}: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { pricing } = getContentFor(locale);

  return (
    <>
      <PageHero
        eyebrow={pricing.hero.eyebrow}
        title={pricing.hero.title}
        lede={pricing.hero.lede}
      />
      <PricingSection
        statement={pricing.statement}
        eyebrow={pricing.factors.eyebrow}
        title={pricing.factors.title}
        items={pricing.factors.items}
        note={pricing.factors.note}
      />
      <PageCta
        locale={locale}
        title={pricing.cta.title}
        button={pricing.cta.button}
      />
    </>
  );
}
