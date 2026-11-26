import { describe, expect, it } from "vitest";

import { selectDefaultVariant } from "./select-default-variant";

describe("select-default-variant", () => {
  const first = { product_variants: { isDefault: false } };
  const marked = { product_variants: { isDefault: true } };

  it("выбирает отмеченный вариант, даже если он второй", () => {
    expect(selectDefaultVariant([first, marked])).toBe(marked);
  });

  it("берем первый вариант, если нет ни одного отмеченного", () => {
    const second = { product_variants: { isDefault: false } };

    expect(selectDefaultVariant([first, second])).toBe(first);
  });

  it("возвращает undefined для пустого списка", () => {
    expect(selectDefaultVariant([])).toBe(undefined);
  });
});
