import "server-only";

import { eq } from "drizzle-orm";

import { calculateCartTotal, type UserCart } from "@/entities/cart";
import { db } from "@/shared/db";
import { cart } from "@/shared/db/schema";

import { getCart } from "./get-cart";

export async function updateCartTotal(token: string): Promise<UserCart | null> {
  const userCart = await getCart(token);

  if (!userCart) {
    return null;
  }

  const totalAmount = calculateCartTotal(userCart.cartItems);

  const [updatedCart] = await db
    .update(cart)
    .set({ totalAmount })
    .where(eq(cart.id, userCart.id))
    .returning({ id: cart.id });

  if (!updatedCart) {
    return null;
  }

  return { ...userCart, totalAmount };
}
