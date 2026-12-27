export interface IngredientFilterOption {
  text: string;
  value: string;
}

export const getIngredientFilterOptions = async (
  signal: AbortSignal,
): Promise<IngredientFilterOption[]> => {
  const response = await fetch("/api/main-ingredients", {
    signal,
    cache: "no-cache",
  });

  if (!response.ok) {
    throw new Error(
      `Не удалось получить ингредиенты товаров: ${response.status}`,
    );
  }

  return response.json();
};
