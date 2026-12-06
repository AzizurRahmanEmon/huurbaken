"use client";

import { useEffect, useRef, useState } from "react";

import { fieldControlClass, fieldErrorClass } from "@/components/ui/form-field";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

export function PropertyTypeSelect({
  label,
  placeholder,
  error,
  options,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  error?: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLLIElement | null)[]>([]);

  const selected = options.find((option) => option.value === value);

  function openList() {
    setOpen(true);
    const selectedIndex = Math.max(
      0,
      options.findIndex((option) => option.value === value),
    );

    requestAnimationFrame(() => {
      optionRefs.current[selectedIndex]?.focus();
    });
  }

  function closeList(returnFocus = false) {
    setOpen(false);
    if (returnFocus) {
      buttonRef.current?.focus();
    }
  }

  function choose(option: Option) {
    onChange(option.value);
    closeList(true);
  }

  useEffect(() => {
    if (!open) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        closeList(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative grid gap-2.5">
      <span id="type-label" className="text-[15px] text-on-dark-muted">
        {label}
      </span>

      <button
        ref={buttonRef}
        id="type-btn"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby="type-label type-value"
        aria-describedby={error ? "type-error" : undefined}
        onClick={() => (open ? closeList(false) : openList())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            openList();
          }
        }}
        className={cn(
          fieldControlClass,
          "flex items-center justify-between gap-4 text-left",
          error && "border-b-brick-soft",
        )}
      >
        <span id="type-value" className={selected ? "text-on-dark" : "text-paper/45"}>
          {selected?.label ?? placeholder}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "h-[9px] w-[9px] shrink-0 rotate-45 border-b-[1.5px] border-r-[1.5px] border-current transition-transform duration-300",
            open && "rotate-[225deg]",
          )}
        />
      </button>

      {open ? (
        <ul
          id="type-list"
          role="listbox"
          aria-labelledby="type-label"
          className="absolute inset-x-0 top-full z-20 mt-1.5 border border-on-dark-line bg-ink py-1.5"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;

            return (
              <li
                key={option.value}
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
                role="option"
                tabIndex={-1}
                aria-selected={isSelected}
                onClick={() => choose(option)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    optionRefs.current[(index + 1) % options.length]?.focus();
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    optionRefs.current[
                      (index - 1 + options.length) % options.length
                    ]?.focus();
                  } else if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    choose(option);
                  } else if (event.key === "Escape") {
                    closeList(true);
                  } else if (event.key === "Tab") {
                    closeList(false);
                  }
                }}
                className={cn(
                  "cursor-pointer px-[18px] py-3.5 text-base outline-none transition-colors duration-200 hover:bg-paper/10 focus:bg-paper/10 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-[-2px] focus-visible:outline-paper/50",
                  isSelected ? "text-brick-soft" : "text-on-dark",
                )}
              >
                {option.label}
              </li>
            );
          })}
        </ul>
      ) : null}

      {error ? (
        <p id="type-error" role="alert" className={fieldErrorClass}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
