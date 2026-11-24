import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { db } from "../db";
import { ingredients } from "../db/schema";
import type { Ingredients } from "../db/types";

export const getIngredients = async (): Promise<Ingredients[]> => {
  "use cache";

  cacheLife("hours");
  cacheTag("additional-ingredients");

  const ingredientsData = await db.select().from(ingredients);

  return ingredientsData;
};
