import { describe, expect, it } from "vitest";

import { calculateProductPrice } from "./calculate-product-price";

describe("calculate-product-price", () => {
  it("возвращает базовую стоимость товара", () => {
    expect(calculateProductPrice(500, [])).toBe(500);
  });

  it("прибавляет стоимость инредиентов", () => {
    const ingredients = [{ price: 80 }, { price: 50 }];

    expect(calculateProductPrice(500, ingredients)).toBe(630);
  });

  it("учитывает количество товаров", () => {
    const ingredients = [{ price: 100 }];

    expect(calculateProductPrice(500, ingredients, 2)).toBe(1200);
  });
});
