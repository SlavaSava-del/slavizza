import "server-only";

import type { UserCart } from "@/entities/cart";
import { db } from "@/shared/db";

export async function getCart(token: string): Promise<UserCart | undefined> {
  return db.query.cart.findFirst({
    where: {
      token,
    },
    columns: {
      token: false,
      createdAt: false,
      updatedAt: false,
    },
    with: {
      cartItems: {
        columns: {
          createdAt: false,
          updatedAt: false,
        },
        with: {
          productVariant: {
            columns: {
              createdAt: false,
              updatedAt: false,
            },
            with: {
              product: {
                columns: {
                  createdAt: false,
                  updatedAt: false,
                },
              },
            },
          },
          ingredients: {
            columns: {
              createdAt: false,
              updatedAt: false,
            },
          },
        },
        orderBy: {
          createdAt: "asc",
          id: "asc",
        },
      },
    },
  });
}
