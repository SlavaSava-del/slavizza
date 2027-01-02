"use client";

import { Trash2Icon } from "lucide-react";
import { useState } from "react";

import {
  type CartItemSummary,
  clickCountButton,
  removeCartItem,
  useCartLoading,
} from "@/entities/cart";
import {
  CartItem,
  CartItemSkeleton,
  formatCartItemDetails,
} from "@/features/cart-item";
import { CartRemoveDialog } from "@/features/clear-cart";
import { cn } from "@/shared/lib/utils";
import { WhiteBlock } from "@/shared/ui";

interface CheckoutCartProps {
  isLoading: boolean;
  cartItems: CartItemSummary[];
  className?: string;
}

export function CheckoutCart({
  isLoading,
  cartItems,
  className,
}: CheckoutCartProps) {
  const [isOpenClearModal, setIsOpenClearModal] = useState(false);
  const isRemovingItem = useCartLoading("remove");
  const isUpdatingQuantity = useCartLoading("updateQuantity");
  const isFetchingCartItems = useCartLoading("fetch");

  const isCartUpdating =
    isRemovingItem || isUpdatingQuantity || isFetchingCartItems;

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
        {isLoading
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
                disabled={isCartUpdating}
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
