import { ProductVariant } from "@/entities/product";

export function formatProductVariantDetails(variant: ProductVariant): string {
  const details = [`${variant.size} ${variant.sizeUnit}`];

  const doughType =
    variant.pizzaType === "1"
      ? "традиционное тесто"
      : variant.pizzaType === "2"
        ? "тонкое тесто"
        : null;

  if (doughType) {
    details.push(doughType);
  }

  if (variant.weight !== null) {
    details.push(`${variant.weight} г`);
  }

  return details.join(", ");
}
