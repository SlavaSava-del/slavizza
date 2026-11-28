import type { ProductVariant } from "@/entities/product";

type VariantWithSizeAndPizzaType = {
  product_variants: Pick<ProductVariant, "size" | "pizzaType">;
};

export function getAvailablePizzaTypes(
  variants: readonly VariantWithSizeAndPizzaType[],
  size: number,
): (string | null)[] {
  return variants
    .filter(({ product_variants }) => product_variants.size === size)
    .map(({ product_variants }) => product_variants.pizzaType);
}
