"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  fetchCartItems,
  useCartLoading,
  useGetCartItems,
} from "@/entities/cart";
import { cn } from "@/shared/lib/utils";
import { Input, Title } from "@/shared/ui";
import { Textarea } from "@/shared/ui/textarea";
import { WhiteBlock } from "@/shared/ui/white-block";

import { CheckoutCart } from "./checkout-cart";
import { CheckoutDetails } from "./checkout-details";

interface CheckoutContentProps {
  className?: string;
}

export function CheckoutContent({ className }: CheckoutContentProps) {
  const cartItems = useGetCartItems();
  const isFetchingCartItems = useCartLoading("fetch");
  const router = useRouter();
  const [loadStatus, setLoadStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    let canceled = false;

    async function loadCart() {
      const success = await fetchCartItems();

      if (!canceled) {
        setLoadStatus(success ? "ready" : "error");
      }
    }

    void loadCart();

    return () => {
      canceled = true;
    };
  }, []);

  useEffect(() => {
    if (
      loadStatus === "ready" &&
      !isFetchingCartItems &&
      cartItems.length === 0
    ) {
      router.replace("/");
    }
  }, [loadStatus, isFetchingCartItems, cartItems.length, router]);

  const isCartLoading = loadStatus === "loading" || isFetchingCartItems;

  if (loadStatus === "ready" && cartItems.length === 0) {
    return null;
  }

  return (
    <div className={cn("mt-8", className)}>
      <Title
        text="Оформление заказа"
        size="lg"
        className="font-extrabold mb-5 ml-2"
      />

      <div className="flex gap-10 pb-20">
        <div className="flex flex-1 flex-col gap-10">
          <CheckoutCart isLoading={isCartLoading} cartItems={cartItems} />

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

        <CheckoutDetails isLoading={isCartLoading} />
      </div>
    </div>
  );
}
