import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  dark?: boolean;
  ruleTop?: boolean;
};

export function Section({ className, dark, ruleTop, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "py-16 sm:py-20 md:py-24 lg:py-[120px]",
        dark && "bg-ink text-on-dark",
        ruleTop && "border-t border-line-strong",
        className,
      )}
      {...props}
    />
  );
}
