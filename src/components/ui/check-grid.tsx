import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export function CheckGrid({
  items,
  className,
}: {
  items: { title: string; text: string }[];
  className?: string;
}) {
  return (
    <Reveal
      as="div"
      stagger
      className={cn("grid border-t border-ink lg:grid-cols-2 lg:gap-x-[72px]", className)}
    >
      {items.map((item, index) => (
        <article
          key={item.title}
          className="border-b border-line-strong py-9"
        >
          <span className="font-serif text-lg text-brick">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 font-serif text-[clamp(24px,2.6vw,28px)] font-medium leading-[1.15]">
            {item.title}
          </h3>
          <p className="mt-3 max-w-[34em] text-muted">{item.text}</p>
        </article>
      ))}
    </Reveal>
  );
}
