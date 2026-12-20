import type { UserCart } from "../model/types";

export async function clearCart(): Promise<UserCart | null> {
  const response = await fetch("/api/cart", { method: "DELETE" });

  if (!response.ok) {
    throw new Error("Не удалось очистить корзину: " + response.status);
  }

  return response.json();
}
