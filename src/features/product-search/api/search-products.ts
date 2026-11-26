import type { Product } from "@/entities/product";

export type ProductSearchResult = Pick<Product, "id" | "name" | "imageUrl">;

export const searchProducts = async (
  query: string,
  signal: AbortSignal,
): Promise<ProductSearchResult[]> => {
  const params = new URLSearchParams({ query: query.trim() });
  const response = await fetch(`/api/products/search?${params}`, {
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new Error(`Не удалось найти товары: ${response.status}`);
  }

  return await response.json();
};
