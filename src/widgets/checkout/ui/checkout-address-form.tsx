import { Controller, useFormContext } from "react-hook-form";

import { cn } from "@/shared/lib/utils";
import { WhiteBlock } from "@/shared/ui";

import { CheckoutFormValues } from "../model/checkout-schema";
import { CheckoutAddressInput } from "./checkout-address-input";
import { CheckoutInput } from "./checkout-input";

interface CheckoutAddressFormProps {
  className?: string;
}

export function CheckoutAddressForm({ className }: CheckoutAddressFormProps) {
  const { control } = useFormContext<CheckoutFormValues>();

  return (
    <WhiteBlock title="3. Адрес доставки" className={cn("", className)}>
      <div className="flex flex-col gap-3">
        <Controller
          control={control}
          name="address"
          render={({ field, fieldState }) => (
            <CheckoutAddressInput
              onChange={field.onChange}
              errorMessage={fieldState.error?.message}
            />
          )}
        />

        <CheckoutInput
          title="Комментарий к заказу"
          name="comment"
          placeholder="Укажите тут дополнительную информацию для курьера"
          isTextarea={true}
        />
      </div>
    </WhiteBlock>
  );
}
