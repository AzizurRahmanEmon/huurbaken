import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PropertyDetail } from "@/components/sections/inner/property-detail";
import { propertyPages, type PropertyPageContent } from "@/data/property-pages";
import {
  isPropertySlug,
  PROPERTY_SLUGS,
  propertyPath,
  type PropertySlug,
} from "@/data/property-slugs";
import type { Locale } from "@/lib/locales";
import { pageMetadata } from "@/lib/metadata";
import { requireLocale } from "@/lib/locale";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROPERTY_SLUGS.map((slug) => ({ slug }));
}

function getPropertyPage(
  locale: Locale,
  slug: string,
): { slug: PropertySlug; content: PropertyPageContent } {
  if (!isPropertySlug(slug)) {
    notFound();
  }

  return { slug, content: propertyPages[locale][slug] };
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/property/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = requireLocale(lang);
  const propertyPage = getPropertyPage(locale, slug);

  return pageMetadata({
    locale,
    path: propertyPath(propertyPage.slug),
    ...propertyPage.content.meta,
  });
}

export default async function PropertyPage({
  params,
}: PageProps<"/[lang]/property/[slug]">) {
  const { lang, slug } = await params;
  const locale = requireLocale(lang);
  const { content } = getPropertyPage(locale, slug);

  return <PropertyDetail locale={locale} detail={content} />;
}
