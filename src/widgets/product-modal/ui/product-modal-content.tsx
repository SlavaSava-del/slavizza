import { notFound } from "next/navigation";

import { getAdditionalIngredients } from "@/entities/ingredient/server";
import { getProductVariantsAndDefault } from "@/entities/product/server";
import { ProductConfigurator } from "@/features/product-configurator";

interface ProductContentProps {
  params: Promise<{ id: string }>;
}

export async function ProductModalContent({ params }: ProductContentProps) {
  const { id } = await params;

  const [result, ingredients] = await Promise.all([
    getProductVariantsAndDefault(id),
    getAdditionalIngredients(),
  ]);

  if (!result) {
    return notFound();
  }

  const { variants, defaultVariant } = result;

  return (
    <ProductConfigurator
      variants={variants}
      ingredients={ingredients}
      defaultVariant={defaultVariant}
    />
  );
}
