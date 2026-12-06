"use client";

import { useState } from "react";

import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Button } from "@/components/ui/button";
import { useContactStore } from "@/store/contact-store";

type HeroFormLabels = {
  formLabel: string;
  placeholder: string;
  error: string;
  hint: string;
  cta: string;
};

export function HeroForm({ labels }: { labels: HeroFormLabels }) {
  const [value, setValue] = useState("");
  const [invalid, setInvalid] = useState(false);
  const setAddress = useContactStore((state) => state.setAddress);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = value.trim();

    if (!address) {
      setInvalid(true);
      return;
    }

    setInvalid(false);
    setAddress(address);
    window.location.hash = "contact";
    document.getElementById("name")?.focus({ preventScroll: true });
  }

  return (
    <form noValidate onSubmit={onSubmit} className="mt-8 max-w-[560px]">
      <label htmlFor="hero-address" className="mb-2.5 block text-sm font-medium">
        {labels.formLabel}
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:gap-0">
        <input
          id="hero-address"
          name="address"
          type="text"
          autoComplete="street-address"
          placeholder={labels.placeholder}
          required
          value={value}
          aria-invalid={invalid}
          aria-describedby={invalid ? "hero-hint hero-error" : "hero-hint"}
          onChange={(event) => {
            setValue(event.target.value);
            if (event.target.value.trim()) {
              setInvalid(false);
            }
          }}
          className="min-h-[52px] min-w-0 flex-1 appearance-none rounded-none border border-line-strong bg-white/40 px-4 text-base text-ink placeholder:text-faint focus:border-brick focus:shadow-[0_0_0_1px_var(--color-brick)] focus:outline-none sm:border-r-0"
        />
        <Button type="submit" variant="brick" className="w-full shrink-0 sm:w-auto">
          {labels.cta}
          <ArrowIcon />
        </Button>
      </div>

      {invalid ? (
        <p id="hero-error" role="alert" className="mt-3 text-sm text-brick">
          {labels.error}
        </p>
      ) : null}

      <p id="hero-hint" className="mt-3 text-[13px] text-faint">
        {labels.hint}
      </p>
    </form>
  );
}
