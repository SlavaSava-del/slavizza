import { CreateCartItem } from "@/entities/cart";
import { isDatabaseId } from "@/shared/lib/database-id";

export function isCreateCartItem(value: unknown): value is CreateCartItem {
  if (
    typeof value !== "object" ||
    value === null ||
    !("productVariantId" in value) ||
    !("ingredients" in value)
  ) {
    return false;
  }

  const { productVariantId, ingredients } = value;

  return (
    isDatabaseId(productVariantId) &&
    Array.isArray(ingredients) &&
    ingredients.every(isDatabaseId)
  );
}

export function isUpdateQuantityBody(
  value: unknown,
): value is { quantity: number } {
  if (typeof value !== "object" || value === null || !("quantity" in value)) {
    return false;
  }

  const { quantity } = value;

  return (
    typeof quantity === "number" &&
    Number.isInteger(quantity) &&
    quantity >= 1 &&
    quantity <= 99
  );
}
