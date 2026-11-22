import { ProductWithVariant } from "@/entities/product";

export const getSelectedProductVariant = (
  variants: ProductWithVariant[],
  size: number,
  pizzaType: string | null,
): ProductWithVariant => {
  return (
    variants.find(
      ({ product_variants: variant }) =>
        variant.size === size && variant.pizzaType === pizzaType,
    ) ?? variants[0]
  );
};
