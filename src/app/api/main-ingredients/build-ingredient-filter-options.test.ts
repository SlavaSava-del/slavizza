import { describe, expect, it } from "vitest";

import { buildIngredientFilterOptions } from "./build-ingredient-filter-options";

describe("build-ingredient-filter-options", () => {
  it("убирает повторы и сохраняет порядок первого появления", () => {
    const result = buildIngredientFilterOptions([
      { ingredients: ["  ТОМАТЫ ", "базилик"] },
      { ingredients: ["Томаты", "сыр"] },
    ]);

    expect(result).toEqual([
      { text: "Томаты", value: "томаты" },
      { text: "Базилик", value: "базилик" },
      { text: "Сыр", value: "сыр" },
    ]);
  });

  it("пропускает отсутствующие и пустые ингредиенты", () => {
    const result = buildIngredientFilterOptions([
      { ingredients: null },
      { ingredients: [] },
      { ingredients: ["       ", "", "сыр"] },
    ]);

    expect(result).toEqual([{ text: "Сыр", value: "сыр" }]);
  });

  it("возвращает пустой список, если товаров нет", () => {
    expect(buildIngredientFilterOptions([])).toEqual([]);
  });
});
