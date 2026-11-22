import { ProductWithVariant } from "@/entities/product";

export const getSelectedProduct = (
  product: ProductWithVariant[],
  size: number,
  type: string | null,
): ProductWithVariant => {
  return (
    product.find(
      (item) =>
        item.product_variants.size === size &&
        item.product_variants.pizzaType === type,
    ) ?? product[0]
  );
};
