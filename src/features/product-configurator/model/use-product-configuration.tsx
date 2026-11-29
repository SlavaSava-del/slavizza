"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import type { Ingredient } from "@/entities/ingredient";
import type { ProductWithVariant } from "@/entities/product";

import { getSelectedProductVariant } from "../lib/get-selected-product-variant";
import { parseSelectedIngredientIds } from "../lib/parse-selected-ingredient-ids";

export function useProductConfiguration(
  variants: readonly ProductWithVariant[],
  defaultVariant: ProductWithVariant,
  ingredients: Ingredient[],
) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const defaultSize = defaultVariant.product_variants.size;
  const defaultPizzaType = defaultVariant.product_variants.pizzaType;

  const [{ size, pizzaType }, setSelection] = useState(() => {
    const initialVariant = getSelectedProductVariant(
      variants,
      Number(searchParams.get("size")) || defaultSize,
      searchParams.get("type") || defaultPizzaType,
      defaultVariant,
    );

    return {
      size: initialVariant.product_variants.size,
      pizzaType: initialVariant.product_variants.pizzaType,
    };
  });

  const [selectedIngredientIds, setSelectedIngredientIds] = useState(() => {
    if (!defaultVariant.products.allowAdditionalIngredients) {
      return new Set<number>();
    }

    const availableIds = new Set(ingredients.map(({ id }) => id));

    return parseSelectedIngredientIds(
      searchParams.get("ingredients"),
      availableIds,
    );
  });

  const toggleIngredient = (id: number) => {
    setSelectedIngredientIds((previousIds) => {
      const nextIds = new Set(previousIds);

      if (nextIds.has(id)) {
        nextIds.delete(id);
      } else {
        nextIds.add(id);
      }

      return nextIds;
    });
  };

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    if (size !== defaultSize) {
      params.set("size", String(size));
    } else {
      params.delete("size");
    }

    if (
      pizzaType !== null &&
      (size !== defaultSize || pizzaType !== defaultPizzaType)
    ) {
      params.set("type", pizzaType);
    } else {
      params.delete("type");
    }

    if (selectedIngredientIds.size > 0) {
      params.set("ingredients", [...selectedIngredientIds].join(","));
    } else {
      params.delete("ingredients");
    }

    const newQuery = params.toString();
    const currentQuery = searchParams.toString();

    if (newQuery !== currentQuery) {
      router.replace(newQuery ? `${pathname}?${newQuery}` : pathname, {
        scroll: false,
      });
    }
  }, [
    size,
    pizzaType,
    selectedIngredientIds,
    searchParams,
    router,
    pathname,
    defaultPizzaType,
    defaultSize,
  ]);

  return {
    size,
    pizzaType,
    setSelection,
    selectedIngredientIds,
    toggleIngredient,
  };
}
