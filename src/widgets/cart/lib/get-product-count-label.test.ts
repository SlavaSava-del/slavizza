import { describe, expect, it } from "vitest";

import { getProductCountLabel } from "./get-product-count-label";

describe("get-product-count-label", () => {
  it.each([
    [0, "0 товаров"],
    [1, "1 товар"],
    [2, "2 товара"],
    [5, "5 товаров"],
    [11, "11 товаров"],
    [14, "14 товаров"],
    [21, "21 товар"],
    [22, "22 товара"],
    [25, "25 товаров"],
    [111, "111 товаров"],
  ])("правильно склоняет слово для количества %i", (quantity, expected) => {
    expect(getProductCountLabel(quantity)).toBe(expected);
  });
});
