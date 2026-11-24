import "server-only";

import { eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/shared/db";
import { products, productVariants } from "@/shared/db/schema";

import { ProductWithVariant } from "../model/types";

export const getProductVariantsAndDefault = async (
  id: string,
): Promise<{
  product: ProductWithVariant[];
  defaultVariantProduct: ProductWithVariant;
}> => {
  "use cache";

  cacheLife("minutes");
  cacheTag(`product-modal-${id}`);

  const product = await db
    .select()
    .from(products)
    .innerJoin(productVariants, eq(products.id, productVariants.productId))
    .where(eq(products.id, Number(id)));

  const defaultVariantProduct =
    product.find((item) => item.product_variants.isDefault) ?? product[0];

  return { product, defaultVariantProduct };
};
