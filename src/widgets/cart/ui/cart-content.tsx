"use client";

import { ArrowRight, Trash2Icon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  fetchCartItems,
  removeCartItem,
  updateItemQuantity,
  useGetCartItems,
  useGetQuantity,
  useGetTotalAmount,
} from "@/entities/cart";
import { CartItem } from "@/features/cart-item";
import { Button, Title } from "@/shared/ui";

import { formatCartItemDetails } from "../lib/format-cart-item-details";
import { getProductCountLabel } from "../lib/get-product-count-label";
import { CartEmpty } from "./cart-empty";
import { CartRemoveAll } from "./cart-remove-all";

export function CartContent() {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const totalAmount = useGetTotalAmount();
  const cartItems = useGetCartItems();
  const quantity = useGetQuantity();

  useEffect(() => {
    void fetchCartItems();
  }, []);

  if (!cartItems.length) {
    return <CartEmpty />;
  }

  function onClickCountButton(
    itemId: number,
    quantity: number,
    type: "plus" | "minus",
  ) {
    const newQuantity = type === "plus" ? quantity + 1 : quantity - 1;

    updateItemQuantity(itemId, newQuantity);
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
          className="group p-2 rounded-full transition-colors duration-200 hover:bg-primary/10"
          type="button"
          aria-label="Удалить все продукты из корзины"
        >
          <Trash2Icon
            size={22}
            onClick={() => setIsOpenModal(true)}
            className="text-gray-400 transition-colors duration-200 cursor-pointer group-hover:text-primary"
          />
        </button>
      </div>

      <div className="overflow-auto flex-1 flex flex-col gap-3 modal-scrollbar mx-3 pb-8">
        {cartItems.map((item) => (
          <CartItem
            id={item.id}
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
            onClickCountButton={(type: "plus" | "minus") =>
              onClickCountButton(item.id, item.quantity, type)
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

        <Link href={"/cart"}>
          <Button type="submit" className="group w-full h-12 text-base">
            Оформить заказ
            <ArrowRight className="w-5 ml-1 transition-transform duration-200 group-hover:translate-x-1.5" />
          </Button>
        </Link>
      </div>

      <CartRemoveAll
        isOpen={isOpenModal}
        onCloseModal={() => setIsOpenModal(false)}
      />
    </div>
  );
}
