"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button, Title } from "@/shared/ui";

import type { ProductCardData } from "../model/types";
import { useSearchParams } from "next/navigation";

type ProductCardProps = Omit<
  ProductCardData,
  "allowAdditionalIngredients" | "categoryId"
>;

export function ProductCard({
  id,
  name,
  price,
  imageUrl,
  count,
  ingredientsForProduct,
  description,
  isNew,
  isHit,
  isSuperPrice,
}: ProductCardProps) {
  const searchParams = useSearchParams();
  const query = searchParams.toString();

  const productBadge = isNew
    ? {
        src: "/slavizza-new.webp",
        alt: "Новинка",
        width: 1774,
        height: 887,
      }
    : isHit
      ? {
          src: "/slavizza-hit.webp",
          alt: "Хит",
          width: 582,
          height: 361,
        }
      : isSuperPrice
        ? {
            src: "/slavizza-superprice.webp",
            alt: "Суперцена",
            width: 1774,
            height: 887,
          }
        : null;

  return (
    <Link
      href={`/product/${id}${query ? `?${query}` : ""}`}
      scroll={false}
      className="group flex flex-col h-full relative"
    >
      {productBadge && (
        <Image
          src={productBadge.src}
          width={productBadge.width}
          height={productBadge.height}
          alt={productBadge.alt}
          className="group-hover:translate-y-1 group-hover:rotate-3 absolute top-2 left-2 h-17 w-auto transition-all duration-200 z-5"
        />
      )}

      <div className="group-hover:bg-[#fff6ed] transition-all duration-200 flex justify-center p-6 bg-secondary rounded-lg h-65">
        <Image
          src={imageUrl}
          alt={name}
          width={215}
          height={215}
          className="w-full h-auto object-contain group-hover:translate-y-2 transition-all duration-200 z-0"
        />
      </div>

      <Title text={name} size="sm" className="mb-1 mt-3 font-bold" />

      <p className="text-sm text-gray-400">
        {ingredientsForProduct !== null
          ? ingredientsForProduct.join(", ")
          : description !== null
            ? description
            : "Информация о продукте неизвестна"}
      </p>

      <div className="flex justify-between items-center mt-auto pt-4">
        <span className="text-[20px]">
          {count !== 1 && "от"} <b>{price + " \u20BD"}</b>
        </span>

        <Button variant="secondary" className="text-base font-bold">
          <Plus
            size={20}
            className="mr-1 group-hover:rotate-90 transition-all duration-200"
          />
          Добавить
        </Button>
      </div>
    </Link>
  );
}
