"use client";

import Image from "next/image";

import {
  formatProductVariantDetails,
  PizzaImage,
  type ProductWithVariant,
} from "@/entities/product";
import type { Ingredients } from "@/shared/db/types";
import { cn } from "@/shared/lib/utils";
import {
  Button,
  Title,
  type VariantOption,
  VariantSelector,
} from "@/shared/ui";

import { getProductSizeOptions } from "../lib/get-product-size-options";
import { getSelectedProductVariant } from "../lib/get-selected-product-variant";
import { useProductConfiguration } from "../model/use-product-configuration";
import { AdditionalIngredientOption } from "./additional-ingredient-option";

interface ProductConfiguratorProps {
  variants: ProductWithVariant[];
  ingredients: Ingredients[];
  defaultVariant: ProductWithVariant;
  className?: string;
}

export function ProductConfigurator({
  variants,
  ingredients,
  defaultVariant,
  className,
}: ProductConfiguratorProps) {
  const {
    size,
    setSize,
    pizzaType,
    setPizzaType,
    selectedIngredientIds,
    toggleIngredient,
  } = useProductConfiguration(defaultVariant);

  function handleChangeSize(value: number) {
    const availableTypes = variants
      .filter((item) => item.product_variants.size === value)
      .map((item) => item.product_variants.pizzaType);

    setSize(value);

    if (pizzaType && !availableTypes.includes(pizzaType)) {
      setPizzaType(availableTypes[0] ?? null);
    }
  }

  const sizes = getProductSizeOptions(variants);
  const selectedProduct = getSelectedProductVariant(variants, size, pizzaType);
  const availablePizzaTypes = variants
    .filter((item) => item.product_variants.size === size)
    .map((item) => item.product_variants.pizzaType);

  const pizzaTypes: VariantOption[] = [
    { name: "Традиционное", value: 1 },
    { name: "Тонкое", value: 2 },
  ].map((item) => ({
    ...item,
    disabled: !availablePizzaTypes.includes(String(item.value)),
  }));

  const selectedProductVariants = selectedProduct.product_variants;
  const defaultVariantProduct = defaultVariant.products;

  const productDetails = formatProductVariantDetails(selectedProductVariants);

  const totalPrice =
    selectedProductVariants.price +
    ingredients.reduce(
      (acc, item) =>
        selectedIngredientIds.has(item.id) ? acc + item.price : acc,
      0,
    );

  return (
    <div
      className={cn(
        "grid grid-cols-[55%_45%] h-full overflow-hidden grid-rows-1 items-center z-30",
        className,
      )}
    >
      {pizzaType !== null ? (
        <PizzaImage
          imageUrl={selectedProductVariants.imageUrl}
          size={size}
          alt={selectedProduct.products.name}
        />
      ) : (
        <Image
          src={selectedProductVariants.imageUrl}
          alt={selectedProduct.products.name}
          width={500}
          height={500}
          className="h-auto w-full object-contain p-7"
        />
      )}

      <div className="flex flex-col bg-[#FCFCFC] h-full rounded-r-3xl">
        <div className="modal-scrollbar overscroll-contain mr-3 mt-2 min-h-0 overflow-y-auto overflow-x-hidden flex-1 p-7">
          <Title
            text={defaultVariantProduct.name}
            size="md"
            className="font-extrabold"
          />

          <p className="text-gray-400 mb-1">{productDetails}</p>

          <p className="font-medium text-sm text-gray-700 mb-4 leading-tight">
            {defaultVariantProduct.ingredientsForProduct !== null
              ? defaultVariantProduct.ingredientsForProduct?.join(", ")
              : defaultVariantProduct.description !== null
                ? defaultVariantProduct.description
                : "Для этого продукта неизвестно описание."}
          </p>

          <div className="flex flex-col gap-2 mb-4">
            <VariantSelector
              onChange={(value) => handleChangeSize(value)}
              items={sizes}
              selectedValue={size}
            />

            {pizzaType !== null && (
              <VariantSelector
                items={pizzaTypes}
                selectedValue={Number(pizzaType)}
                onChange={(value) => setPizzaType(String(value))}
              />
            )}
          </div>

          {defaultVariantProduct.allowAdditionalIngredients &&
            ingredients.length > 0 && (
              <>
                <Title
                  size="sm"
                  className="font-bold mb-1"
                  text="Добавить по вкусу"
                />

                <div className="grid grid-cols-3 gap-5 mb-6">
                  {ingredients.map((item) => (
                    <AdditionalIngredientOption
                      key={item.id}
                      name={item.name}
                      price={item.price}
                      imageUrl={item.imageUrl}
                      onToggle={() => toggleIngredient(item.id)}
                      selected={selectedIngredientIds.has(item.id)}
                    />
                  ))}
                </div>
              </>
            )}
        </div>

        <div className="p-6 bg-[#FCFCFC] z-30 rounded-br-3xl">
          <Button className="h-13.75 px-10 font-bold text-lg rounded-[18px] w-full">
            Добавить в корзину за {totalPrice} ₽
          </Button>
        </div>
      </div>
    </div>
  );
}
