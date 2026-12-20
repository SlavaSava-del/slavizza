import "server-only";

import { randomUUID } from "node:crypto";

import { db } from "@/shared/db";
import { cart } from "@/shared/db/schema";
import { Cart } from "@/shared/db/types";

export async function findOrCreateCart(
  token?: string,
): Promise<Pick<Cart, "id" | "token">> {
  if (token) {
    const existingCart = await db.query.cart.findFirst({
      columns: {
        id: true,
        token: true,
      },
      where: {
        token,
      },
    });

    if (existingCart) return existingCart;
  }

  const [newCart] = await db
    .insert(cart)
    .values({ token: randomUUID() })
    .returning({ id: cart.id, token: cart.token });

  if (!newCart) {
    throw new Error("Не удалось создать корзину");
  }

  return newCart;
}
