"use client";

import { ArrowRight, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";

import {
  fetchCartItems,
  useCartLoading,
  useGetQuantity,
  useGetTotalAmount,
} from "@/entities/cart";
import { CartRemoveDialog } from "@/features/clear-cart";
import { cn } from "@/shared/lib/utils";
import { Button, Skeleton } from "@/shared/ui";

import { CartContent } from "./cart-content";
import { CartShell } from "./cart-shell";

interface CartButtonProps {
  className?: string;
}

export function CartButton({ className }: CartButtonProps) {
  const [isOpenClearModal, setIsOpenClearModal] = useState(false);
  const totalAmount = useGetTotalAmount();
  const quantity = useGetQuantity();
  const fetchCartItemsLoading = useCartLoading("fetch");
  const isClearing = useCartLoading("clearCart");
  const [isOpenDrawer, setIsOpenDrawer] = useState(false);

  useEffect(() => {
    void fetchCartItems();
  }, []);

  useEffect(() => {
    if (!isOpenDrawer) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }

      if (isOpenClearModal) {
        if (!isClearing) {
          setIsOpenClearModal(false);
        }

        return;
      }

      setIsOpenDrawer(false);
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpenDrawer, isOpenClearModal, isClearing]);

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

      <CartShell
        isOpen={isOpenDrawer}
        onClose={() => {
          setIsOpenDrawer(false);
          setIsOpenClearModal(false);
        }}
      >
        <CartContent onOpenClearModal={() => setIsOpenClearModal(true)} />
      </CartShell>

      <CartRemoveDialog
        isOpen={isOpenDrawer && isOpenClearModal}
        onCloseModal={() => setIsOpenClearModal(false)}
      />
    </>
  );
}
