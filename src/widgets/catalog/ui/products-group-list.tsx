"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { useIntersection } from "react-use";

import { ProductCard, type ProductCardData } from "@/entities/product";
import { cn } from "@/shared/lib/utils";
import { Title } from "@/shared/ui";

import { setActiveCategoryId } from "../model/category";

interface ProductsGroupListProps {
  title: string;
  products: ProductCardData[];
  categoryId: number;
  listClassname?: string;
  className?: string;
}

export function ProductsGroupList({
  title,
  products,
  categoryId,
  className,
  listClassname,
}: ProductsGroupListProps) {
  const intersectionRef = useRef<HTMLDivElement>(null!);
  const intersection = useIntersection(intersectionRef, {
    threshold: 0.4,
  });
  const searchParams = useSearchParams();

  useEffect(() => {
    if (intersection?.isIntersecting) {
      setActiveCategoryId(categoryId);
    }
  }, [categoryId, intersection?.isIntersecting, title]);

  const sortParam = searchParams.get("sort");
  const sortValue =
    sortParam === "asc" || sortParam === "desc" ? sortParam : "default";

  const productsWithPrice = products.map((item) => ({
    ...item,
    price: item.price ?? 0,
  }));

  const sortProducts =
    sortValue === "default"
      ? productsWithPrice
      : [...productsWithPrice].sort((a, b) =>
          sortValue === "asc" ? a.price - b.price : b.price - a.price,
        );

  return (
    <div className={cn("", className)} id={title} ref={intersectionRef}>
      <Title text={title} size="lg" className="mb-5 font-extrabold" />

      <div className={cn("grid grid-cols-3 gap-12.5", listClassname)}>
        {sortProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            imageUrl={product.imageUrl}
            price={product.price}
            count={product.count}
            ingredientsForProduct={product.ingredientsForProduct}
            description={product.description}
            isNew={product.isNew}
            isHit={product.isHit}
            isSuperPrice={product.isSuperPrice}
          />
        ))}
      </div>
    </div>
  );
}
