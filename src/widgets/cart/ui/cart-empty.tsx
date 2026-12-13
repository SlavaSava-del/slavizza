import Image from "next/image";

import { cn } from "@/shared/lib/utils";
import { Title } from "@/shared/ui";

interface CartEmptyProps {
  className?: string;
}

export function CartEmpty({ className }: CartEmptyProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-center items-center h-full w-full",
        className,
      )}
    >
      <Image
        width={1448}
        height={1086}
        src={"/empty-cart.webp"}
        alt="Пустая корзина"
        className="w-100 mb-8"
      />

      <Title text="Пока тут пусто" size="md" className="font-bold" />
      <p className="text-base text-neutral-600">Добавьте пиццу. Или две!</p>
    </div>
  );
}
