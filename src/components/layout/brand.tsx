import Image from "next/image";
import Link from "next/link";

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
        "flex min-w-0 items-center no-underline transition-opacity duration-200 hover:opacity-80 focus-visible:opacity-80"
      }
    >
      <Image
        src="/huurbaken-logo.svg"
        alt=""
        width={220}
        height={44}
        className="h-8 w-auto"
      />
    </Link>
  );
}
