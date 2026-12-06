import type { Metadata } from "next";

import { ThankYou } from "@/components/sections/inner/thank-you";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/thank-you">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/thank-you",
    ...content.thankYou.meta,
    noindex: true,
  });
}

export default async function ThankYouPage({
  params,
}: PageProps<"/[lang]/thank-you">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { thankYou } = getContentFor(locale);

  return (
    <ThankYou
      locale={locale}
      title={thankYou.title}
      lede={thankYou.lede}
      steps={thankYou.steps}
      links={thankYou.links}
    />
  );
}
