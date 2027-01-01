import { cn } from "@/shared/lib/utils";
import { Textarea, WhiteBlock } from "@/shared/ui";
import { CheckoutInput } from "./checkout-input";

interface CheckoutAddressFormProps {
  className?: string;
}

export function CheckoutAddressForm({ className }: CheckoutAddressFormProps) {
  return (
    <WhiteBlock title="3. Адрес доставки" className={cn("", className)}>
      <div className="flex flex-col gap-3">
        <CheckoutInput
          title="Адрес"
          name="address"
          placeholder="Введите адрес"
        />

        <Textarea
          className="text-base"
          placeholder="Комментарий к доставке"
          rows={5}
        />
      </div>
    </WhiteBlock>
  );
}
