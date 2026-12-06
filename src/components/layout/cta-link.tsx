"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ArrowIcon } from "@/components/ui/arrow-icon";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/content/types";

export function CtaLink({
  locale,
  label,
  variant,
  size,
  className,
}: {
  locale: Locale;
  label: string;
  variant?: "header" | "footer" | "mobile";
  size?: "md" | "sm";
  className?: string;
}) {
  const pathname = usePathname();
  const samePage = pathname === `/${locale}` || pathname === `/${locale}/contact`;
  const href = samePage ? "#contact" : `/${locale}/contact`;

  if (variant === "footer") {
    return (
      <Link
        href={href}
        className={cn(
          "group mt-7 inline-flex items-center gap-3 border-b border-paper pb-1.5 text-paper no-underline transition-[gap] duration-[400ms] ease-soft hover:gap-[18px] focus-visible:gap-[18px]",
          className,
        )}
      >
        {label}
        <ArrowIcon />
      </Link>
    );
  }

  return (
    <ButtonLink
      href={href}
      variant="brick"
      size={size ?? "md"}
      dark={variant === "mobile"}
      className={cn(variant === "mobile" && "mt-6 justify-center font-sans text-[15px]", className)}
    >
      {label}
      <ArrowIcon />
    </ButtonLink>
  );
}
