import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { useCartStore } from "@/entities/cart";
import { CartItem } from "@/features/cart-item";
import { Button, Title } from "@/shared/ui";

import { formatCartItemDetails } from "../lib/format-cart-item-details";
import { CartEmpty } from "./cart-empty";

export function CartContent() {
  const totalAmount = useCartStore((state) => state.totalAmount);
  const cartItems = useCartStore((state) => state.cartItems);
  const fetchCartItems = useCartStore((state) => state.fetchCartItems);
  const updateItemQuantity = useCartStore((state) => state.updateItemQuantity);
  const removeCartItem = useCartStore((state) => state.removeCartItem);

  useEffect(() => {
    void fetchCartItems();
  }, [fetchCartItems]);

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
      <Title
        size="sm"
        text={`${cartItems.length} товара на ${totalAmount} \u20BD`}
        className="font-bold p-4"
      />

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
    </div>
  );
}
