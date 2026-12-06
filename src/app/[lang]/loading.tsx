import { BrandMark } from "@/components/ui/brand-mark";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      aria-busy="true"
      className="grid min-h-[65svh] place-items-center px-5"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-center gap-3 font-serif text-2xl font-medium text-ink">
          <BrandMark />
          <span>Huurbaken</span>
        </div>
        <span
          aria-hidden="true"
          className="size-8 animate-spin rounded-full border-2 border-line border-t-brick motion-reduce:animate-none"
        />
      </div>
    </div>
  );
}
