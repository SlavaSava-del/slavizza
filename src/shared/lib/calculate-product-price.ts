export function calculateProductPrice(
  basePrice: number,
  ingredients: readonly { price: number }[],
  quantity = 1,
): number {
  const ingredientsPrice = ingredients.reduce(
    (sum, ingredient) => sum + ingredient.price,
    0,
  );

  return (basePrice + ingredientsPrice) * quantity;
}
