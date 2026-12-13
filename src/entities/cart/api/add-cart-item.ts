import type { CreateCartItem, UserCart } from "../model/types";

export async function addCartItem(
  values: CreateCartItem,
): Promise<UserCart | null> {
  const response = await fetch(`/api/cart`, {
    body: JSON.stringify(values),
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    throw new Error("Не удалось добавить товар: " + response.status);
  }

  return response.json();
}
