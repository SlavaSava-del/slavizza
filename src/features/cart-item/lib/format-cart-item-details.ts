import { Ingredient } from "@/entities/ingredient";
import { formatProductVariantDetails } from "@/entities/product";

export function formatCartItemDetails(
  size: number,
  sizeUnit: string,
  pizzaType: string | null,
  weight: number | null,
  ingredients: Pick<Ingredient, "name">[],
) {
  const productDetails = formatProductVariantDetails(
    size,
    sizeUnit,
    pizzaType,
    weight,
  );

  const ingredientDetails = ingredients.map((item) => item.name.toLowerCase());

  return { productDetails, ingredientDetails };
}
