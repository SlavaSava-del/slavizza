import { and, eq, inArray, lt, sql } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

import { CreateCartItem } from "@/entities/cart/model/types";
import { db } from "@/shared/db";
import {
  cart,
  cartItem,
  cartItemsToIngredients,
  ingredients,
} from "@/shared/db/schema";

import { findOrCreateCart } from "./find-or-create-cart";
import { getCart } from "./get-cart";
import { updateCartTotal } from "./update-cart-total";

function isDatabaseId(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 2_147_483_647
  );
}

function isCreateCartItem(value: unknown): value is CreateCartItem {
  if (
    typeof value !== "object" ||
    value === null ||
    !("productVariantId" in value) ||
    !("ingredients" in value)
  ) {
    return false;
  }

  const { productVariantId, ingredients } = value;

  return (
    isDatabaseId(productVariantId) &&
    Array.isArray(ingredients) &&
    ingredients.every(isDatabaseId)
  );
}

export async function GET(request: NextRequest) {
  const token = request.cookies.get("cart-token")?.value;

  if (!token) {
    return NextResponse.json(null);
  }

  const userCart = await getCart(token);

  return NextResponse.json(userCart ?? null);
}

export async function POST(request: NextRequest) {
  const body: unknown = await request.json();

  if (!isCreateCartItem(body)) {
    return NextResponse.json(
      { error: "Неверные данные продукта корзины" },
      { status: 400 },
    );
  }

  const productVariant = await db.query.productVariants.findFirst({
    where: { id: body.productVariantId },
    columns: {},
    with: {
      product: {
        columns: { allowAdditionalIngredients: true },
      },
    },
  });

  if (!productVariant) {
    return NextResponse.json(
      { error: "Вариант товара не найден" },
      { status: 404 },
    );
  }

  const selectedIngredients = new Set(body.ingredients);

  if (
    !productVariant.product.allowAdditionalIngredients &&
    selectedIngredients.size > 0
  ) {
    return NextResponse.json(
      { error: "Товар не включает в себя игредиенты" },
      { status: 409 },
    );
  }

  if (selectedIngredients.size > 0) {
    const foundIngredients = await db
      .select({ id: ingredients.id })
      .from(ingredients)
      .where(inArray(ingredients.id, [...selectedIngredients]));

    if (foundIngredients.length !== selectedIngredients.size) {
      return NextResponse.json(
        { error: "Обнаружен несуществующий дополнительный ингредиент" },
        { status: 409 },
      );
    }
  }

  const token = request.cookies.get("cart-token")?.value;

  const userCart = await findOrCreateCart(token);

  const candidates = await db.query.cartItem.findMany({
    where: {
      cartId: userCart.id,
      productVariantId: body.productVariantId,
    },
    with: {
      ingredients: { columns: { id: true } },
    },
  });

  const existingItem = candidates.find(
    (item) =>
      item.ingredients.length === selectedIngredients.size &&
      item.ingredients.every(({ id }) => selectedIngredients.has(id)),
  );

  if (existingItem) {
    const [updatedItem] = await db
      .update(cartItem)
      .set({ quantity: sql`${cartItem.quantity} + 1` })
      .where(
        and(
          eq(cartItem.id, existingItem.id),
          eq(cartItem.cartId, userCart.id),
          lt(cartItem.quantity, 99),
        ),
      )
      .returning({ id: cartItem.id });

    if (!updatedItem) {
      return NextResponse.json(
        { error: "Не удалось увеличить количество существующей позиции" },
        { status: 409 },
      );
    }
  } else {
    const [newCartItem] = await db
      .insert(cartItem)
      .values({ cartId: userCart.id, productVariantId: body.productVariantId })
      .returning({ cartItemId: cartItem.id });

    for (const id of selectedIngredients) {
      await db
        .insert(cartItemsToIngredients)
        .values({ cartItemId: newCartItem.cartItemId, ingredientId: id });
    }
  }

  const updatedUserCart = await updateCartTotal(userCart.token);

  const response = NextResponse.json(updatedUserCart);
  response.cookies.set("cart-token", userCart.token);

  return response;
}

export async function DELETE(request: NextRequest) {
  const token = request.cookies.get("cart-token")?.value;

  if (!token) {
    return NextResponse.json(
      { error: "Не удалось найти корзину" },
      { status: 404 },
    );
  }

  const currentCartIds = db
    .select({ id: cart.id })
    .from(cart)
    .where(eq(cart.token, token));

  const deleteItems = db
    .delete(cartItem)
    .where(inArray(cartItem.cartId, currentCartIds));

  const updateCart = db
    .update(cart)
    .set({ totalAmount: 0 })
    .where(eq(cart.token, token))
    .returning({
      id: cart.id,
      userId: cart.userId,
      createdAt: cart.createdAt,
      updatedAt: cart.updatedAt,
    });

  const [, [updatedCart]] = await db.batch([deleteItems, updateCart]);

  if (!updatedCart) {
    return NextResponse.json(
      { error: "Не удалось найти корзину" },
      { status: 404 },
    );
  }

  return NextResponse.json({ ...updatedCart, totalAmount: 0, cartItems: [] });
}
