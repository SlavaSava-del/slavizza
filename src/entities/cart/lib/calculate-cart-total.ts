import { calculateProductPrice } from "@/shared/lib/calculate-product-price";

interface CartItemPriceInput {
  quantity: number;
  productVariant: { price: number };
  ingredients: readonly { price: number }[];
}

export function calculateCartTotal(
  cartItems: readonly CartItemPriceInput[],
): number {
  return cartItems.reduce((sum, item) => {
    return (
      sum +
      calculateProductPrice(
        item.productVariant.price,
        item.ingredients,
        item.quantity,
      )
    );
  }, 0);
}
