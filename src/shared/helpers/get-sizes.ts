import type { Variant } from "../components/shared/group-variants";
import type { Product } from "../components/shared/modals/choose-product-modal";

export function getSizesProduct(product: Product[]): Variant[] {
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
