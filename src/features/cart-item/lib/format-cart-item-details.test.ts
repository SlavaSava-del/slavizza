import { describe, expect, it } from "vitest";

import { formatCartItemDetails } from "./format-cart-item-details";

describe("format-cart-item-details", () => {
  it("форматирует товар без дополнительных ингредиентов", () => {
    expect(formatCartItemDetails(30, "см", "1", 580, [])).toEqual({
      productDetails: "30 см, традиционное тесто, 580 г",
      ingredientDetails: [],
    });
  });

  it("добавляет названия ингредиентов в нижнем регистре", () => {
    const ingredients = [{ name: "Сыр" }, { name: "Бекон" }];

    expect(formatCartItemDetails(30, "см", "2", 480, ingredients)).toEqual({
      productDetails: "30 см, тонкое тесто, 480 г",
      ingredientDetails: ["сыр", "бекон"],
    });
  });
});
