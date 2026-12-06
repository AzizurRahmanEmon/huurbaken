"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import type { Locale } from "@/content/types";

export function LocaleSwitch({
  locale,
  label,
  className,
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const rest = pathname.replace(/^\/(en|nl)(?=\/|$)/, "");

  return (
    <span aria-label={label} className={cn("hidden text-[13px] text-faint xl:block", className)}>
      <Link
        href={`/en${rest}`}
        hrefLang="en"
        lang="en"
        aria-current={locale === "en" ? "true" : undefined}
        className={cn(
          "transition-colors hover:text-ink focus-visible:text-ink",
          locale === "en" && "font-semibold text-ink",
        )}
      >
        EN
      </Link>
      <span aria-hidden="true"> / </span>
      <Link
        href={`/nl${rest}`}
        hrefLang="nl"
        lang="nl"
        aria-current={locale === "nl" ? "true" : undefined}
        className={cn(
          "transition-colors hover:text-ink focus-visible:text-ink",
          locale === "nl" && "font-semibold text-ink",
        )}
      >
        NL
      </Link>
    </span>
  );
}
