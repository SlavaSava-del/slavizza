import Image from "next/image";

import { cn } from "@/shared/lib/utils";

interface PizzaImageProps {
  imageUrl: string;
  size: number;
  className?: string;
  alt: string;
}

export function PizzaImage({
  className,
  imageUrl,
  size,
  alt,
}: PizzaImageProps) {
  return (
    <div
      className={cn(
        "flex justify-center items-center relative w-full flex-1",
        className,
      )}
    >
      <Image
        width={450}
        height={450}
        src={imageUrl}
        alt={alt}
        className={cn(
          "relative left-2 top-2 object-contain transition-all duration-300 z-10",
          {
            "w-75 h-75": size === 20,
            "w-87.5 h-87.5": size === 25,
            "w-100 h-100": size === 30,
            "w-112.5 h-112.5": size === 35,
          },
        )}
      />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-dashed border-2 rounded-full border-gray-200 w-80 h-80" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-dashed border-2 rounded-full border-gray-200 w-90 h-90" />
    </div>
  );
}
