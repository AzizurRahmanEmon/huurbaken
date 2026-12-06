"use client";

import { useCallback, useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

type RevealTag = "div" | "section" | "figure" | "ul" | "ol" | "dl";
type Direction = "up" | "left" | "right" | "none";

type RevealProps = {
  as?: RevealTag;
  delay?: number;
  direction?: Direction;
  className?: string;
  children: ReactNode;
  stagger?: boolean;
  animateOnLoad?: boolean;
  id?: string;
};

type RevealStyle = CSSProperties & {
  "--reveal-delay": string;
  "--reveal-x": string;
  "--reveal-y": string;
};

export function Reveal({
  as,
  delay = 0,
  direction = "up",
  className,
  children,
  stagger = false,
  animateOnLoad = false,
  id,
}: RevealProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const setElementRef = useCallback((element: HTMLElement | null) => {
    elementRef.current = element;
  }, []);
  const Element = as ?? "div";

  useEffect(() => {
    const element = elementRef.current;

    if (
      animateOnLoad ||
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) {
          return;
        }

        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          element.dataset.revealState = "visible";
          observer.disconnect();
        } else if (
          !entry.isIntersecting &&
          element.dataset.revealState === undefined
        ) {
          element.dataset.revealState = "hidden";
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [animateOnLoad]);

  const revealStyle: RevealStyle = {
    "--reveal-delay": `${Math.max(0, delay)}ms`,
    "--reveal-x":
      direction === "left" ? "-20px" : direction === "right" ? "20px" : "0px",
    "--reveal-y": direction === "up" ? "20px" : "0px",
  };

  return (
    <Element
      ref={setElementRef}
      id={id}
      className={cn("reveal", className)}
      data-reveal-stagger={stagger ? "true" : undefined}
      data-reveal-on-load={animateOnLoad ? "true" : undefined}
      style={revealStyle}
    >
      {children}
    </Element>
  );
}
