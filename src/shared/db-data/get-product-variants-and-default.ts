import "server-only";

import { eq } from "drizzle-orm";
import type { Product } from "../components/shared/modals/choose-product-modal";
import { db } from "../db";
import { products, productVariants } from "../db/schema";
import { cacheLife, cacheTag } from "next/cache";

export const getProductVariantsAndDefault = async (
  id: string,
): Promise<{ product: Product[]; defaultVariantProduct: Product }> => {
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
