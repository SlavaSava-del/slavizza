import { cn } from "@/shared/lib/utils";

interface CartItemPriceProps {
  value: number;
  className?: string;
}

export function CartItemPrice({ value, className }: CartItemPriceProps) {
  return (
    <p className={cn("font-semibold text-lg", className)}>
      {String(value) + " \u20BD"}
    </p>
  );
}
