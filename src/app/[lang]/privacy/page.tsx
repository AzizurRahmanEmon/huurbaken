import type { Metadata } from "next";

import { LegalPage } from "@/components/sections/inner/legal-page";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/privacy",
    ...content.privacy.meta,
  });
}

export default async function PrivacyPage({
  params,
}: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { privacy } = getContentFor(locale);

  return (
    <LegalPage
      eyebrow={privacy.eyebrow}
      title={privacy.title}
      updated={privacy.updated}
      navLabel={privacy.navLabel}
      sections={privacy.sections}
    />
  );
}
