import { LucideIcon } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { Skeleton } from "@/shared/ui";

interface CheckoutServiceProps {
  title: string;
  price: number;
  icon: LucideIcon;
  isLoading: boolean;
  className?: string;
}

export function CheckoutService({
  title,
  price,
  icon: Icon,
  isLoading,
  className,
}: CheckoutServiceProps) {
  return (
    <div className={cn("flex", className)}>
      <div className="flex flex-1 text-lg text-neutral-500">
        <div className="flex items-center">
          <Icon size={20} className="text-neutral-300 mr-1.5" />
          {title}:
        </div>
        <div className="flex-1 border-b border-dashed border-neutral-200 relative -top-1.5 mx-1" />
      </div>

      {isLoading ? (
        <Skeleton className="rounded-[8px] h-5 w-12" />
      ) : (
        <span className="font-bold text-lg">{`${price} \u20BD`}</span>
      )}
    </div>
  );
}
