import { describe, expect, it } from "vitest";

import { parseSelectedIngredientIds } from "./parse-selected-ingredient-ids";

describe("parse-selected-ingredient-ids", () => {
  it("сохраняет только доступные ID и убирает повторы", () => {
    const result = parseSelectedIngredientIds(
      "2,abf,1,skj,,1.5,-34",
      new Set([1, 2]),
    );

    expect([...result]).toEqual([2, 1]);
  });

  it("возвращает пустой массив при отсутствии параметров", () => {
    expect(parseSelectedIngredientIds(null, new Set([1, 2])).size).toBe(0);
  });
});
