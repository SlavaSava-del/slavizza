"use client";

import { X } from "lucide-react";
import { useController, useFormContext } from "react-hook-form";
import { IMaskInput } from "react-imask";

import { cn } from "@/shared/lib/utils";

import { CheckoutFormValues } from "../model/checkout-schema";

interface InputPhoneNumberProps {
  className?: string;
}

export function InputPhoneNumber({ className }: InputPhoneNumberProps) {
  const { control } = useFormContext<CheckoutFormValues>();

  const { field, fieldState } = useController({ name: "phone", control });

  return (
    <div className={cn("flex flex-col items-start h-26", className)}>
      <label htmlFor="phone" className="font-bold text-base ml-2 mb-1">
        Телефон
      </label>

      <div className="relative w-full">
        <IMaskInput
          id="phone"
          name="phone"
          inputRef={field.ref}
          value={field.value}
          onBlur={field.onBlur}
          onAccept={(value) => field.onChange(value)}
          placeholder="+7 (___) ___-__-__"
          mask="+{7} (000) 000-00-00"
          unmask={true}
          type="text"
          inputMode="tel"
          autoComplete="tel"
          aria-invalid={Boolean(fieldState.error)}
          className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-input/25 disabled:opacity-50"
        />

        {field.value && (
          <button
            type="button"
            aria-label="Очистить содержимое формы Телефон"
            onClick={() => field.onChange("")}
            className="group absolute top-1/2 -translate-y-1/2 right-3"
          >
            <X
              aria-hidden="true"
              className="text-gray-300 transition-colors duration-300 group-hover:text-gray-400"
              size={24}
            />
          </button>
        )}
      </div>

      {fieldState.error && (
        <p className="mt-1 ml-2 text-red-500">{fieldState.error?.message}</p>
      )}
    </div>
  );
}
