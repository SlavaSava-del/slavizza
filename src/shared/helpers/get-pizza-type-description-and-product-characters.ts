import { ProductVariant } from "@/entities/product";

export function getPizzaTypeDescriptionAndProductCharacters(
  item: ProductVariant,
) {
  const pizzaTypeDescription =
    item.pizzaType === "1"
      ? "традиционное тесто,"
      : item.pizzaType === "2"
        ? "тонкое тесто,"
        : "";

  const productCharacters = `${item.size} ${item.sizeUnit}, ${pizzaTypeDescription} ${item.weight} г`;

  return productCharacters;
}
