import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function PairLists({
  pairs,
  dark,
  className,
}: {
  pairs: { title: string; items: string[] }[];
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      as="div"
      stagger
      className={cn("mt-11 grid gap-9 sm:grid-cols-2 sm:gap-12", className)}
    >
      {pairs.map((pair) => (
        <div key={pair.title}>
          <h3
            className={cn(
              "flex min-h-[2.4em] items-end border-b pb-3.5 font-serif text-2xl font-medium leading-[1.2]",
              dark ? "border-paper" : "border-ink",
            )}
          >
            {pair.title}
          </h3>
          <ul>
            {pair.items.map((item) => (
              <li
                key={item}
                className={cn(
                  "border-b py-4 last:border-b-0",
                  dark ? "border-on-dark-line text-on-dark-muted" : "border-line text-muted",
                )}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Reveal>
  );
}
