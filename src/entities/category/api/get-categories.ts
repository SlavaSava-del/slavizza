import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/shared/db";
import { categories } from "@/shared/db/schema";

import { Category } from "../model/types";

export const getCategories = async (): Promise<Category[]> => {
  "use cache";

  cacheLife("days");
  cacheTag("categories");

  return db
    .select({ id: categories.id, name: categories.name })
    .from(categories)
    .orderBy(categories.id);
};
