import type { ComponentPropsWithoutRef } from "react";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  dark?: boolean;
  ruleTop?: boolean;
  reveal?: boolean;
};

export function Section({
  className,
  dark,
  ruleTop,
  reveal = true,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "py-16 sm:py-20 md:py-24 lg:py-[120px]",
        dark && "bg-ink text-on-dark",
        ruleTop && "border-t border-line-strong",
        className,
      )}
      {...props}
    >
      {reveal ? <Reveal className="w-full">{children}</Reveal> : children}
    </section>
  );
}
