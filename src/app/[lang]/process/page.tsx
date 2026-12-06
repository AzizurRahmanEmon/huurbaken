import type { Metadata } from "next";

import { DecisionsSection } from "@/components/sections/inner/decisions";
import { ProcessStages } from "@/components/sections/inner/process-stages";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/process">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/process",
    ...content.process.meta,
  });
}

export default async function ProcessPage({
  params,
}: PageProps<"/[lang]/process">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { process } = getContentFor(locale);

  return (
    <>
      <PageHero
        eyebrow={process.hero.eyebrow}
        title={process.hero.title}
        lede={process.hero.lede}
      />
      <ProcessStages
        eyebrow={process.stages.eyebrow}
        title={process.stages.title}
        weDo={process.stages.weDo}
        youDecide={process.stages.youDecide}
        steps={process.stages.steps}
        image={process.stages.image}
      />
      <DecisionsSection
        eyebrow={process.decisions.eyebrow}
        title={process.decisions.title}
        lede={process.decisions.lede}
        items={process.decisions.items}
        image={process.decisions.image}
      />
      <PageCta
        locale={locale}
        title={process.cta.title}
        button={process.cta.button}
      />
    </>
  );
}
