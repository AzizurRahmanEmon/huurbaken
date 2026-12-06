import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1200px] px-5 sm:px-7 md:px-8 2xl:max-w-[1280px]",
        className,
      )}
      {...props}
    />
  );
}
