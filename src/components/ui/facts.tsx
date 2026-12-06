import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Facts({
  items,
  className,
}: {
  items: { label: string; value: string }[];
  className?: string;
}) {
  return (
    <Reveal as="dl" stagger className={cn("mt-8", className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className="grid gap-1 border-b border-line-strong py-4 first:border-t first:border-t-ink sm:grid-cols-[180px_minmax(0,1fr)] sm:items-baseline sm:gap-6"
        >
          <dt className="text-xs uppercase tracking-[0.12em] text-muted">{item.label}</dt>
          <dd className="font-serif text-xl leading-[1.3]">{item.value}</dd>
        </div>
      ))}
    </Reveal>
  );
}

export function ContactFacts({
  items,
  testLabel,
  className,
}: {
  items: { label: string; value: string; href?: string; test?: boolean }[];
  testLabel: string;
  className?: string;
}) {
  return (
    <Reveal as="dl" stagger className={cn("mt-10", className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className="grid gap-1 border-b border-on-dark-line py-[18px] last:border-b-0"
        >
          <dt className="text-xs uppercase tracking-[0.12em] text-on-dark-faint">
            {item.label}
            {item.test ? (
              <span className="ml-2 inline-block text-[11px] uppercase tracking-[0.08em] text-on-dark-faint">
                {testLabel}
              </span>
            ) : null}
          </dt>
          <dd className="break-words text-[17px] text-on-dark">
            {item.href ? (
              <a
                href={item.href}
                className="underline underline-offset-4 transition-colors hover:text-brick-soft focus-visible:text-brick-soft"
              >
                {item.value}
              </a>
            ) : (
              item.value
            )}
          </dd>
        </div>
      ))}
    </Reveal>
  );
}

export function Rows({
  rows,
  className,
}: {
  rows: { dt: string; dd: ReactNode }[];
  className?: string;
}) {
  return (
    <Reveal as="dl" stagger className={cn("mt-9", className)}>
      {rows.map((row) => (
        <div
          key={row.dt}
          className="grid gap-1.5 border-b border-line-strong py-5 first:border-t first:border-t-ink"
        >
          <dt className="text-xs uppercase tracking-[0.12em] text-faint">{row.dt}</dt>
          <dd className="font-serif text-[clamp(20px,2.2vw,22px)] leading-[1.3]">{row.dd}</dd>
        </div>
      ))}
    </Reveal>
  );
}
