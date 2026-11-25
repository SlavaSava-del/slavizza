import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/shared/db";
import { ingredients } from "@/shared/db/schema";

import type { Ingredient } from "../model/types";

export const getAdditionalIngredients = async (): Promise<Ingredient[]> => {
  "use cache";

  cacheLife("hours");
  cacheTag("additional-ingredients");

  return db
    .select({
      id: ingredients.id,
      name: ingredients.name,
      price: ingredients.price,
      imageUrl: ingredients.imageUrl,
    })
    .from(ingredients)
    .orderBy(ingredients.id);
};
