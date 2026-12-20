import type { Ingredient } from "@/entities/ingredient";
import { calculateProductPrice } from "@/shared/lib/calculate-product-price";

export function calculateConfiguredProductPrice(
  basePrice: number,
  ingredients: readonly Pick<Ingredient, "id" | "price">[],
  selectedIngredientIds: ReadonlySet<number>,
): number {
  const selectedIngredients = ingredients.filter((ingredient) =>
    selectedIngredientIds.has(ingredient.id),
  );

  return calculateProductPrice(basePrice, selectedIngredients);
}
