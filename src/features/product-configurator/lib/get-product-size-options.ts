import { ProductSizeOption, ProductWithVariant } from "@/entities/product";

export function getProductSizeOptions(
  variants: ProductWithVariant[],
): ProductSizeOption[] {
  return [
    ...new Map(
      variants.map(({ product_variants: variant }) => [
        variant.size,
        {
          name: variant.size + variant.sizeUnit,
          value: variant.size,
        },
      ]),
    ).values(),
  ];
}
