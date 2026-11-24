"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useSet } from "react-use";

interface PriceRange {
  priceFrom: number;
  priceTo: number;
}

export const useProductFilters = () => {
  const searchParams = useSearchParams();

  const [priceRange, setPriceRange] = useState<PriceRange>({
    priceFrom: Number(searchParams.get("priceFrom")) || 0,
    priceTo: Number(searchParams.get("priceTo")) || 1000,
  });

  const [selectedFeatures, { toggle: toggleFeature }] = useSet(
    new Set<string>(
      searchParams.has("selectedFeatures")
        ? searchParams.get("selectedFeatures")?.split(",")
        : [],
    ),
  );

  const [selectedIngredients, { toggle: toggleIngredient }] = useSet(
    new Set<string>(
      searchParams.has("selectedIngredients")
        ? searchParams.get("selectedIngredients")?.split(",")
        : [],
    ),
  );

  return {
    priceRange,
    setPriceRange,
    selectedFeatures,
    toggleFeature,
    selectedIngredients,
    toggleIngredient,
  };
};
