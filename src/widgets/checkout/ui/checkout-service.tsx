import { cn } from "@/shared/lib/utils";
import { Skeleton } from "@/shared/ui";

interface CheckoutServiceProps {
  title: React.ReactNode;
  price: number;
  isLoading: boolean;
  className?: string;
}

export function CheckoutService({
  title,
  price,
  isLoading,
  className,
}: CheckoutServiceProps) {
  return (
    <div className={cn("flex", className)}>
      <div className="flex flex-1 text-lg text-neutral-500">
        {title}:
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
