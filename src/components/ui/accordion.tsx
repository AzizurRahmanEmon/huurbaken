import { Reveal } from "@/components/ui/reveal";

export function FaqList({
  items,
  className,
}: {
  items: { q: string; a: string }[];
  className?: string;
}) {
  return (
    <Reveal as="div" stagger className={className}>
      {items.map((item) => (
        <details
          key={item.q}
          className="group border-b border-line-strong first:border-t first:border-t-ink last:border-b-0"
        >
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-5 py-[22px] font-serif text-[clamp(20px,2.2vw,24px)] leading-[1.25] transition-colors duration-200 hover:text-brick focus-visible:text-brick [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <span
              aria-hidden="true"
              className="shrink-0 font-sans text-[26px] font-light leading-none text-brick transition-transform duration-[350ms] ease-soft group-open:rotate-45 motion-reduce:transition-none"
            >
              +
            </span>
          </summary>
          <p className="max-w-[36em] pb-6 text-muted">{item.a}</p>
        </details>
      ))}
    </Reveal>
  );
}
