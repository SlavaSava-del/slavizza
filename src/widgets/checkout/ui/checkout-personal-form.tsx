import { cn } from "@/shared/lib/utils";
import { WhiteBlock } from "@/shared/ui";

import { CheckoutInput } from "./checkout-input";
import { InputPhoneNumber } from "./input-phone-number";

interface CheckoutPersonalInfoProps {
  className?: string;
}

export function CheckoutPersonalForm({ className }: CheckoutPersonalInfoProps) {
  return (
    <WhiteBlock
      title="2. Персональная информация"
      className={cn("", className)}
    >
      <div className="grid grid-cols-2 gap-x-10 gap-y-3">
        <CheckoutInput name="firstName" title="Имя" placeholder="Введите имя" />

        <CheckoutInput
          name="lastName"
          title="Фамилия"
          placeholder="Введите фамилию"
        />

        <CheckoutInput
          name="email"
          title="E-Mail"
          type="email"
          placeholder="Введите email"
        />

        <InputPhoneNumber />
      </div>
    </WhiteBlock>
  );
}
