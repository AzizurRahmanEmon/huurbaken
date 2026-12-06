import type { Metadata } from "next";

import { PropertyDetail } from "@/components/sections/inner/property-detail";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/single-houses">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/single-houses",
    ...content.detailPages.singleHouses.meta,
  });
}

export default async function SingleHousesPage({
  params,
}: PageProps<"/[lang]/single-houses">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { singleHouses } = getContentFor(locale).detailPages;

  return <PropertyDetail locale={locale} detail={singleHouses} />;
}
