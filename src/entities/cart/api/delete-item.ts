import type { UserCart } from "../model/types";

export async function deleteItem(id: number): Promise<UserCart | null> {
  const response = await fetch(`/api/cart/${id}`, { method: "DELETE" });

  if (!response.ok) {
    throw new Error("Не удалось удалить товар из корзины: " + response.status);
  }

  return response.json();
}
