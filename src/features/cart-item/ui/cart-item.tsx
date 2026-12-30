"use client";

import { X } from "lucide-react";

import { cn } from "@/shared/lib/utils";

import { CartItemProps } from "../model/types";
import { CartCountButton } from "./cart-count-button";
import { CartItemImage } from "./cart-item-image";
import { CartItemInfo } from "./cart-item-info";
import { CartItemPrice } from "./cart-item-price";

interface Props extends CartItemProps {
  onClickCountButton: (type: "plus" | "minus") => void;
  onClickRemove: () => void;
  isCheckout?: boolean;
  className?: string;
}

export function CartItem({
  details,
  imageUrl,
  name,
  price,
  quantity,
  onClickCountButton,
  onClickRemove,
  isCheckout = false,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "relative flex gap-6 p-4 border-b last:border-none",
        !isCheckout && "p-5 bg-white rounded-3xl border-none",
        className,
      )}
    >
      <CartItemImage src={imageUrl} name={name} />

      <div
        className={cn("flex flex-col flex-1", isCheckout && "justify-between")}
      >
        <CartItemInfo name={name} details={details} isCheckout={isCheckout} />

        {!isCheckout && <hr className="my-3" />}

        <div
          className={cn(
            "flex items-center justify-between",
            isCheckout && "justify-end gap-8 mr-1 mb-1",
          )}
        >
          <CartCountButton onClick={onClickCountButton} value={quantity} />

          <div className="flex items-center justify-end w-18 gap-2">
            <CartItemPrice value={price} />
          </div>
        </div>
      </div>

      <button
        aria-label="Удалить продукт из корзины"
        type="button"
        onClick={onClickRemove}
        className={cn(
          "group absolute top-4 right-5 p-1 rounded-full transition-colors duration-200 hover:bg-primary/10",
          isCheckout && "top-3 right-4",
        )}
      >
        <X
          aria-hidden={true}
          size={22}
          className="text-gray-400 transition-colors duration-200 cursor-pointer group-hover:text-primary"
        />
      </button>
    </div>
  );
}
