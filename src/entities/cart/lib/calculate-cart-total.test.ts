import { describe, expect, it } from "vitest";

import { calculateCartTotal } from "./calculate-cart-total";

describe("calculate-cart-total", () => {
  it("возвращает 0 для пустой корзины", () => {
    expect(calculateCartTotal([])).toBe(0);
  });

  it("расчитывает стоимость нескольких позиций", () => {
    const cartItems = [
      {
        quantity: 2,
        productVariant: { price: 350 },
        ingredients: [{ price: 100 }],
      },
      {
        quantity: 1,
        productVariant: { price: 500 },
        ingredients: [],
      },
    ];

    expect(calculateCartTotal(cartItems)).toBe(1400);
  });
});
