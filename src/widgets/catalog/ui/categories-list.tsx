"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import type { Category } from "@/entities/category";
import { cn } from "@/shared/lib/utils";

import { useActiveCategoryId } from "../model/category";

interface CategoriesListProps {
  categories: Category[];
  className?: string;
}

export function CategoriesList({ className, categories }: CategoriesListProps) {
  const activeCategoryId = useActiveCategoryId();
  const searchParams = useSearchParams();
  const query = searchParams.toString();

  return (
    <div
      className={cn("inline-flex gap-1 bg-gray-50 p-1 rounded-2xl", className)}
    >
      {categories.length === 0 ? (
        <p className="flex items-center font-bold h-11 px-5">
          Нет доступных категорий
        </p>
      ) : (
        categories.map(({ name, id }) => (
          <Link
            key={id}
            href={`${query ? `/?${query}` : "/"}#${encodeURI(name)}`}
            className={cn(
              "flex items-center font-bold h-11 rounded-2xl px-5",
              activeCategoryId === id &&
                "bg-white shadow-md shadow-gray-200 text-primary",
            )}
          >
            {name}
          </Link>
        ))
      )}
    </div>
  );
}
