import { and, eq, inArray } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";

import { db } from "@/shared/db";
import { cart, cartItem } from "@/shared/db/schema";
import { parseDatabaseId } from "@/shared/lib/database-id";

import { updateCartTotal } from "../update-cart-total";
import { isUpdateQuantityBody } from "../validate-cart-request";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const itemId = parseDatabaseId(id);
  const body: unknown = await request.json().catch(() => null);

  if (!isUpdateQuantityBody(body) || itemId === null) {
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

  if (!updatedCart) {
    return NextResponse.json({ error: "Корзина не найдена" }, { status: 404 });
  }

  return NextResponse.json(updatedCart);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const itemId = parseDatabaseId(id);

  if (itemId === null) {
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

  if (!updatedCart) {
    return NextResponse.json({ error: "Корзина не найдена" }, { status: 404 });
  }

  return NextResponse.json(updatedCart);
}
