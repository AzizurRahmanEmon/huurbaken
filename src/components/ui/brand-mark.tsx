import { cn } from "@/lib/utils";

type BrandMarkProps = {
  tone?: "default" | "footer";
  className?: string;
};

export function BrandMark({ tone = "default", className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 20 14"
      aria-hidden="true"
      focusable="false"
      className={cn("h-[18px] w-[26px] shrink-0", className)}
    >
      <rect width="14" height="6" fill={tone === "footer" ? "#D98A6E" : "#9A4A32"} />
      <rect
        x="6"
        y="8"
        width="14"
        height="6"
        fill={tone === "footer" ? "#F3EEE6" : "#1B1A17"}
      />
    </svg>
  );
}
