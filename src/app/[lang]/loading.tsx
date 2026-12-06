import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      aria-busy="true"
      className="grid min-h-[65svh] place-items-center px-5"
    >
      <div className="flex flex-col items-center gap-5">
        <Image
          src="/huurbaken-logo.svg"
          alt=""
          width={220}
          height={44}
          className="h-10 w-auto"
        />
        <span
          aria-hidden="true"
          className="size-8 animate-spin rounded-full border-2 border-line border-t-brick motion-reduce:animate-none"
        />
      </div>
    </div>
  );
}
