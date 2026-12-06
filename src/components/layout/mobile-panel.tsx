"use client";

import { useEffect, useRef } from "react";

import { CtaLink } from "@/components/layout/cta-link";
import { LocaleSwitch } from "@/components/layout/locale-switch";
import { NavLinks } from "@/components/layout/nav-links";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/ui-store";
import type { Locale } from "@/content/types";

type MobilePanelProps = {
  locale: Locale;
  items: { href: string; label: string }[];
  cta: string;
  label: string;
  languageLabel: string;
};

export function MobilePanel({
  locale,
  items,
  cta,
  label,
  languageLabel,
}: MobilePanelProps) {
  const open = useUiStore((state) => state.mobileOpen);
  const close = useUiStore((state) => state.closeMobile);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    document.body.style.overflow = "hidden";
    const firstLink = panelRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        document.getElementById("menu-btn")?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1280px)");
    const onChange = () => {
      if (query.matches) {
        close();
      }
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [close]);

  return (
    <div
      ref={panelRef}
      id="mobile-panel"
      inert={!open}
      className={cn(
        "absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-b border-line-strong bg-paper transition-[opacity,transform,visibility] duration-[450ms] ease-soft sm:max-h-[calc(100dvh-68px)] md:max-h-[calc(100dvh-72px)] xl:hidden",
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
      )}
    >
      <nav aria-label={label} className="flex flex-col px-5 pb-7 pt-2 sm:px-7 md:px-8">
        <NavLinks locale={locale} items={items} variant="mobile" />
        <CtaLink locale={locale} label={cta} variant="mobile" />
        <LocaleSwitch
          locale={locale}
          label={languageLabel}
          className="mt-6 block text-sm"
        />
      </nav>
    </div>
  );
}
