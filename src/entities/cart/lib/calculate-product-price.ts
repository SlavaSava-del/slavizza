import { Ingredient } from "@/entities/ingredient";

export function calculateProductPrice(
  basePrice: number,
  ingredients: Ingredient[],
  quantity: number,
): number {
  return (
    (basePrice +
      ingredients.reduce((acc, ingredient) => acc + ingredient.price, 0)) *
    quantity
  );
}
