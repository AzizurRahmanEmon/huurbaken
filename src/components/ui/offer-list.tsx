import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const numerals = ["i", "ii", "iii", "iv", "v", "vi"];

export function OfferList({
  items,
  className,
}: {
  items: { k: string; v: string }[];
  className?: string;
}) {
  return (
    <Reveal as="ol" stagger className={cn("", className)}>
      {items.map((item, index) => (
        <li
          key={item.k}
          className="grid grid-cols-[40px_minmax(0,1fr)] gap-3 border-b border-line-strong py-6 last:border-b-0"
        >
          <span aria-hidden="true" className="font-serif text-lg leading-normal text-brick">
            {numerals[index] ?? index + 1}
          </span>
          <div>
            <p className="font-serif text-2xl leading-[1.2]">{item.k}</p>
            <p className="mt-1.5 max-w-[34em] text-muted">{item.v}</p>
          </div>
        </li>
      ))}
    </Reveal>
  );
}
