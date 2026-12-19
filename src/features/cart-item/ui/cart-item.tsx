"use client";

import { X } from "lucide-react";

import { useCartLoading } from "@/entities/cart";
import { cn } from "@/shared/lib/utils";

import { CartItemProps } from "../model/types";
import { CartCountButton } from "./cart-count-button";
import { CartItemImage } from "./cart-item-image";
import { CartItemInfo } from "./cart-item-info";
import { CartItemPrice } from "./cart-item-price";

interface Props extends CartItemProps {
  onClickCountButton: (type: "plus" | "minus") => void;
  onClickRemove: () => void;
  className?: string;
}

export function CartItem({
  details,
  imageUrl,
  name,
  price,
  quantity,
  disabled,
  onClickCountButton,
  onClickRemove,
  className,
}: Props) {
  const updateLoading = useCartLoading("updateQuantity");
  const removeLoading = useCartLoading("remove");

  return (
    <div
      className={cn(
        "relative flex gap-6 p-5 bg-white rounded-3xl",
        updateLoading && "cursor-progress",
        className,
      )}
    >
      <CartItemImage src={imageUrl} name={name} />

      <div className="flex flex-col flex-1">
        <CartItemInfo name={name} details={details} />

        <hr className="my-3" />

        <div className="flex items-center justify-between">
          <CartCountButton onClick={onClickCountButton} value={quantity} />

          <div className="flex items-center gap-2">
            <CartItemPrice value={price} />
          </div>
        </div>
      </div>

      <button
        className="group absolute top-4 right-5 p-1 rounded-full transition-colors duration-200 hover:bg-primary/10"
        type="button"
        aria-label="Удалить продукт из корзины"
        disabled={removeLoading}
      >
        <X
          onClick={onClickRemove}
          size={22}
          className="text-gray-400 transition-colors duration-200 cursor-pointer group-hover:text-primary"
        />
      </button>
    </div>
  );
}
