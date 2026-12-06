import type { Metadata } from "next";

import { CalloutSection } from "@/components/sections/inner/callout-section";
import { StageColumns } from "@/components/sections/inner/stage-columns";
import { PageCta } from "@/components/ui/page-cta";
import { PageHeroSplit } from "@/components/ui/page-hero";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/tenants">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/tenants",
    ...content.tenantsPage.meta,
  });
}

export default async function TenantsPage({
  params,
}: PageProps<"/[lang]/tenants">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { tenantsPage } = getContentFor(locale);

  return (
    <>
      <PageHeroSplit
        eyebrow={tenantsPage.hero.eyebrow}
        title={tenantsPage.hero.title}
        lede={tenantsPage.hero.lede}
        image={tenantsPage.hero.image}
      />
      <StageColumns
        eyebrow={tenantsPage.stages.eyebrow}
        title={tenantsPage.stages.title}
        items={tenantsPage.stages.items}
      />
      <CalloutSection
        eyebrow={tenantsPage.callout.eyebrow}
        title={tenantsPage.callout.title}
        text={tenantsPage.callout.text}
        items={tenantsPage.callout.items}
      />
      <PageCta
        locale={locale}
        title={tenantsPage.cta.title}
        button={tenantsPage.cta.button}
      />
    </>
  );
}
