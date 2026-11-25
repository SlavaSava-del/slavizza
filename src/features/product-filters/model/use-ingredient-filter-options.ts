"use client";

import { useEffect, useState } from "react";

import {
  getIngredientFilterOptions,
  IngredientFilterOption,
} from "../api/get-ingredient-filter-options";

export const useIngredientFilterOptions = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [ingredients, setIngredients] = useState<IngredientFilterOption[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadIngredients() {
      try {
        const options = await getIngredientFilterOptions(controller.signal);

        if (!controller.signal.aborted) {
          setIngredients(options);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadIngredients();

    return () => controller.abort();
  }, []);

  return { ingredients, isLoading };
};
