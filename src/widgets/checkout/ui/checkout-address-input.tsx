"use client";

import { AddressSuggestions } from "react-dadata";

import { Input } from "@/shared/ui";

interface CheckoutAddressInputProps {
  onChange: (value?: string) => void;
  errorMessage: string | undefined;
}

export function CheckoutAddressInput({
  onChange,
  errorMessage,
}: CheckoutAddressInputProps) {
  return (
    <div className="flex flex-col items-start h-26">
      <label htmlFor="address" className="mb-1 ml-2 block font-bold">
        Адрес доставки
      </label>

      <AddressSuggestions
        token="85b482fe3d6d1e8103902add07ce06633c411134"
        onChange={(data) => onChange?.(data?.value)}
        uid="checkout-address-suggestions"
        customInput={Input}
        inputProps={{
          id: "address",
          name: "address",
          placeholder: "Улица, дом",
          className: "h-12 text-base",
        }}
        containerClassName="relative w-full"
        suggestionsClassName="absolute inset-x-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-lg"
        suggestionClassName="block w-full cursor-pointer rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-primary/10"
        currentSuggestionClassName="bg-primary/10"
        hintClassName="px-3 py-2 text-xs text-neutral-500"
        highlightClassName="bg-transparent font-semibold text-primary"
      />

      {errorMessage && <p className="mt-1 ml-2 text-red-500">{errorMessage}</p>}
    </div>
  );
}
