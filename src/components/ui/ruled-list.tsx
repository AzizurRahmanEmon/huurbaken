import { cn } from "@/lib/utils";

export function RuledList({
  items,
  dark,
  className,
}: {
  items: { k: string; v: string }[];
  dark?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("", className)}>
      {items.map((item) => (
        <li
          key={item.k}
          className={cn(
            "grid gap-2 border-b py-[26px] last:border-b-0",
            dark ? "border-on-dark-line" : "border-line-strong",
          )}
        >
          <span className="font-serif text-2xl leading-[1.2]">{item.k}</span>
          <span className={cn("max-w-[34em]", dark ? "text-on-dark-muted" : "text-muted")}>
            {item.v}
          </span>
        </li>
      ))}
    </ul>
  );
}
