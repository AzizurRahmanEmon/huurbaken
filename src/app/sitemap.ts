import type { MetadataRoute } from "next";

import { site } from "@/data/site";
import { PROPERTY_SLUGS, propertyPath } from "@/data/property-slugs";
import { locales } from "@/lib/locales";

const STATIC_PAGE_PATHS = [
  "",
  "/about",
  "/contact",
  "/faq",
  "/pricing",
  "/privacy",
  "/process",
  "/tenants",
  "/terms",
  "/thank-you",
  "/what-we-buy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...STATIC_PAGE_PATHS, ...PROPERTY_SLUGS.map(propertyPath)];

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${site.url}/${locale}${path}`,
    })),
  );
}
