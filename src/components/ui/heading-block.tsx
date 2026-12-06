import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Eyebrow } from "./eyebrow";

export function HeadingBlock({
  eyebrow,
  title,
  id,
  dark,
  className,
  titleClassName,
}: {
  eyebrow: string;
  title: ReactNode;
  id?: string;
  dark?: boolean;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={cn("grid gap-[18px]", className)}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      {typeof title === "string" ? (
        <h2
          id={id}
          className={cn(
            "max-w-[15em] text-balance font-serif text-[clamp(32px,4.2vw,46px)] font-medium leading-[1.08] tracking-[-0.02em]",
            titleClassName,
          )}
        >
          {title}
        </h2>
      ) : (
        <div
          id={id}
          className={cn(
            "font-serif text-[clamp(32px,4.2vw,46px)] font-medium leading-[1.08] tracking-[-0.02em]",
            titleClassName,
          )}
        >
          {title}
        </div>
      )}
    </div>
  );
}
