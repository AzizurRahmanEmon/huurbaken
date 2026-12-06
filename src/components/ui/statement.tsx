type StatementContent = {
  tag: string;
  lineLabel: string;
  amountLabel: string;
  lines: { label: string; note: string; value: string }[];
  foot: string;
  caption: string;
};

export function Statement({
  content,
  className,
}: {
  content: StatementContent;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="border border-line-strong bg-white/45 p-7 shadow-[0_40px_70px_-50px_rgba(27,26,23,0.45)] sm:p-11">
        <span className="mb-[22px] inline-block text-xs uppercase tracking-[0.14em] text-brick">
          {content.tag}
        </span>

        <div className="flex justify-between gap-4 border-b border-ink pb-3.5 text-xs uppercase tracking-[0.12em] text-muted">
          <span>{content.lineLabel}</span>
          <span>{content.amountLabel}</span>
        </div>

        {content.lines.map((line) => (
          <div
            key={line.label}
            className="flex items-baseline justify-between gap-4 border-b border-dashed border-line-strong py-[18px]"
          >
            <div>
              <span className="font-medium">{line.label}</span>
              <span className="mt-1 block text-sm text-muted">{line.note}</span>
            </div>
            <span className="whitespace-nowrap font-serif text-2xl tabular-nums">
              {line.value}
            </span>
          </div>
        ))}

        <p className="mt-[22px] text-sm text-muted">{content.foot}</p>
      </div>
      <p className="mt-3.5 text-[13px] text-muted">{content.caption}</p>
    </div>
  );
}
