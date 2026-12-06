export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="absolute left-3 -top-20 z-[100] bg-ink px-4 py-2.5 text-paper no-underline focus:top-3"
    >
      {label}
    </a>
  );
}
