import Link from "next/link";

import { BrandMark } from "@/components/ui/brand-mark";
import type { Locale } from "@/content/types";

export function Brand({
  locale,
  label,
  className,
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={`/${locale}`}
      aria-label={label}
      className={
        className ??
        "flex min-w-0 items-center gap-3 font-serif text-xl font-medium no-underline"
      }
    >
      <BrandMark />
      <span>Huurbaken</span>
    </Link>
  );
}
