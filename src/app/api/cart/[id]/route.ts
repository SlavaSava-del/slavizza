import { and, eq, inArray } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";

import { db } from "@/shared/db";
import { cart, cartItem } from "@/shared/db/schema";

import { updateCartTotal } from "../update-cart-total";

function isUpdateQuantityBody(value: unknown): value is { quantity: number } {
  if (typeof value !== "object" || value === null || !("quantity" in value)) {
    return false;
  }

  const { quantity } = value;

  return (
    typeof quantity === "number" &&
    Number.isInteger(quantity) &&
    quantity >= 1 &&
    quantity <= 99
  );
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const itemId = Number(id);
  const body: unknown = await request.json();

  if (
    !isUpdateQuantityBody(body) ||
    !/^\d+$/.test(id) ||
    itemId < 1 ||
    itemId > 2_147_483_647
  ) {
    return NextResponse.json(
      { error: "Неверное количество или ID" },
      { status: 400 },
    );
  }

  const token = request.cookies.get("cart-token")?.value;

  if (!token) {
    return NextResponse.json({ error: "Корзина не найдена" }, { status: 404 });
  }

  const [updatedItem] = await db
    .update(cartItem)
    .set({ quantity: body.quantity })
    .from(cart)
    .where(
      and(
        eq(cartItem.id, itemId),
        eq(cartItem.cartId, cart.id),
        eq(cart.token, token),
      ),
    )
    .returning({ id: cartItem.id });

  if (!updatedItem) {
    return NextResponse.json({ error: "Позиция не найдена" }, { status: 404 });
  }

  const updatedCart = await updateCartTotal(token);

  return NextResponse.json(updatedCart ?? null);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const itemId = Number(id);

  if (!/^\d+$/.test(id) || itemId < 1 || itemId > 2_147_483_647) {
    return NextResponse.json({ error: "Неверный ID" }, { status: 400 });
  }

  const token = request.cookies.get("cart-token")?.value;

  if (!token) {
    return NextResponse.json({ error: "Корзина не найдена" }, { status: 404 });
  }

  const currentCartIds = db
    .select({ id: cart.id })
    .from(cart)
    .where(eq(cart.token, token));

  const [deletedItem] = await db
    .delete(cartItem)
    .where(
      and(eq(cartItem.id, itemId), inArray(cartItem.cartId, currentCartIds)),
    )
    .returning({ id: cartItem.id });

  if (!deletedItem) {
    return NextResponse.json({ error: "Позиция не найдена" }, { status: 404 });
  }

  const updatedCart = await updateCartTotal(token);

  return NextResponse.json(updatedCart ?? null);
}
