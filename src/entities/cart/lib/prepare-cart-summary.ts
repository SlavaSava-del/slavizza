import { CartItemBeauty, UserCart } from "../model/types";
import { calculateProductPrice } from "./calculate-product-price";

interface ReturnPrepareCartSummary {
  cartItems: CartItemBeauty[];
  totalAmount: number;
}

export function prepareCartSummary(
  cart: UserCart | null,
): ReturnPrepareCartSummary {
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

  const totalAmount = cartItems.reduce((acc, item) => {
    return acc + item.price;
  }, 0);

  return {
    cartItems,
    totalAmount,
  };
}
