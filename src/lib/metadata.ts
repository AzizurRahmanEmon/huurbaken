import type { Metadata } from "next";

import { site } from "@/data/site";
import type { Locale } from "@/content/types";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;

type PageMetadataInput = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
};

export function pageMetadata({
  locale,
  path,
  title,
  description,
  noindex,
}: PageMetadataInput): Metadata {
  const canonical = `${baseUrl}/${locale}${path}`;

  return {
    metadataBase: new URL(baseUrl),
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: {
        en: `${baseUrl}/en${path}`,
        nl: `${baseUrl}/nl${path}`,
        "x-default": `${baseUrl}/en${path}`,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: site.name,
      locale: locale === "nl" ? "nl_NL" : "en_GB",
      title,
      description,
      images: [{ url: "/images/hero-street-overcast.jpg", width: 1280, height: 720 }],
    },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
