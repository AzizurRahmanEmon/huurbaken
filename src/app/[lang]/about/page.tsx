import type { Metadata } from "next";

import { IntroSplit } from "@/components/sections/inner/intro-split";
import { PrincipleCards } from "@/components/sections/inner/principle-cards";
import { Band } from "@/components/ui/band";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const content = getContentFor(locale);

  return pageMetadata({
    locale,
    path: "/about",
    ...content.about.meta,
  });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  const locale = requireLocale(lang);
  const { about } = getContentFor(locale);

  return (
    <>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        lede={about.hero.lede}
      />
      <Band image={about.band} />
      <IntroSplit
        eyebrow={about.intro.eyebrow}
        title={about.intro.title}
        lede={about.intro.lede}
        items={about.intro.items}
      />
      <PrincipleCards
        eyebrow={about.principles.eyebrow}
        title={about.principles.title}
        items={about.principles.items}
      />
      <PageCta
        locale={locale}
        title={about.cta.title}
        button={about.cta.button}
      />
    </>
  );
}
