import { NextResponse } from "next/server";

import { db } from "@/shared/db";
import { products } from "@/shared/db/schema";

import { buildIngredientFilterOptions } from "./build-ingredient-filter-options";

export async function GET() {
  const rows = await db
    .select({ ingredients: products.ingredientsForProduct })
    .from(products);

  return NextResponse.json(buildIngredientFilterOptions(rows));
}
