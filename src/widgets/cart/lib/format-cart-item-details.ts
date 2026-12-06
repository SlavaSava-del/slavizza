import { Ingredient } from "@/entities/ingredient";
import { formatProductVariantDetails } from "@/entities/product";

export function formatCartItemDetails(
  size: number,
  sizeUnit: string,
  pizzaType: string | null,
  weight: number | null,
  ingredients: Pick<Ingredient, "name">[],
) {
  return (
    formatProductVariantDetails(size, sizeUnit, pizzaType, weight) +
    (ingredients.length > 0
      ? ` + ${ingredients.map((item) => item.name.toLowerCase()).join(", ")}`
      : "")
  );
}
