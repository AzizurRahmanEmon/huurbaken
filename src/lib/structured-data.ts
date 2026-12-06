import { site } from "@/data/site";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/lib/locales";

export type StructuredData = Record<string, unknown>;

export function buildHomeStructuredData(
  content: SiteContent,
  locale: Locale,
): StructuredData {
  const url = `${site.url}/${locale}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: site.name,
        legalName: `${site.legalName} (${content.common.testData})`,
        url,
        email: site.email,
        telephone: site.phone,
        description: content.footer.sub,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          postalCode: site.address.postalCode,
          addressLocality: site.address.city,
          addressCountry: "NL",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: site.name,
        inLanguage: locale,
        publisher: { "@id": `${url}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: content.home.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
