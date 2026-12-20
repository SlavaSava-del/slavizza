import { describe, expect, it } from "vitest";

import type { UserCart } from "../model/types";
import { prepareCartSummary } from "./prepare-cart-summary";

describe("prepare-cart-summary", () => {
  it("обрабатывает отсутствие корзины", () => {
    expect(prepareCartSummary(null)).toEqual({
      cartItems: [],
      totalAmount: 0,
    });
  });

  it("обрабатывает пустую корзину", () => {
    const cart: UserCart = {
      id: 1,
      userId: null,
      totalAmount: 0,
      cartItems: [],
    };

    expect(prepareCartSummary(cart)).toEqual({
      cartItems: [],
      totalAmount: 0,
    });
  });

  it("преобразует данные позиции и расчитывает её стоимость", () => {
    const cart: UserCart = {
      id: 1,
      userId: null,
      totalAmount: 1200,
      cartItems: [
        {
          id: 1,
          cartId: 1,
          productVariantId: 1,
          quantity: 2,
          ingredients: [
            { id: 1, name: "Сыр", price: 100, imageUrl: "/cheese.png" },
          ],
          productVariant: {
            id: 1,
            productId: 1,
            imageUrl: "/pizza-30.png",
            price: 500,
            size: 30,
            sizeUnit: "см",
            pizzaType: "1",
            weight: 600,
            isDefault: true,
            product: {
              id: 1,
              name: "Пепперони",
              imageUrl: "/pizza.png",
              description: null,
              ingredientsForProduct: null,
              allowAdditionalIngredients: true,
              categoryId: 1,
              isNew: false,
              isHit: false,
              isSuperPrice: false,
            },
          },
        },
      ],
    };

    expect(prepareCartSummary(cart)).toEqual({
      totalAmount: 1200,
      cartItems: [
        {
          id: 1,
          quantity: 2,
          name: "Пепперони",
          imageUrl: "/pizza-30.png",
          price: 1200,
          size: 30,
          sizeUnit: "см",
          pizzaType: "1",
          weight: 600,
          ingredients: [
            { id: 1, name: "Сыр", price: 100, imageUrl: "/cheese.png" },
          ],
        },
      ],
    });
  });
});
