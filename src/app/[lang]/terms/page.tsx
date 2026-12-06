import type { Metadata } from "next";

import { LegalPage } from "@/components/sections/inner/legal-page";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/terms",
    ...content.terms.meta,
  });
}

export default async function TermsPage({
  params,
}: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { terms } = getContentFor(locale);

  return (
    <LegalPage
      eyebrow={terms.eyebrow}
      title={terms.title}
      updated={terms.updated}
      navLabel={terms.navLabel}
      sections={terms.sections}
    />
  );
}
