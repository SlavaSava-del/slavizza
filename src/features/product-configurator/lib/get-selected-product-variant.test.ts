import { describe, expect, it } from "vitest";

import type { ProductWithVariant } from "@/entities/product";

import { getSelectedProductVariant } from "./get-selected-product-variant";

const defaultVariant: ProductWithVariant = {
  products: {
    id: 1,
    name: "Пицца",
    imageUrl: "/pizza.webp",
    ingredientsForProduct: null,
    allowAdditionalIngredients: true,
    description: null,
    categoryId: 1,
    isNew: false,
    isHit: false,
    isSuperPrice: false,
  },
  product_variants: {
    id: 1,
    productId: 1,
    size: 30,
    sizeUnit: "см",
    pizzaType: "1",
    price: 500,
    weight: null,
    imageUrl: "/pizza.webp",
    isDefault: true,
  },
};

const thinVariant: ProductWithVariant = {
  ...defaultVariant,
  product_variants: {
    ...defaultVariant.product_variants,
    id: 2,
    pizzaType: "2",
    isDefault: false,
  },
};

const variants = [defaultVariant, thinVariant];

describe("get-selected-product-variant", () => {
  it("находит нужный тип теста среди вариантов одного размера", () => {
    expect(getSelectedProductVariant(variants, 30, "2", defaultVariant)).toBe(
      thinVariant,
    );
  });

  it("возвращает вариант по умолчанию при неизвестном размере", () => {
    expect(getSelectedProductVariant(variants, 999, "2", defaultVariant)).toBe(
      defaultVariant,
    );
  });

  it("возвращает тип по умолчанию при недоступном типе теста", () => {
    expect(getSelectedProductVariant(variants, 30, "3", defaultVariant)).toBe(
      defaultVariant,
    );
  });
});
