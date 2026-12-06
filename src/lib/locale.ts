import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/lib/locales";

export function requireLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}

export function localizedHref(locale: Locale, href: string): string {
  if (href.startsWith("#")) {
    return href;
  }

  if (href === "/") {
    return `/${locale}`;
  }

  return `/${locale}${href}`;
}
