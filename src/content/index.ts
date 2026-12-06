import { en } from "./en";
import { nl } from "./nl";
import type { SiteContent } from "./types";
import type { Locale } from "@/lib/locales";

const dictionaries: Record<Locale, SiteContent> = { en, nl };

export function getContentFor(locale: Locale): SiteContent {
  return dictionaries[locale];
}
