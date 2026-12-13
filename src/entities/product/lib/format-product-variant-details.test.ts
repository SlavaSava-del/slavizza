import { describe, expect, it } from "vitest";

import { ProductVariant } from "../model/types";
import { formatProductVariantDetails } from "./format-product-variant-details";

function createProductVariant(
  characters: Partial<ProductVariant> = {},
): ProductVariant {
  return {
    id: 1,
    price: 500,
    imageUrl: "/pizza.webp",
    size: 30,
    sizeUnit: "см",
    pizzaType: "1",
    weight: 580,
    isDefault: true,
    productId: 1,
    ...characters,
  };
}

describe("formatProductVariantDetails", () => {
  it("форматирует характеристики традиционной пиццы", () => {
    const variant = createProductVariant();

    const result = formatProductVariantDetails(
      variant.size,
      variant.sizeUnit,
      variant.pizzaType,
      variant.weight,
    );

    expect(result).toBe("30 см, традиционное тесто, 580 г");
  });

  it("форматирует характеристики пиццы на тонком тесте", () => {
    const variant = createProductVariant({
      pizzaType: "2",
      weight: 480,
    });

    const result = formatProductVariantDetails(
      variant.size,
      variant.sizeUnit,
      variant.pizzaType,
      variant.weight,
    );

    expect(result).toBe("30 см, тонкое тесто, 480 г");
  });

  it("не добавляет тип теста обычному товару", () => {
    const variant = createProductVariant({
      pizzaType: null,
      size: 300,
      sizeUnit: "мл",
      weight: 300,
    });

    const result = formatProductVariantDetails(
      variant.size,
      variant.sizeUnit,
      variant.pizzaType,
      variant.weight,
    );

    expect(result).toBe("300 мл, 300 г");
  });

  it("не выводит отсутствующий вес", () => {
    const variant = createProductVariant({
      pizzaType: null,
      weight: null,
      sizeUnit: "шт",
      size: 1,
    });

    const result = formatProductVariantDetails(
      variant.size,
      variant.sizeUnit,
      variant.pizzaType,
      variant.weight,
    );

    expect(result).toBe("1 шт");
  });
});
