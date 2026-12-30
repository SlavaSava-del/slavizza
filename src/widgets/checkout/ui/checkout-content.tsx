import { ArrowRight, Package, Percent, Truck } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { Button, Input, Title } from "@/shared/ui";
import { Textarea } from "@/shared/ui/textarea";
import { WhiteBlock } from "@/shared/ui/white-block";

import { CheckoutCart } from "./checkout-cart";
import { CheckoutDetailsOrder } from "./checkout-details-order";

interface CheckoutContentProps {
  className?: string;
}

export function CheckoutContent({ className }: CheckoutContentProps) {
  return (
    <div className={cn("mt-8", className)}>
      <Title
        text="Оформление заказа"
        size="lg"
        className="font-extrabold mb-5 ml-2"
      />

      <div className="flex gap-10 pb-20">
        <div className="flex flex-1 flex-col gap-10">
          <CheckoutCart />

          <WhiteBlock title="2. Персональная информация">
            <div className="grid grid-cols-2 gap-5">
              <Input
                name="firstName"
                className="text-base"
                placeholder="Введите имя"
              />
              <Input
                name="lastName"
                className="text-base"
                placeholder="Введите фамилию"
              />
              <Input
                name="email"
                type="email"
                className="text-base"
                placeholder="Введите email"
              />
              <Input
                name="phone"
                type="tel"
                className="text-base"
                placeholder="Введите номер телефона"
              />
            </div>
          </WhiteBlock>

          <WhiteBlock title="3. Адрес доставки">
            <div className="flex flex-col gap-5">
              <Input
                name="address"
                className="text-base"
                placeholder="Введите адрес"
              />

              <Textarea
                className="text-base"
                placeholder="Комментарий к доставке"
                rows={6}
              />
            </div>
          </WhiteBlock>
        </div>

        <WhiteBlock className="w-112.5 h-fit sticky top-8 py-2">
          <div className="flex flex-col gap-1 px-8 py-6 border-b">
            <span className="text-xl">Итого:</span>
            <span className="text-4xl font-extrabold">{`3506 \u20BD`}</span>
          </div>

          <div className="flex flex-col px-8 py-6 gap-2 border-b">
            <CheckoutDetailsOrder
              title={
                <div className="flex items-center">
                  <Package size={20} className="text-neutral-300 mr-1.5" />
                  Стоимость товаров
                </div>
              }
              price={3006}
            />
            <CheckoutDetailsOrder
              title={
                <div className="flex items-center">
                  <Percent size={20} className="text-neutral-300 mr-1.5" />
                  Налоги
                </div>
              }
              price={120}
            />
            <CheckoutDetailsOrder
              title={
                <div className="flex items-center">
                  <Truck size={20} className="text-neutral-300 mr-1.5" />
                  Доставка
                </div>
              }
              price={289}
            />
          </div>

          <div className="px-8 py-6">
            <Button
              type="button"
              className="group w-full h-14 text-lg font-bold"
            >
              Перейти к оплате
              <ArrowRight className="ml-1 w-5 mt-0.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </div>
        </WhiteBlock>
      </div>
    </div>
  );
}
