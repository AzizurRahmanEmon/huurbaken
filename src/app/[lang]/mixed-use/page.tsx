import type { Metadata } from "next";

import { PropertyDetail } from "@/components/sections/inner/property-detail";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/mixed-use">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/mixed-use",
    ...content.detailPages.mixedUse.meta,
  });
}

export default async function MixedUsePage({
  params,
}: PageProps<"/[lang]/mixed-use">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { mixedUse } = getContentFor(locale).detailPages;

  return <PropertyDetail locale={locale} detail={mixedUse} />;
}
