import { cn } from "cn";

import { Category } from "@/entities/category";

import { CategoriesList } from "./categories-list";
import { Container } from "./container";
import { SortPopup } from "./sort-popup";

interface TopBarProps {
  categories: Category[];
  className?: string;
}

export function TopBar({ className, categories }: TopBarProps) {
  return (
    <div
      className={cn(
        "sticky top-0 bg-white py-5 shadow-lg shadow-black/5 z-10",
        className,
      )}
    >
      <Container className="flex items-center justify-between">
        <CategoriesList categories={categories} />
        <SortPopup />
      </Container>
    </div>
  );
}
