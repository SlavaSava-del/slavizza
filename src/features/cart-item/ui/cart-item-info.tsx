import { cn } from "@/shared/lib/utils";
import { Title } from "@/shared/ui";

import { CartItemDetails } from "../model/types";

interface CartItemInfoProps {
  name: string;
  details: CartItemDetails;
  isCheckout?: boolean;
  className?: string;
}

export function CartItemInfo({
  name,
  details,
  isCheckout = false,
  className,
}: CartItemInfoProps) {
  return (
    <div className={cn("", className)}>
      <div className="flex items-center justify-between mb-1">
        <Title size="base" text={name} className="font-bold flex-1 leading-6" />
      </div>

      {details && (
        <div
          className={cn(
            "text-xs text-gray-400 w-[90%]",
            isCheckout && "text-sm w-1/2",
          )}
        >
          <p>{details.productDetails}</p>

          {details.ingredientDetails.length > 0 && (
            <p>+ {details.ingredientDetails.join(", ")}</p>
          )}
        </div>
      )}
    </div>
  );
}
