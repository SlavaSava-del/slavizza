import { UserCart } from "../model/types";

export async function changeItemQuantity(
  itemId: number,
  quantity: number,
): Promise<UserCart | null> {
  const response = await fetch(`/api/cart/${itemId}`, {
    body: JSON.stringify({ quantity }),
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    throw new Error("Не удалось обновить количество: " + response.status);
  }

  return response.json();
}
