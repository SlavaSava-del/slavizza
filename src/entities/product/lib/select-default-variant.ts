export function selectDefaultVariant<
  T extends { product_variants: { isDefault: boolean } },
>(variants: readonly T[]): T | undefined {
  return (
    variants.find((item) => item.product_variants.isDefault) ?? variants[0]
  );
}
