import type { Metadata } from "next";

import { FaqGroups } from "@/components/sections/inner/faq-groups";
import { PageCta } from "@/components/ui/page-cta";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/faq">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/faq",
    ...content.faqPage.meta,
  });
}

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { faqPage } = getContentFor(locale);

  return (
    <>
      <FaqGroups
        eyebrow={faqPage.eyebrow}
        title={faqPage.title}
        lede={faqPage.lede}
        navLabel={faqPage.navLabel}
        groups={faqPage.groups}
      />
      <PageCta
        locale={locale}
        title={faqPage.cta.title}
        button={faqPage.cta.button}
      />
    </>
  );
}
