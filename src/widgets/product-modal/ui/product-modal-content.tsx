import { getAdditionalIngredients } from "@/entities/ingredient/server";
import { getProductVariantsAndDefault } from "@/entities/product/server";
import { ProductConfigurator } from "@/features/product-configurator";

interface ProductContentProps {
  params: Promise<{ id: string }>;
}

export async function ProductModalContent({ params }: ProductContentProps) {
  const { id } = await params;

  const [{ product, defaultVariantProduct }, ingredients] = await Promise.all([
    getProductVariantsAndDefault(id),
    getAdditionalIngredients(),
  ]);

  return (
    <ProductConfigurator
      variants={product}
      ingredients={ingredients}
      defaultVariant={defaultVariantProduct}
    />
  );
}
