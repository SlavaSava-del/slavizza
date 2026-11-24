"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useSet } from "react-use";

import type { ProductWithVariant } from "@/entities/product";

export function useProductConfiguration(defaultVariant: ProductWithVariant) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const defaultSize = defaultVariant.product_variants.size;
  const defaultPizzaType = defaultVariant.product_variants.pizzaType;

  const [size, setSize] = useState(
    Number(searchParams.get("size")) || defaultSize,
  );
  const [pizzaType, setPizzaType] = useState(
    searchParams.get("type") || defaultPizzaType,
  );

  const [selectedIngredientIds, { toggle: toggleIngredient }] = useSet(
    new Set<number>(
      searchParams.has("ingredients")
        ? searchParams.get("ingredients")?.split(",").map(Number)
        : [],
    ),
  );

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
    setSize,
    pizzaType,
    setPizzaType,
    selectedIngredientIds,
    toggleIngredient,
  };
}
