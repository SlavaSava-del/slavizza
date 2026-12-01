import { CircleCheck } from "lucide-react";
import Image from "next/image";

import { cn } from "@/shared/lib/utils";

interface AdditionalIngredientOptionProps {
  name: string;
  price: number;
  imageUrl: string;
  selected: boolean;
  onToggle: () => void;
  className?: string;
}

export function AdditionalIngredientOption({
  name,
  price,
  imageUrl,
  selected,
  onToggle,
  className,
}: AdditionalIngredientOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={cn(
        "relative flex flex-col justify-between items-center py-1 rounded-2xl bg-gray-50 gap-1 outline outline-transparent hover:shadow-lg transition-all duration-200",
        selected && "outline-primary",
        className,
      )}
    >
      {selected && (
        <CircleCheck className="absolute top-1 right-1 text-primary" />
      )}

      <Image src={imageUrl} alt={name} width={88} height={88} />

      <span className="text-center font-bold text-xs">{name}</span>

      <span className="text-center font-extrabold text-sm">
        {price + " \u20BD"}
      </span>
    </button>
  );
}
