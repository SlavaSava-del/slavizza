"use client";

import { Suspense } from "react";

import type { Category } from "@/entities/category";
import type { ProductCardData } from "@/entities/product";
import {
  ProductFilters,
  ProductFiltersSkeleton,
} from "@/features/product-filters";
import { cn } from "@/shared/lib/utils";
import { Container } from "@/shared/ui";

import { useCatalogGroup } from "../model/use-catalog-group";
import { ProductsGroupList } from "./products-group-list";
import { TopBar } from "./top-bar";
import { NotFoundProducts } from "./not-found-products";

interface CatalogProductsProps {
  categories: Category[];
  products: ProductCardData[];
  className?: string;
}

export function CatalogProducts({
  categories,
  products,
  className,
}: CatalogProductsProps) {
  const visibleGroups = useCatalogGroup(categories, products);

  return (
    <>
      <TopBar categories={visibleGroups} />

      <Container className="mt-10 pb-14">
        <div className="flex gap-15">
          <div className="w-62.5">
            <Suspense fallback={<ProductFiltersSkeleton />}>
              <ProductFilters />
            </Suspense>
          </div>

          <div className={cn("flex flex-1 flex-col gap-16", className)}>
            {visibleGroups.length === 0 && <NotFoundProducts />}

            {visibleGroups.map(({ id, name, products }) => (
              <ProductsGroupList
                key={id}
                categoryId={id}
                title={name}
                products={products}
              />
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
