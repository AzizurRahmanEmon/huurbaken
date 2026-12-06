import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const variants = {
  why: "lg:grid-cols-[4fr_7fr] lg:items-start lg:gap-28",
  how: "lg:grid-cols-[5fr_6fr] lg:gap-28",
  buy: "lg:grid-cols-2 lg:gap-24",
  tenants: "lg:grid-cols-[5fr_6fr] lg:gap-24",
  offer: "lg:grid-cols-[4fr_7fr] lg:items-start lg:gap-28",
  case: "lg:grid-cols-[5fr_6fr] lg:items-start lg:gap-28",
  team: "lg:grid-cols-[5fr_6fr] lg:items-start lg:gap-28",
  faq: "lg:grid-cols-[4fr_7fr] lg:items-start lg:gap-28",
  contact: "lg:grid-cols-[5fr_6fr] lg:items-start lg:gap-28",
  plain: "lg:grid-cols-2 lg:gap-24",
} as const;

export type SplitVariant = keyof typeof variants;

export function Split({
  variant = "plain",
  className,
  children,
}: {
  variant?: SplitVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("grid gap-10 sm:gap-12 lg:gap-16 [&>*]:min-w-0", variants[variant], className)}>
      {children}
    </div>
  );
}
