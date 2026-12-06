import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/contact-section";
import { HomeBuy } from "@/components/sections/home/buy";
import { HomeCase } from "@/components/sections/home/case";
import { HomeFaq } from "@/components/sections/home/faq";
import { HomeHero } from "@/components/sections/home/hero";
import { HomeHow } from "@/components/sections/home/how";
import { HomeOffer } from "@/components/sections/home/offer";
import { HomeTeam } from "@/components/sections/home/team";
import { HomeTenants } from "@/components/sections/home/tenants";
import { HomeWhy } from "@/components/sections/home/why";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { buildHomeStructuredData } from "@/lib/structured-data";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "",
    title: content.home.meta.title,
    description: content.home.meta.description,
  });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);
  const structuredData = buildHomeStructuredData(content, locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <HomeHero content={content.home.hero} />
      <HomeWhy content={content.home.why} />
      <HomeHow content={content.home.how} />
      <HomeBuy locale={locale} content={content.home.buy} />
      <HomeTenants content={content.home.tenants} />
      <HomeOffer content={content.home.offer} />
      <HomeCase content={content.home.case} />
      <HomeTeam content={content.home.team} testLabel={content.common.testData} />
      <HomeFaq content={content.home.faq} />
      <ContactSection
        locale={locale}
        content={content.home.contact}
        testLabel={content.common.testData}
        optionalLabel={content.common.optional}
      />
    </>
  );
}
