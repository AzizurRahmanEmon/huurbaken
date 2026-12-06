import type { Metadata, Viewport } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { getContentFor } from "@/content";
import type { Locale } from "@/content/types";
import { requireLocale } from "@/lib/locale";
import { locales } from "@/lib/locales";
import "../globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Huurbaken",
  description:
    "Huurbaken buys rented houses and apartment buildings directly from their owners in the Netherlands.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F3EEE6",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  const locale: Locale = requireLocale(lang);
  const content = getContentFor(locale);

  return (
    <html
      lang={locale}
      className={`${fraunces.variable} ${interTight.variable}`}
    >
      <body id="top">
        <SkipLink label={content.nav.skip} />
        <Header locale={locale} content={content} />
        <main id="main">{children}</main>
        <Footer locale={locale} content={content} />
      </body>
    </html>
  );
}
