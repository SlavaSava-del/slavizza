import { UserCart } from "../model/types";

export async function fetchCart(): Promise<UserCart | null> {
  const response = await fetch("/api/cart", { cache: "no-store" });

  if (!response.ok) {
    throw new Error("Не удалось загрузить товары корзины: " + response.status);
  }

  return response.json();
}
