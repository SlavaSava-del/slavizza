"use client";

import {
  ArrowRight,
  LoaderCircle,
  Package,
  Percent,
  Truck,
} from "lucide-react";

import { useCartLoading, useGetTotalAmount } from "@/entities/cart";
import { cn } from "@/shared/lib/utils";
import { Button, Skeleton } from "@/shared/ui";
import { WhiteBlock } from "@/shared/ui/white-block";

import { CheckoutService } from "./checkout-service";

interface CheckoutDetailsProps {
  isLoading: boolean;
  className?: string;
}

const DELIVERY_PRICE = 240;
const VAT = 5;

export function CheckoutDetails({
  isLoading,
  className,
}: CheckoutDetailsProps) {
  const isUpdatingCartItem = useCartLoading("updateQuantity");
  const isRemovingCartItem = useCartLoading("remove");
  const isClearingCart = useCartLoading("clearCart");
  const totalAmount = useGetTotalAmount();

  const isPaymentDisabled =
    isLoading || isUpdatingCartItem || isRemovingCartItem || isClearingCart;

  const vatPrice = Math.round((VAT * totalAmount) / 100);
  const finalTotalAmount = totalAmount + vatPrice + DELIVERY_PRICE;

  return (
    <WhiteBlock className={cn("w-112.5 h-fit sticky top-8 py-2", className)}>
      <div className="flex flex-col gap-1 px-8 py-6 border-b">
        <span className="text-xl">Итого:</span>

        {isLoading ? (
          <Skeleton className="rounded-[8px] h-10 w-30" />
        ) : (
          <span className="text-4xl font-extrabold">
            {`${finalTotalAmount} \u20BD`}
          </span>
        )}
      </div>

      <div className="flex flex-col px-8 py-6 gap-2 border-b">
        <CheckoutService
          isLoading={isLoading}
          title={
            <div className="flex items-center">
              <Package size={20} className="text-neutral-300 mr-1.5" />
              Стоимость корзины
            </div>
          }
          price={totalAmount}
        />
        <CheckoutService
          isLoading={isLoading}
          title={
            <div className="flex items-center">
              <Percent size={20} className="text-neutral-300 mr-1.5" />
              Налоги
            </div>
          }
          price={vatPrice}
        />
        <CheckoutService
          isLoading={isLoading}
          title={
            <div className="flex items-center">
              <Truck size={20} className="text-neutral-300 mr-1.5" />
              Доставка
            </div>
          }
          price={DELIVERY_PRICE}
        />
      </div>

      <div className="px-8 py-6">
        <Button
          disabled={isPaymentDisabled}
          type="button"
          className="group w-full h-14 text-lg font-bold disabled:bg-primary!"
        >
          Перейти к оплате
          {isLoading || isPaymentDisabled ? (
            <LoaderCircle
              size={20}
              className="ml-1 animate-spin"
              aria-hidden="true"
            />
          ) : (
            <ArrowRight
              aria-hidden="true"
              className="w-5 ml-1 transition-transform duration-200 group-hover:translate-x-1.5"
            />
          )}
        </Button>
      </div>
    </WhiteBlock>
  );
}
