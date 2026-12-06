import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { HeadingBlock } from "./heading-block";

export function SectionHeading({
  eyebrow,
  title,
  titleId,
  dark,
  className,
  titleClassName,
}: {
  eyebrow: string;
  title: string;
  titleId?: string;
  dark?: boolean;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={cn("mb-12 lg:mb-16", className)}>
      <HeadingBlock
        eyebrow={eyebrow}
        title={title}
        id={titleId}
        dark={dark}
        titleClassName={titleClassName}
      />
    </div>
  );
}

export function SectionHeadingBlock({
  eyebrow,
  title,
  titleId,
  dark,
  className,
  titleClassName,
  children,
}: {
  eyebrow: string;
  title: string;
  titleId?: string;
  dark?: boolean;
  className?: string;
  titleClassName?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("grid gap-6", className)}>
      <HeadingBlock
        eyebrow={eyebrow}
        title={title}
        id={titleId}
        dark={dark}
        titleClassName={titleClassName}
      />
      {children}
    </div>
  );
}
