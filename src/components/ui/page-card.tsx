import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { ArrowIcon } from "./arrow-icon";

type PageCardProps = {
  n?: string;
  title: string;
  children: ReactNode;
  href?: string;
  image?: { src: string; alt: string };
  more?: string;
  heading?: "h2" | "h3";
  className?: string;
};

export function PageCard({
  n,
  title,
  children,
  href,
  image,
  more,
  heading = "h3",
  className,
}: PageCardProps) {
  const Heading = heading;

  const body = (
    <>
      {image ? (
        <span className="mb-[22px] block overflow-hidden">
          <Image
            src={image.src}
            alt={image.alt}
            width={960}
            height={720}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[4/3] w-full transition-transform duration-1000 ease-soft group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
          />
        </span>
      ) : null}
      {n ? (
        <span className="block text-xs uppercase tracking-[0.14em] text-brick">{n}</span>
      ) : null}
      <Heading
        className={cn(
          "mt-2.5 font-serif text-[clamp(26px,3vw,34px)] font-medium leading-[1.12] transition-colors duration-300",
          href && "group-hover:text-brick group-focus-visible:text-brick",
        )}
      >
        {title}
      </Heading>
      <p className="mt-2.5 max-w-[34em] text-muted">{children}</p>
      {href && more ? (
        <span className="mt-[18px] inline-flex items-center gap-2.5 text-sm font-medium text-brick">
          {more}
          <ArrowIcon />
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn("group block border-t border-ink pt-[22px] text-inherit no-underline", className)}
      >
        {body}
      </Link>
    );
  }

  return (
    <article className={cn("border-t border-ink pt-[22px]", className)}>{body}</article>
  );
}
