import Image from "next/image";

import { cn } from "@/shared/lib/utils";

interface CartItemImageProps {
  src: string;
  name: string;
  className?: string;
}

export function CartItemImage({ src, name, className }: CartItemImageProps) {
  return (
    <Image
      src={src}
      alt={name}
      width={88}
      height={88}
      className={cn("w-22 h-22", className)}
    />
  );
}
