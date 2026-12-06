import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PageTitle({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <h1
      id={id}
      className={cn(
        "max-w-[15em] text-balance font-serif text-[clamp(44px,7.5vw,84px)] font-medium leading-[1.02] tracking-[-0.03em]",
        className,
      )}
    >
      {children}
    </h1>
  );
}

export function Lede({
  children,
  dark,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "max-w-[34em] text-[17px] lg:text-lg",
        dark ? "text-on-dark-muted" : "text-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}
