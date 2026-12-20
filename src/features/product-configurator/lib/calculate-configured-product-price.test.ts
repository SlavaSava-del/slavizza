import { describe, expect, it } from "vitest";

import { calculateConfiguredProductPrice } from "./calculate-configured-product-price";

describe("calculate-configured-product-price", () => {
  const ingredients = [
    { id: 1, price: 100 },
    { id: 2, price: 50 },
    { id: 3, price: 70 },
  ];

  it("возвращает базовую цену без выбранных добавок", () => {
    expect(calculateConfiguredProductPrice(500, ingredients, new Set())).toBe(
      500,
    );
  });

  it("прибавляет цену только выбранных товаров", () => {
    expect(
      calculateConfiguredProductPrice(500, ingredients, new Set([1, 2])),
    ).toBe(650);
  });

  it("пропускает неизвестный id добавки", () => {
    expect(
      calculateConfiguredProductPrice(500, ingredients, new Set([3, 999])),
    ).toBe(570);
  });
});
