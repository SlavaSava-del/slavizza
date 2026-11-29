import type { ProductWithVariant } from "@/entities/product";

export const getSelectedProductVariant = (
  variants: readonly ProductWithVariant[],
  size: number,
  pizzaType: string | null,
  defaultVariant: ProductWithVariant,
): ProductWithVariant => {
  return (
    variants.find(
      ({ product_variants: variant }) =>
        variant.size === size && variant.pizzaType === pizzaType,
    ) ?? defaultVariant
  );
};
