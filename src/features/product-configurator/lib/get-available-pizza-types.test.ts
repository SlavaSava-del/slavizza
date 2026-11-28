import { describe, expect, it } from "vitest";

import { getAvailablePizzaTypes } from "./get-available-pizza-types";

describe("get-available-pizza-types", () => {
  const variants = [
    { product_variants: { size: 25, pizzaType: "1" } },
    { product_variants: { size: 30, pizzaType: "2" } },
    { product_variants: { size: 30, pizzaType: "1" } },
  ];

  it("возвращает типы выбранного размера в исходном порядке", () => {
    expect(getAvailablePizzaTypes(variants, 30)).toEqual(["2", "1"]);
  });

  it("возвращает пустой список для отсутствующего размера", () => {
    expect(getAvailablePizzaTypes(variants, 35)).toEqual([]);
  });

  it("сохраняет null для товара без теста", () => {
    const drinkVariants = [
      { product_variants: { size: 300, pizzaType: null } },
    ];

    expect(getAvailablePizzaTypes(drinkVariants, 300)).toEqual([null]);
  });
});
