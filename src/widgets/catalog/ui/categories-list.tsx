"use client";

import type { Category } from "@/entities/category";
import { cn } from "@/shared/lib/utils";

import { useActiveCategoryId } from "../model/category";

interface CategoriesListProps {
  categories: Category[];
  className?: string;
}

export function CategoriesList({ className, categories }: CategoriesListProps) {
  const activeCategoryId = useActiveCategoryId();

  return (
    <div
      className={cn("inline-flex gap-1 bg-gray-50 p-1 rounded-2xl", className)}
    >
      {categories.map(({ name, id }) => (
        <a
          key={id}
          href={`/#${name}`}
          className={cn(
            "flex items-center font-bold h-11 rounded-2xl px-5",
            activeCategoryId === id &&
              "bg-white shadow-md shadow-gray-200 text-primary",
          )}
        >
          {name}
        </a>
      ))}
    </div>
  );
}
