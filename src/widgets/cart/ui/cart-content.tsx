import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { CartItem } from "@/features/cart-item";
import { Button, Title } from "@/shared/ui";

export function CartContent() {
  return (
    <div className="flex flex-col justify-between w-full h-full">
      <Title
        size="sm"
        text={`3 товара на 500 \u20BD`}
        className="font-bold p-4"
      />

      <div className="overflow-auto flex-1 flex flex-col gap-3 modal-scrollbar mx-3">
        <CartItem
          id={1}
          details="30 см, традиционное тесто, 470 г"
          imageUrl="/pizza/4-cheesy-30-traditional.webp"
          name="Сырная"
          price={599}
          quantity={1}
        />
      </div>

      <div className="w-full bg-neutral-50 p-8 shadow-[0_-8px_35px_4px_rgba(0,0,0,0.2)]">
        <div className="flex mb-4 items-end">
          <span className="flex flex-1 text-lg text-neutral-600">
            Итого
            <div className="flex-1 border-b border-dashed mx-2 relative border-neutral-500 -top-1.5" />
          </span>

          <span className="font-semibold text-lg">500 {"\u20BD"}</span>
        </div>

        <Link href={"/cart"}>
          <Button type="submit" className="group w-full h-12 text-base">
            Оформить заказ
            <ArrowRight className="w-5 ml-1 transition-transform duration-200 group-hover:translate-x-1.5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
