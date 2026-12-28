"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { Input, Slider, Title } from "@/shared/ui";

import { useIngredientFilterOptions } from "../model/use-ingredient-filter-options";
import { useProductFilters } from "../model/use-product-filters";
import { CheckboxFiltersGroup } from "./checkbox-filters-group";

export function ProductFilters() {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const { ingredients, isLoading } = useIngredientFilterOptions();
  const {
    priceRange,
    setPriceRange,
    selectedFeatures,
    toggleFeature,
    selectedIngredients,
    toggleIngredient,
  } = useProductFilters();

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());

      if (priceRange.priceFrom !== 0) {
        params.set("priceFrom", String(priceRange.priceFrom));
      } else {
        params.delete("priceFrom");
      }

      if (priceRange.priceTo !== 1000) {
        params.set("priceTo", String(priceRange.priceTo));
      } else {
        params.delete("priceTo");
      }

      if (selectedFeatures.size > 0) {
        params.set("selectedFeatures", [...selectedFeatures].join(","));
      } else {
        params.delete("selectedFeatures");
      }

      if (selectedIngredients.size > 0) {
        params.set("selectedIngredients", [...selectedIngredients].join(","));
      } else {
        params.delete("selectedIngredients");
      }

      const query = params.toString();
      const url = query ? `/?${query}` : "/";

      if (query === searchParams.toString()) {
        return;
      }

      window.history.replaceState(null, "", url);
    }, 100);

    return () => clearTimeout(timeout);
  }, [
    selectedIngredients,
    selectedFeatures,
    priceRange,
    searchParams,
    pathname,
  ]);

  return (
    <>
      <Title text="Фильтрация" size="sm" className="mb-5 font-bold" />

      <CheckboxFiltersGroup
        title="Особенности"
        className="mt-5"
        items={[
          { text: "Популярное", value: "hit" },
          { text: "Новинки", value: "new" },
          { text: "Суперцена", value: "superPrice" },
        ]}
        onClickCheckBox={toggleFeature}
        selectedValues={selectedFeatures}
        name="features"
      />

      <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
        <p className="font-bold mb-3">Цена от и до:</p>

        <div className="flex gap-3 mb-5">
          <Input
            type="number"
            placeholder="0"
            min={0}
            max={1000}
            value={priceRange.priceFrom}
            onChange={(e) =>
              setPriceRange((prev) => ({
                ...prev,
                priceFrom: +e.target.value,
              }))
            }
          />
          <Input
            type="number"
            placeholder="1000"
            min={0}
            max={1000}
            value={priceRange.priceTo}
            onChange={(e) =>
              setPriceRange((prev) => ({
                ...prev,
                priceTo: +e.target.value,
              }))
            }
          />
        </div>

        <Slider
          value={[priceRange.priceFrom, priceRange.priceTo]}
          min={0}
          max={1000}
          step={10}
          onValueChange={(value) => {
            if (typeof value === "number") return;

            setPriceRange((prev) => ({
              ...prev,
              priceFrom: value[0],
              priceTo: value[1],
            }));
          }}
          className="mx-auto w-full max-w-xs"
        />
      </div>

      <CheckboxFiltersGroup
        title="Ингридиенты"
        className="mt-5"
        limit={6}
        loading={isLoading}
        items={ingredients}
        onClickCheckBox={toggleIngredient}
        selectedValues={selectedIngredients}
        name="ingredients"
      />
    </>
  );
}
