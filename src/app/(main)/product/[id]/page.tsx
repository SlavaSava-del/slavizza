import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { getProductVariantsAndDefault } from "@/entities/product/server";
import {
  ProductModalContent,
  ProductModalShell,
  ProductModalSkeleton,
} from "@/widgets/product-modal";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;

  const result = await getProductVariantsAndDefault(id);

  if (!result) {
    return notFound();
  }

  const { defaultVariant } = result;

  return {
    title: defaultVariant.product_variants.pizzaType
      ? `Пицца ${defaultVariant.products.name}`
      : defaultVariant.products.name,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={null}>
      <ProductModalShell>
        <Suspense fallback={<ProductModalSkeleton />}>
          <ProductModalContent params={params} />
        </Suspense>
      </ProductModalShell>
    </Suspense>
  );
}
