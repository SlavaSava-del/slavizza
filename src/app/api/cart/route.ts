import { NextRequest, NextResponse } from "next/server";

import { db } from "@/shared/db";

export async function GET(request: NextRequest) {
  const userId = 1;
  const token = request.cookies.get("cart-token")?.value;

  if (!token) {
    return NextResponse.json(null);
  }

  const userCart = await db.query.cart.findFirst({
    where: {
      userId,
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

  return NextResponse.json(userCart ?? null);
}
