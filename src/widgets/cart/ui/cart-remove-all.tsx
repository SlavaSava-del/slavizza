"use client";

import { LoaderCircle, X } from "lucide-react";

import { clearCartItems, useCartLoading } from "@/entities/cart";
import { cn } from "@/shared/lib/utils";
import { Button, Title } from "@/shared/ui";

interface CartRemoveAllProps {
  isOpen: boolean;
  onCloseModal: () => void;
}

export function CartRemoveAll({ isOpen, onCloseModal }: CartRemoveAllProps) {
  const cartClearLoading = useCartLoading("clearCart");

  return (
    <div inert={!isOpen}>
      <div
        className={cn(
          "fixed inset-0 bg-black/50 z-30 opacity-0 transition-opacity duration-300",
          isOpen && "opacity-100",
        )}
      />

      <div
        className={cn(
          "fixed flex flex-col gap-4 px-4 pt-4 pb-6 bg-[#F4F1EE] rounded-3xl w-90 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 scale-50 opacity-0 transition-all duration-300",
          isOpen && "scale-100 opacity-100",
        )}
      >
        <div className="flex justify-between">
          <Title
            text="Хотите очистить корзину?"
            size="sm"
            className="font-bold"
          />

          <button
            aria-label="Закрыть окно очищения корзины"
            type="button"
            onClick={onCloseModal}
          >
            <X
              aria-hidden={true}
              size={30}
              strokeWidth={1.3}
              className="text-gray-400"
            />
          </button>
        </div>

        <Button
          disabled={cartClearLoading}
          onClick={async () => {
            await clearCartItems();
            onCloseModal();
          }}
          className={cn("font-bold text-lg h-12 disabled:bg-primary")}
        >
          {cartClearLoading ? (
            <span className="flex items-center gap-2">
              Очищаем корзину
              <LoaderCircle
                aria-hidden="true"
                size={22}
                className="animate-spin"
              />
            </span>
          ) : (
            "Очистить корзину"
          )}
        </Button>
        <Button
          onClick={onCloseModal}
          variant="outline"
          className="font-bold text-lg h-12"
        >
          Отмена
        </Button>
      </div>
    </div>
  );
}
