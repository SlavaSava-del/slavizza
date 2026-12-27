"use client";

import { useSearchParams } from "next/navigation";

import { Category } from "@/entities/category";
import { ProductCardData } from "@/entities/product";

const DEFAULT_MIN_PRICE = 0;
const DEFAULT_MAX_PRICE = 1000;

export function useCatalogGroup(
  categories: Category[],
  products: ProductCardData[],
) {
  const searchParams = useSearchParams();

  const features = (searchParams.get("selectedFeatures") ?? "")
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);

  const selectedIngredients = (searchParams.get("selectedIngredients") ?? "")
    .split(",")
    .map((name) => name.trim().toLowerCase())
    .filter(Boolean);

  const minPrice = Number(searchParams.get("priceFrom") ?? DEFAULT_MIN_PRICE);
  const maxPrice = Number(searchParams.get("priceTo") ?? DEFAULT_MAX_PRICE);

  const showHit = features.includes("hit");
  const showNew = features.includes("new");
  const showSuperPrice = features.includes("superPrice");

  const filteredProducts = products.filter((product) => {
    const { price } = product;

    if (price === null || price < minPrice || price > maxPrice) {
      return false;
    }

    const matchesFeatures =
      (showHit && product.isHit) ||
      (showNew && product.isNew) ||
      (showSuperPrice && product.isSuperPrice);

    if (features.length > 0 && !matchesFeatures) {
      return false;
    }

    if (selectedIngredients.length === 0) {
      return true;
    }

    const ingredients = new Set(
      (product.ingredientsForProduct ?? []).map((name) =>
        name.trim().toLowerCase(),
      ),
    );

    return selectedIngredients.every((name) => ingredients.has(name));
  });

  const visibleGroups = categories
    .map((category) => ({
      ...category,
      products: filteredProducts.filter(
        (product) => product.categoryId === category.id,
      ),
    }))
    .filter((group) => group.products.length > 0);

  return visibleGroups;
}
