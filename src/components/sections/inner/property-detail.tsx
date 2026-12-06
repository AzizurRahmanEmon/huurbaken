import { ChecksSection } from "@/components/sections/inner/checks";
import { StorySection } from "@/components/sections/inner/story";
import { PageCta } from "@/components/ui/page-cta";
import { PageHeroSplit } from "@/components/ui/page-hero";
import type { Locale, SiteContent } from "@/content/types";

type DetailContent = SiteContent["detailPages"]["singleHouses"];

export function PropertyDetail({
  locale,
  detail,
}: {
  locale: Locale;
  detail: DetailContent;
}) {
  return (
    <>
      <PageHeroSplit
        eyebrow={detail.hero.eyebrow}
        title={detail.hero.title}
        lede={detail.hero.lede}
        facts={detail.hero.facts}
        image={detail.hero.image}
      />
      <ChecksSection {...detail.checks} />
      <StorySection
        eyebrow={detail.story.eyebrow}
        title={detail.story.title}
        paragraphs={detail.story.paragraphs}
        image={detail.story.image}
      />
      <PageCta
        locale={locale}
        title={detail.cta.title}
        button={detail.cta.button}
      />
    </>
  );
}
