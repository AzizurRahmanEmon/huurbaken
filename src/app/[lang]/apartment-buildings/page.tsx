import type { Metadata } from "next";

import { PropertyDetail } from "@/components/sections/inner/property-detail";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/apartment-buildings">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/apartment-buildings",
    ...content.detailPages.apartmentBuildings.meta,
  });
}

export default async function ApartmentBuildingsPage({
  params,
}: PageProps<"/[lang]/apartment-buildings">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { apartmentBuildings } = getContentFor(locale).detailPages;

  return <PropertyDetail locale={locale} detail={apartmentBuildings} />;
}
