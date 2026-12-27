import { Suspense } from "react";

import { getCategories } from "@/entities/category/server";
import { getProducts } from "@/entities/product/server";

import { CatalogProducts } from "./catalog-products";

export async function Catalog() {
  const [productsData, categoriesData] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <Suspense fallback={null}>
      <CatalogProducts categories={categoriesData} products={productsData} />
    </Suspense>
  );
}
