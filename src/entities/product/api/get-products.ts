import "server-only";

import { count, eq, getColumns, min } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/shared/db";
import { products, productVariants } from "@/shared/db/schema";

import type { ProductCardData } from "../model/types";

export const getProducts = async (): Promise<ProductCardData[]> => {
  "use cache";

  cacheLife("hours");
  cacheTag("products");

  const productsData = await db
    .select({
      ...getColumns(products),
      price: min(productVariants.price),
      count: count(productVariants.price),
    })
    .from(products)
    .innerJoin(productVariants, eq(products.id, productVariants.productId))
    .groupBy(products.id);

  return productsData;
};
