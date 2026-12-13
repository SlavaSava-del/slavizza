import "server-only";

import type { UserCart } from "@/entities/cart";
import { db } from "@/shared/db";

export async function getCart(
  token: string,
): Promise<Omit<UserCart, "token"> | undefined> {
  return await db.query.cart.findFirst({
    where: {
      token,
    },
    columns: {
      token: false,
    },
    with: {
      cartItems: {
        with: {
          productVariant: {
            with: {
              product: true,
            },
          },
          ingredients: true,
        },
        orderBy: {
          createdAt: "asc",
          id: "asc",
        },
      },
    },
  });
}
