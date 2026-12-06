"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { localizedHref } from "@/lib/locale";
import { useUiStore } from "@/store/ui-store";
import type { Locale } from "@/content/types";

type NavItem = { href: string; label: string };

export function NavLinks({
  locale,
  items,
  variant,
}: {
  locale: Locale;
  items: NavItem[];
  variant: "desktop" | "mobile";
}) {
  const pathname = usePathname();
  const closeMobile = useUiStore((state) => state.closeMobile);

  return (
    <>
      {items.map((item) => {
        const href = localizedHref(locale, item.href);
        const active = pathname === href;

        return (
          <Link
            key={item.href}
            href={href}
            aria-current={active ? "page" : undefined}
            onClick={variant === "mobile" ? closeMobile : undefined}
            className={cn(
              variant === "desktop"
                ? "border-b border-transparent py-1 transition-colors hover:border-brick hover:text-brick focus-visible:border-brick focus-visible:text-brick"
                : "flex min-h-[60px] items-center justify-between border-b border-line font-serif text-[26px] no-underline transition-colors duration-200 hover:text-brick focus-visible:text-brick",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}
