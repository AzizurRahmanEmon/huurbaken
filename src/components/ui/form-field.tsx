import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const fieldControlClass =
  "w-full min-h-[52px] appearance-none rounded-none border-x-0 border-t-0 border-b border-b-paper/40 bg-transparent py-3.5 text-[17px] text-on-dark placeholder:text-paper/40 transition-colors duration-200 focus:border-b-brick-soft focus:outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-brick-soft";

export const fieldErrorClass = "text-sm text-brick-soft";

export function FormField({
  id,
  label,
  error,
  optional,
  optionalLabel,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  optionalLabel: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-2.5", className)}>
      <label htmlFor={id} className="text-[15px] text-on-dark-muted">
        {label}
        {optional ? (
          <span className="text-on-dark-faint"> {optionalLabel}</span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className={fieldErrorClass}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
