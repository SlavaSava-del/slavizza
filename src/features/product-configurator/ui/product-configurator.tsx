"use client";

import { LoaderCircle } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { addToCart, useCartLoading } from "@/entities/cart";
import { Ingredient } from "@/entities/ingredient";
import {
  formatProductVariantDetails,
  PizzaImage,
  type ProductWithVariant,
} from "@/entities/product";
import { cn } from "@/shared/lib/utils";
import {
  Button,
  Title,
  type VariantOption,
  VariantSelector,
} from "@/shared/ui";

import { calculateConfiguredProductPrice } from "../lib/calculate-configured-product-price";
import { getAvailablePizzaTypes } from "../lib/get-available-pizza-types";
import { getProductSizeOptions } from "../lib/get-product-size-options";
import { getSelectedProductVariant } from "../lib/get-selected-product-variant";
import { useProductConfiguration } from "../model/use-product-configuration";
import { AdditionalIngredientOption } from "./additional-ingredient-option";

interface ProductConfiguratorProps {
  variants: ProductWithVariant[];
  ingredients: Ingredient[];
  defaultVariant: ProductWithVariant;
  className?: string;
}

export function ProductConfigurator({
  variants,
  ingredients,
  defaultVariant,
  className,
}: ProductConfiguratorProps) {
  const addLoading = useCartLoading("add");
  const router = useRouter();
  const {
    size,
    pizzaType,
    setSelection,
    selectedIngredientIds,
    toggleIngredient,
  } = useProductConfiguration(variants, defaultVariant, ingredients);

  function handleChangeSize(value: number) {
    const availableTypes = getAvailablePizzaTypes(variants, value);

    setSelection({
      size: value,
      pizzaType: availableTypes.includes(pizzaType)
        ? pizzaType
        : (availablePizzaTypes[0] ?? null),
    });
  }

  async function onAddCartItem(id: number, ingredientIds: Set<number>) {
    await addToCart({
      productVariantId: id,
      ingredients: [...ingredientIds],
    });

    router.push("/", { scroll: false });
  }

  const sizes = getProductSizeOptions(variants);
  const selectedProduct = getSelectedProductVariant(
    variants,
    size,
    pizzaType,
    defaultVariant,
  );
  const availablePizzaTypes = getAvailablePizzaTypes(variants, size);

  const pizzaTypes: VariantOption[] = [
    { name: "Традиционное", value: 1 },
    { name: "Тонкое", value: 2 },
  ].map((item) => ({
    ...item,
    disabled: !availablePizzaTypes.includes(String(item.value)),
  }));

  const selectedProductVariant = selectedProduct.product_variants;
  const defaultVariantProduct = defaultVariant.products;

  const productDetails = formatProductVariantDetails(
    selectedProductVariant.size,
    selectedProductVariant.sizeUnit,
    selectedProductVariant.pizzaType,
    selectedProductVariant.weight,
  );

  const totalPrice = calculateConfiguredProductPrice(
    selectedProductVariant.price,
    ingredients,
    selectedIngredientIds,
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
          imageUrl={selectedProductVariant.imageUrl}
          size={size}
          alt={selectedProduct.products.name}
        />
      ) : (
        <Image
          src={selectedProductVariant.imageUrl}
          alt={selectedProduct.products.name}
          width={450}
          height={450}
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
                onChange={(value) =>
                  setSelection({ size, pizzaType: String(value) })
                }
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
          <Button
            disabled={addLoading}
            onClick={() =>
              onAddCartItem(selectedProductVariant.id, selectedIngredientIds)
            }
            className={cn(
              "h-13.75 px-10 font-bold text-lg rounded-[18px] w-full disabled:bg-primary!",
              addLoading &&
                "disabled:pointer-events-auto! disabled:cursor-progress!",
            )}
          >
            {addLoading ? (
              <span className="flex items-center gap-3">
                Добавляем в корзину
                <LoaderCircle
                  size={22}
                  className="animate-spin"
                  aria-hidden="true"
                />
              </span>
            ) : (
              `Добавить в корзину за ${totalPrice + " \u20BD"}`
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
