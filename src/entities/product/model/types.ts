import type { Products, ProductVariants } from "@/shared/db/types";

export type Product = Products;

export type ProductVariant = ProductVariants;

export type ProductWithVariant = {
  products: Product;
  product_variants: ProductVariant;
};

export type ProductCardData = Product & {
  price: number | null;
  count: number;
};

export type ProductSizeOption = {
  name: string;
  value: number;
  disabled?: boolean;
};
