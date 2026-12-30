import { cn } from "@/shared/lib/utils";

interface CheckoutDetailsOrderProps {
  title: React.ReactNode;
  price: number;
  className?: string;
}

export function CheckoutDetailsOrder({
  title,
  price,
  className,
}: CheckoutDetailsOrderProps) {
  return (
    <div className={cn("flex", className)}>
      <div className="flex flex-1 text-lg text-neutral-500">
        {title}:
        <div className="flex-1 border-b border-dashed border-neutral-200 relative -top-1.5 mx-1" />
      </div>

      <span className="font-bold text-lg">{`${price} \u20BD`}</span>
    </div>
  );
}
