import type { Ingredient } from "@/entities/ingredient";

export function calculateProductPrice(
  basePrice: number,
  ingredients: readonly Pick<Ingredient, "id" | "price">[],
  selectedIngredientIds: ReadonlySet<number>,
): number {
  let totalPrice = basePrice;

  for (const ingredient of ingredients) {
    if (selectedIngredientIds.has(ingredient.id)) {
      totalPrice += ingredient.price;
    }
  }

  return totalPrice;
}
