import { eq } from "drizzle-orm";

import { calculateProductPrice, UserCart } from "@/entities/cart";
import { db } from "@/shared/db";
import { cart } from "@/shared/db/schema";

import { getCart } from "./get-cart";

export async function updateCartTotal(
  token: string,
): Promise<Omit<UserCart, "token"> | null> {
  const userCart = await getCart(token);

  if (!userCart) {
    return null;
  }

  const totalAmount = userCart.cartItems.reduce((acc, item) => {
    return (
      acc +
      calculateProductPrice(
        item.productVariant.price,
        item.ingredients,
        item.quantity,
      )
    );
  }, 0);

  await db.update(cart).set({ totalAmount }).where(eq(cart.id, userCart.id));

  return { ...userCart, totalAmount };
}
