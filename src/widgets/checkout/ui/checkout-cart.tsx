"use client";

import { Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  clickCountButton,
  fetchCartItems,
  removeCartItem,
  useCartLoading,
  useGetCartItems,
} from "@/entities/cart";
import {
  CartItem,
  CartItemSkeleton,
  formatCartItemDetails,
} from "@/features/cart-item";
import { CartRemoveDialog } from "@/features/clear-cart";
import { cn } from "@/shared/lib/utils";
import { WhiteBlock } from "@/shared/ui/white-block";

interface CheckoutCartProps {
  className?: string;
}

export function CheckoutCart({ className }: CheckoutCartProps) {
  const cartItems = useGetCartItems();
  const [isOpenClearModal, setIsOpenClearModal] = useState(false);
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

  return (
    <WhiteBlock title="1. Корзина" className={cn("", className)}>
      <button
        type="button"
        aria-label="Удалить все продукты из корзины"
        className="group absolute top-5 right-5 px-3 py-2 rounded-xl transition-colors duration-200 hover:bg-primary/10"
        onClick={() => setIsOpenClearModal(true)}
      >
        <div className="flex items-center justify-center gap-2 text-gray-400 transition-colors duration-200 cursor-pointer group-hover:text-primary">
          <Trash2Icon aria-hidden={true} size={22} />
          <span className="mt-1">Очистить корзину</span>
        </div>
      </button>

      <div className="flex flex-col gap-5">
        {isFetchingCartItems || loadStatus === "loading"
          ? Array.from({ length: 3 }, (_, i) => (
              <CartItemSkeleton key={i} isCheckout={true} />
            ))
          : cartItems.map((item) => (
              <CartItem
                key={item.id}
                isCheckout={true}
                details={formatCartItemDetails(
                  item.size,
                  item.sizeUnit,
                  item.pizzaType,
                  item.weight,
                  item.ingredients,
                )}
                imageUrl={item.imageUrl}
                name={item.name}
                price={item.price}
                quantity={item.quantity}
                onClickCountButton={(type: "plus" | "minus") =>
                  clickCountButton(item.id, item.quantity, type)
                }
                onClickRemove={() => removeCartItem(item.id)}
              />
            ))}
      </div>

      <CartRemoveDialog
        isOpen={isOpenClearModal}
        onCloseModal={() => setIsOpenClearModal(false)}
      />
    </WhiteBlock>
  );
}
