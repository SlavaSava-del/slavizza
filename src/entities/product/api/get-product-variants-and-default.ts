import "server-only";

import { eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/shared/db";
import { products, productVariants } from "@/shared/db/schema";

import { selectDefaultVariant } from "../lib/select-default-variant";
import type { ProductWithVariant } from "../model/types";

export const getProductVariantsAndDefault = async (
  id: string,
): Promise<{
  variants: ProductWithVariant[];
  defaultVariant: ProductWithVariant;
} | null> => {
  "use cache";

  cacheLife("minutes");

  const productId = Number(id);

  if (!/^\d+$/.test(id) || productId < 1 || productId > 2_147_483_647) {
    return null;
  }

  cacheTag(`product-modal-${id}`);

  const variants = await db
    .select()
    .from(products)
    .innerJoin(productVariants, eq(products.id, productVariants.productId))
    .where(eq(products.id, productId));

  const defaultVariant = selectDefaultVariant(variants);

  if (!defaultVariant) {
    return null;
  }

  return { variants, defaultVariant };
};
