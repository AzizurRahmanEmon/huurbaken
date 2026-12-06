import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Container } from "./container";

export function AsideLayout({
  aside,
  children,
  legal,
}: {
  aside: ReactNode;
  children: ReactNode;
  legal?: boolean;
}) {
  return (
    <Container
      className={cn(
        "grid gap-12 lg:items-start lg:gap-28",
        legal ? "lg:grid-cols-[3fr_8fr]" : "lg:grid-cols-[4fr_7fr]",
      )}
    >
      <aside className="min-w-0 lg:sticky lg:top-[112px]">{aside}</aside>
      <div className="min-w-0">{children}</div>
    </Container>
  );
}

export function AsideNav({
  items,
  label,
}: {
  items: { id: string; label: string }[];
  label: string;
}) {
  return (
    <nav aria-label={label} className="mt-8 flex flex-col border-t border-ink">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className="border-b border-line-strong py-3 text-[15px] text-muted no-underline transition-[color,padding-left] duration-300 ease-soft hover:pl-2 hover:text-brick focus-visible:pl-2 focus-visible:text-brick"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
