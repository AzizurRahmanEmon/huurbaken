export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="absolute left-3 top-3 z-[100] -translate-y-[200%] bg-ink px-4 py-2.5 text-paper no-underline transition-transform duration-200 focus:translate-y-0 motion-reduce:transition-none"
    >
      {label}
    </a>
  );
}
