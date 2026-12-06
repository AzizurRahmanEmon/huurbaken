import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

type Variant = "ink" | "brick";
type Size = "md" | "sm";

const base =
  "group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden text-center font-medium transition-[transform,color,background-color,border-color] duration-300 ease-out hover:-translate-y-0.5 focus-visible:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none disabled:cursor-wait disabled:opacity-80 disabled:hover:translate-y-0";

const sizes: Record<Size, string> = {
  md: "min-h-[52px] px-6 py-3.5 text-[15px]",
  sm: "min-h-[42px] px-[18px] py-2.5 text-sm",
};

function buttonClass({
  variant,
  size,
  block,
  dark,
  className,
}: {
  variant: Variant;
  size: Size;
  block?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return cn(
    base,
    sizes[size],
    variant === "ink" ? "bg-ink text-paper" : "bg-brick text-paper",
    block && "w-full",
    dark && variant === "brick" && "hover:text-ink focus-visible:text-ink",
    className,
  );
}

function Fill({ variant, dark }: { variant: Variant; dark?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-500 ease-soft group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:group-hover:scale-x-0 motion-reduce:group-focus-visible:scale-x-0",
        variant === "brick" ? (dark ? "bg-paper" : "bg-ink") : "bg-brick",
      )}
    />
  );
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: Variant;
  size?: Size;
  block?: boolean;
  dark?: boolean;
};

export function Button({
  variant = "ink",
  size = "md",
  block,
  dark,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={buttonClass({ variant, size, block, dark, className })} {...props}>
      <Fill variant={variant} dark={dark} />
      {children}
    </button>
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  block?: boolean;
  dark?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: ComponentPropsWithoutRef<typeof Link>["onClick"];
  "aria-label"?: string;
};

export function ButtonLink({
  href,
  variant = "ink",
  size = "md",
  block,
  dark,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={buttonClass({ variant, size, block, dark, className })}
      {...props}
    >
      <Fill variant={variant} dark={dark} />
      {children}
    </Link>
  );
}
