import type { Metadata } from "next";

import { PropertyDetail } from "@/components/sections/inner/property-detail";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/portfolios">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/portfolios",
    ...content.detailPages.portfolios.meta,
  });
}

export default async function PortfoliosPage({
  params,
}: PageProps<"/[lang]/portfolios">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { portfolios } = getContentFor(locale).detailPages;

  return <PropertyDetail locale={locale} detail={portfolios} />;
}
