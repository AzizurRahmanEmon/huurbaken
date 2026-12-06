"use client";

import { useUiStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";

export function MenuButton({
  openLabel,
  closeLabel,
}: {
  openLabel: string;
  closeLabel: string;
}) {
  const open = useUiStore((state) => state.mobileOpen);
  const toggle = useUiStore((state) => state.toggleMobile);

  return (
    <button
      id="menu-btn"
      type="button"
      aria-expanded={open}
      aria-controls="mobile-panel"
      aria-label={open ? closeLabel : openLabel}
      onClick={toggle}
      className="relative -mr-2.5 h-11 w-11 text-ink transition-colors duration-200 hover:text-brick focus-visible:text-brick xl:hidden"
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-[11px] top-4 h-[1.5px] w-[22px] bg-current transition-transform duration-[350ms] ease-soft",
          open && "translate-y-[4.5px] rotate-45",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-[11px] top-[25px] h-[1.5px] w-[22px] bg-current transition-transform duration-[350ms] ease-soft",
          open && "-translate-y-[4.5px] -rotate-45",
        )}
      />
    </button>
  );
}
