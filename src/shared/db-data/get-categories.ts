import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { db } from "../db";
import { categories } from "../db/schema";
import type { Categories } from "../db/types";

export const getCategories = async (): Promise<Categories[]> => {
  "use cache";

  cacheLife("days");
  cacheTag("categories");

  const categoriesData = await db.select().from(categories);

  return categoriesData;
};
