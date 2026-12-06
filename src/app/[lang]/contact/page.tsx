import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/contact-section";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/contact",
    ...content.contactPage.meta,
  });
}

export default async function ContactPage({
  params,
}: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return (
    <ContactSection
      locale={locale}
      content={content.contactPage.contact}
      testLabel={content.common.testData}
      optionalLabel={content.common.optional}
      page
    />
  );
}
