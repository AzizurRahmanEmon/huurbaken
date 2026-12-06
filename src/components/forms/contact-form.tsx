"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { PropertyTypeSelect } from "@/components/forms/property-type-select";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Button } from "@/components/ui/button";
import {
  FormField,
  fieldControlClass,
  fieldErrorClass,
} from "@/components/ui/form-field";
import { contactSchema } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { useContactStore } from "@/store/contact-store";
import type { Locale } from "@/content/types";

type ContactFormContent = {
  title: string;
  intro: string;
  name: string;
  nameError: string;
  email: string;
  emailError: string;
  phone: string;
  address: string;
  addressError: string;
  type: string;
  typePlaceholder: string;
  typeError: string;
  types: { value: string; label: string }[];
  units: string;
  info: string;
  submit: string;
  sending: string;
  note: string;
  statusInvalid: string;
  statusError: string;
};

type FormValues = {
  name: string;
  email: string;
  phone: string;
  address: string;
  type: string;
  units: string;
  info: string;
};

const emptyValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  address: "",
  type: "",
  units: "",
  info: "",
};

const fieldOrder: (keyof FormValues)[] = [
  "name",
  "email",
  "address",
  "type",
  "units",
  "info",
];

const controlIds: Record<keyof FormValues, string> = {
  name: "name",
  email: "email",
  phone: "phone",
  address: "address",
  type: "type-btn",
  units: "units",
  info: "info",
};

export function ContactForm({
  locale,
  labels,
  optionalLabel,
}: {
  locale: Locale;
  labels: ContactFormContent;
  optionalLabel: string;
}) {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [addressEdited, setAddressEdited] = useState(false);
  const storedAddress = useContactStore((state) => state.address);
  const status = useContactStore((state) => state.status);
  const message = useContactStore((state) => state.message);
  const errors = useContactStore((state) => state.errors);
  const setAddress = useContactStore((state) => state.setAddress);
  const setStatus = useContactStore((state) => state.setStatus);
  const setErrors = useContactStore((state) => state.setErrors);
  const reset = useContactStore((state) => state.reset);

  const loading = status === "loading";

  useEffect(() => {
    reset();
  }, [reset]);

  const addressValue = addressEdited ? values.address : storedAddress;

  function update(field: keyof FormValues, value: string) {
    if (field === "address") {
      setAddressEdited(true);
    }

    setValues((current) => ({ ...current, [field]: value }));
    setAddress(field === "address" ? value : storedAddress);

    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }

    if (status === "error") {
      setStatus("idle");
    }
  }

  function labelFor(field: keyof FormValues): string {
    switch (field) {
      case "name":
        return labels.nameError;
      case "email":
        return labels.emailError;
      case "address":
        return labels.addressError;
      case "type":
        return labels.typeError;
      case "units":
        return labels.statusInvalid;
      default:
        return labels.statusInvalid;
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const input = {
      name: values.name,
      email: values.email,
      phone: values.phone.trim() || undefined,
      address: addressValue,
      type: values.type,
      units: values.units.trim() || undefined,
      info: values.info.trim() || undefined,
    };

    const parsed = contactSchema.safeParse(input);

    if (!parsed.success) {
      const clientErrors: Record<string, string> = {};

      for (const issue of parsed.error.issues) {
        const field = issue.path[0];

        if (typeof field === "string" && field in controlIds) {
          clientErrors[field] = labelFor(field as keyof FormValues);
        }
      }

      setErrors(clientErrors);
      setStatus("error", labels.statusInvalid);

      const firstInvalid = fieldOrder.find((field) => clientErrors[field]);
      if (firstInvalid) {
        document.getElementById(controlIds[firstInvalid])?.focus();
      }

      return;
    }

    setErrors({});
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!response.ok) {
        throw new Error(`Contact request failed: ${response.status}`);
      }

      setStatus("success");
      router.push(`/${locale}/thank-you`);
    } catch {
      setStatus("error", labels.statusError);
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="contact-form grid gap-8 border border-on-dark-line p-5 sm:gap-9 sm:p-[48px_44px] lg:p-[56px_52px]">
      <div className="grid gap-2.5 border-b border-on-dark-line pb-6">
        <p className="font-serif text-[26px] leading-[1.2] text-on-dark">
          {labels.title}
        </p>
        <p className="max-w-[34em] text-[15px] text-on-dark-muted">
          {labels.intro}
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-9">
        <FormField
          id="name"
          label={labels.name}
          error={errors.name}
          optionalLabel={optionalLabel}
        >
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
            className={cn(fieldControlClass, errors.name && "border-brick-soft")}
          />
        </FormField>

        <FormField
          id="email"
          label={labels.email}
          error={errors.email}
          optionalLabel={optionalLabel}
        >
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={(event) => update("email", event.target.value)}
            className={cn(fieldControlClass, errors.email && "border-brick-soft")}
          />
        </FormField>

        <FormField
          id="phone"
          label={labels.phone}
          error={errors.phone}
          optional
          optionalLabel={optionalLabel}
        >
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            onChange={(event) => update("phone", event.target.value)}
            className={cn(fieldControlClass, errors.phone && "border-brick-soft")}
          />
        </FormField>

        <FormField
          id="address"
          label={labels.address}
          error={errors.address}
          optionalLabel={optionalLabel}
        >
          <input
            id="address"
            name="address"
            type="text"
            autoComplete="street-address"
            required
            value={addressValue}
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? "address-error" : undefined}
            onChange={(event) => update("address", event.target.value)}
            className={cn(fieldControlClass, errors.address && "border-brick-soft")}
          />
        </FormField>

        <PropertyTypeSelect
          label={labels.type}
          placeholder={labels.typePlaceholder}
          error={errors.type}
          options={labels.types}
          value={values.type}
          onChange={(value) => update("type", value)}
        />

        <FormField
          id="units"
          label={labels.units}
          error={errors.units}
          optional
          optionalLabel={optionalLabel}
        >
          <input
            id="units"
            name="units"
            type="number"
            min={1}
            inputMode="numeric"
            value={values.units}
            aria-invalid={Boolean(errors.units)}
            aria-describedby={errors.units ? "units-error" : undefined}
            onChange={(event) => update("units", event.target.value)}
            className={cn(fieldControlClass, errors.units && "border-brick-soft")}
          />
        </FormField>
      </div>

      <FormField
        id="info"
        label={labels.info}
        error={errors.info}
        optional
        optionalLabel={optionalLabel}
      >
        <textarea
          id="info"
          name="info"
          rows={3}
          value={values.info}
          aria-invalid={Boolean(errors.info)}
          aria-describedby={errors.info ? "info-error" : undefined}
          onChange={(event) => update("info", event.target.value)}
          className={cn(fieldControlClass, "min-h-[110px] resize-y", errors.info && "border-brick-soft")}
        />
      </FormField>

      <div>
        <Button
          type="submit"
          variant="brick"
          dark
          disabled={loading}
          block
          className="w-full sm:min-w-[280px] sm:w-auto"
        >
          {loading ? labels.sending : labels.submit}
          <ArrowIcon />
        </Button>
      </div>

      <p className="-mt-2 text-sm text-on-dark-muted">{labels.note}</p>

      <p
        role="status"
        aria-live="polite"
        className={cn(
          "min-h-[1.5em] text-[15px] text-on-dark",
          status === "error" && fieldErrorClass,
        )}
      >
        {status === "error" ? message : ""}
      </p>
    </form>
  );
}
