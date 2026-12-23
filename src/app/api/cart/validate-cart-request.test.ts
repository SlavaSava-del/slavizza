import { describe, expect, it } from "vitest";

import {
  isCreateCartItem,
  isUpdateQuantityBody,
} from "./validate-cart-request";

describe("isCreateCartItem", () => {
  it("принимает корректные данные товара", () => {
    expect(
      isCreateCartItem({
        productVariantId: 1,
        ingredients: [2, 3],
      }),
    ).toBe(true);
  });

  it("принимает товар без дополнительных ингредиентов", () => {
    expect(
      isCreateCartItem({
        productVariantId: 1,
        ingredients: [],
      }),
    ).toBe(true);
  });

  it("отклоняет некорректный ID товара", () => {
    expect(
      isCreateCartItem({
        productVariantId: -1,
        ingredients: [],
      }),
    ).toBe(false);
  });

  it("отклоняет некорректные ID ингредиентов", () => {
    expect(
      isCreateCartItem({
        productVariantId: 1,
        ingredients: [2, "3"],
      }),
    ).toBe(false);
  });

  it("отклоняет данные неправильной структуры", () => {
    expect(isCreateCartItem(null)).toBe(false);
    expect(isCreateCartItem({})).toBe(false);
    expect(isCreateCartItem({ productVariantId: 1 })).toBe(false);
  });
});

describe("isUpdateQuantityBody", () => {
  it("принимает допустимое количество", () => {
    expect(isUpdateQuantityBody({ quantity: 1 })).toBe(true);
    expect(isUpdateQuantityBody({ quantity: 99 })).toBe(true);
  });

  it("отклоняет количество вне диапазона", () => {
    expect(isUpdateQuantityBody({ quantity: 0 })).toBe(false);
    expect(isUpdateQuantityBody({ quantity: 100 })).toBe(false);
  });

  it("отклоняет неправильный тип количества", () => {
    expect(isUpdateQuantityBody({ quantity: "2" })).toBe(false);
    expect(isUpdateQuantityBody({ quantity: 1.5 })).toBe(false);
  });

  it("отклоняет данные неправильной структуры", () => {
    expect(isUpdateQuantityBody(null)).toBe(false);
    expect(isUpdateQuantityBody({})).toBe(false);
  });
});
