"use client";

import { ArrowRight, LoaderCircle, Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";

import {
  clickCountButton,
  removeCartItem,
  useCartLoading,
  useGetCartItems,
  useGetQuantity,
  useGetTotalAmount,
} from "@/entities/cart";
import {
  CartItem,
  CartItemSkeleton,
  formatCartItemDetails,
} from "@/features/cart-item";
import { Button, Title } from "@/shared/ui";

import { getProductCountLabel } from "../lib/get-product-count-label";
import { CartEmpty } from "./cart-empty";

interface CartContentProps {
  onOpenClearModal: () => void;
}

export function CartContent({ onOpenClearModal }: CartContentProps) {
  const router = useRouter();
  const totalAmount = useGetTotalAmount();
  const cartItems = useGetCartItems();
  const quantity = useGetQuantity();
  const isRemovingItem = useCartLoading("remove");
  const isUpdatingQuantity = useCartLoading("updateQuantity");
  const isFetchingCartItems = useCartLoading("fetch");

  const isCartUpdating =
    isRemovingItem || isUpdatingQuantity || isFetchingCartItems;

  if (!isFetchingCartItems && cartItems.length === 0) {
    return <CartEmpty />;
  }

  return (
    <div className="flex flex-col justify-between w-full h-full">
      <div className="flex p-4 justify-between items-center">
        <Title
          size="sm"
          text={`${getProductCountLabel(quantity)} на ${totalAmount} \u20BD`}
          className="font-bold"
        />

        <button
          type="button"
          aria-label="Удалить все продукты из корзины"
          className="group p-2 rounded-full transition-colors duration-200 hover:bg-primary/10"
          onClick={onOpenClearModal}
        >
          <Trash2Icon
            aria-hidden={true}
            size={22}
            className="text-gray-400 transition-colors duration-200 cursor-pointer group-hover:text-primary"
          />
        </button>
      </div>

      <div className="overflow-auto flex-1 flex flex-col gap-3 modal-scrollbar mx-3 pb-8">
        {isFetchingCartItems
          ? Array.from({ length: 3 }, (_, i) => <CartItemSkeleton key={i} />)
          : cartItems.map((item) => (
              <CartItem
                key={item.id}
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

      <div className="w-full bg-neutral-50 p-8 shadow-[0_-8px_35px_4px_rgba(0,0,0,0.2)]">
        <div className="flex mb-4 items-end">
          <span className="flex flex-1 text-lg text-neutral-600">
            Итого
            <div className="flex-1 border-b border-dashed mx-2 relative border-neutral-300 -top-1.5" />
          </span>

          <span className="font-bold text-lg">
            {totalAmount} {"\u20BD"}
          </span>
        </div>

        <Button
          disabled={isCartUpdating}
          type="submit"
          onClick={() => router.push("/checkout")}
          className="group w-full h-12 text-base disabled:bg-primary!"
        >
          Оформить заказ
          {isCartUpdating ? (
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
    </div>
  );
}
