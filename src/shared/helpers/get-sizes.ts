import { ProductSizeOption, ProductWithVariant } from "@/entities/product";

export function getSizesProduct(
  product: ProductWithVariant[],
): ProductSizeOption[] {
  return [
    ...new Map(
      product.map((item) => [
        item.product_variants.size,
        {
          name: item.product_variants.size + item.product_variants.sizeUnit,
          value: item.product_variants.size,
        },
      ]),
    ).values(),
  ];
}
