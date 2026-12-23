import { describe, expect, it } from "vitest";

import { isDatabaseId, parseDatabaseId } from "./database-id";

describe("database-id", () => {
  it("принимает корректный id", () => {
    expect(isDatabaseId(1)).toBe(true);
  });

  it("отклоняет недопустимые id", () => {
    expect(isDatabaseId(0)).toBe(false);
    expect(isDatabaseId(-1)).toBe(false);
    expect(isDatabaseId(1.5)).toBe(false);
    expect(isDatabaseId("1")).toBe(false);
    expect(isDatabaseId(3_234_144_134)).toBe(false);
  });

  it("преобразует строковый id в число", () => {
    expect(parseDatabaseId("12")).toBe(12);
  });

  it("возвращает null для некорректного id", () => {
    expect(parseDatabaseId("1.2")).toBe(null);
    expect(parseDatabaseId("фываф")).toBe(null);
    expect(parseDatabaseId("-1")).toBe(null);
  });
});
