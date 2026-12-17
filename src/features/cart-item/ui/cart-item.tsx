"use client";

import { Trash2Icon } from "lucide-react";

import { cn } from "@/shared/lib/utils";

import { CartItemProps } from "../model/types";
import { CartCountButton } from "./cart-count-button";
import { CartItemImage } from "./cart-item-image";
import { CartItemInfo } from "./cart-item-info";
import { CartItemPrice } from "./cart-item-price";
import { useCartLoading } from "@/entities/cart";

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

  return (
    <div
      className={cn(
        "flex gap-6 p-5 bg-white rounded-3xl",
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

            <button type="button" aria-label="Удалить продукт из корзины">
              <Trash2Icon
                onClick={onClickRemove}
                size={18}
                className="text-gray-400 transition-colors duration-200 cursor-pointer hover:text-primary"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
