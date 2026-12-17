"use client";

import { ArrowRight, ShoppingCart } from "lucide-react";
import { useState } from "react";

import { cn } from "@/shared/lib/utils";
import { Button, Skeleton } from "@/shared/ui";

import { CartContent } from "./cart-content";
import { CartShell } from "./cart-shell";
import {
  useCartLoading,
  useGetQuantity,
  useGetTotalAmount,
} from "@/entities/cart";

interface CartButtonProps {
  className?: string;
}

export function CartButton({ className }: CartButtonProps) {
  const totalAmount = useGetTotalAmount();
  const quantity = useGetQuantity();
  const fetchCartItemsLoading = useCartLoading("fetch");
  const [isOpenDrawer, setIsOpenDrawer] = useState(false);

  return (
    <>
      <Button
        onClick={() => setIsOpenDrawer(true)}
        className={cn("group relative", className)}
      >
        <b>
          {fetchCartItemsLoading ? (
            <Skeleton className="w-6 h-5 rounded-[6px]" />
          ) : (
            `${totalAmount} \u20BD`
          )}
        </b>
        <span className="h-full w-px bg-white/30 mx-3" />
        <div className="flex items-center gap-1 transition duration-300 group-hover:opacity-0">
          <ShoppingCart size={16} className="relative" strokeWidth={2} />
          <b>
            {fetchCartItemsLoading ? (
              <Skeleton className="w-3 h-5 rounded-[6px]" />
            ) : (
              quantity
            )}
          </b>
        </div>
        <ArrowRight
          size={20}
          className="absolute right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
        />
      </Button>

      <CartShell isOpen={isOpenDrawer} setIsOpen={setIsOpenDrawer}>
        <CartContent />
      </CartShell>
    </>
  );
}
