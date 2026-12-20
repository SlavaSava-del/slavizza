import { calculateProductPrice } from "@/shared/lib/calculate-product-price";

import { CartSummary, UserCart } from "../model/types";

export function prepareCartSummary(cart: UserCart | null): CartSummary {
  if (cart === null) {
    return {
      cartItems: [],
      totalAmount: 0,
    };
  }

  const cartItems = cart.cartItems.map((item) => ({
    id: item.id,
    quantity: item.quantity,
    name: item.productVariant.product.name,
    imageUrl: item.productVariant.imageUrl,
    price: calculateProductPrice(
      item.productVariant.price,
      item.ingredients,
      item.quantity,
    ),
    size: item.productVariant.size,
    sizeUnit: item.productVariant.sizeUnit,
    weight: item.productVariant.weight,
    pizzaType: item.productVariant.pizzaType,
    ingredients: item.ingredients,
  }));

  return {
    cartItems,
    totalAmount: cart.totalAmount,
  };
}
