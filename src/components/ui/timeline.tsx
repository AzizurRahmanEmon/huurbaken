import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export type TimelineStep = {
  title: string;
  text: string;
  details?: { label: string; text: string }[];
};

export function Timeline({ steps, className }: { steps: TimelineStep[]; className?: string }) {
  return (
    <Reveal as="ol" stagger className={cn("grid gap-12", className)}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={cn(
            "relative grid grid-cols-[44px_minmax(0,1fr)] gap-[22px]",
            "[&:not(:last-child)]:after:absolute [&:not(:last-child)]:after:left-[21px] [&:not(:last-child)]:after:top-12 [&:not(:last-child)]:after:-bottom-12 [&:not(:last-child)]:after:w-px [&:not(:last-child)]:after:bg-line-strong",
          )}
        >
          <span
            aria-hidden="true"
            className="relative z-[1] grid size-11 place-items-center border border-brick bg-paper font-serif text-lg text-brick"
          >
            {index + 1}
          </span>
          <div>
            <h3 className="mt-1 font-serif text-[clamp(22px,2.6vw,26px)] font-medium leading-[1.2]">
              {step.title}
            </h3>
            <p className="mt-2.5 max-w-[30em] text-muted">{step.text}</p>

            {step.details ? (
              <dl className="mt-6 border-t border-line-strong">
                {step.details.map((detail) => (
                  <div
                    key={detail.label}
                    className="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-baseline sm:gap-5"
                  >
                    <dt className="text-xs uppercase tracking-[0.12em] text-brick">
                      {detail.label}
                    </dt>
                    <dd className="text-muted">{detail.text}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </li>
      ))}
    </Reveal>
  );
}
